import { IAIProvider } from '../../domain/interfaces/IAIProvider.js';
import { IActivityLogRepository } from '../../domain/interfaces/IActivityLogRepository.js';
import { IConversationRepository } from '../../domain/interfaces/IConversationRepository.js';
import { IKnowledgeRetriever } from '../../domain/interfaces/IKnowledgeRetriever.js';
import { AuthTokenPayload, ContextRole } from '../../domain/types/index.js';
import { PERMISSIONS } from '../../domain/rbac/permissions.js';
import { ChatInteractionInput } from './ai.schema.js';
import { logger } from '../../core/logger/logger.js';

const SYSTEM_INSTRUCTIONS: Record<ContextRole, string> = {
  TEACHER:
    'You are an AI Teaching Assistant for an educator. You help teachers design lesson plans, create quizzes, evaluate student work, generate pedagogical insights, and organize curricula. Keep answers structured, insightful, and supportive.',
  STUDENT:
    'You are an AI Learning Companion for a student. You guide students step-by-step through complex concepts, explain fundamentals clearly with examples, ask encouraging follow-ups, and foster curiosity. Keep answers conversational, clear, and easy to understand.',
};

export interface ChatInteractionResult {
  response: string;
  model: string;
  latencyMs: number;
  contextRole: ContextRole;
  conversationId: string;
  logId: string;
  ragSources: string[];
}

export class AIService {
  constructor(
    private readonly aiProvider: IAIProvider,
    private readonly logRepo: IActivityLogRepository,
    private readonly conversationRepo: IConversationRepository,
    private readonly knowledgeRetriever: IKnowledgeRetriever
  ) {}

  async interact(
    user: AuthTokenPayload,
    input: ChatInteractionInput
  ): Promise<ChatInteractionResult> {
    const hasTeacherContext =
      user.permissions.includes(PERMISSIONS.AI_CHAT_TEACHER) || user.role === 'TEACHER';
    const contextRole: ContextRole = hasTeacherContext ? 'TEACHER' : 'STUDENT';
    const systemInstruction = SYSTEM_INSTRUCTIONS[contextRole];

    // Resolve or create conversation session for multi-turn context
    let conversation = input.conversationId
      ? await this.conversationRepo.findById(input.conversationId)
      : null;

    if (!conversation) {
      conversation = await this.conversationRepo.create({
        ...(input.conversationId ? { id: input.conversationId } : {}),
        userId: user.userId,
        title: input.prompt.slice(0, 80),
        contextRole,
      });
    }

    // Load up to 4 recent turns in this conversation for multi-turn memory
    const previousLogs = await this.logRepo.findMany({
      userId: user.userId,
      conversationId: conversation.id,
      limit: 4,
      offset: 0,
    });

    const history = [...previousLogs.logs]
      .reverse()
      .flatMap((log) => [
        { role: 'user' as const, text: log.request_prompt },
        { role: 'model' as const, text: log.response_text },
      ]);

    // Retrieve relevant RAG context from knowledge base
    const retrievedContext = this.knowledgeRetriever.retrieve(
      input.prompt,
      contextRole,
      2
    );

    try {
      const aiResult = await this.aiProvider.generate({
        prompt: input.prompt,
        contextRole,
        systemInstruction,
        history,
        retrievedContext,
      });

      const ragSources =
        aiResult.ragSources ?? retrievedContext.map((chunk) => chunk.title);

      const log = await this.logRepo.create({
        userId: user.userId,
        conversationId: conversation.id,
        role: user.role,
        inputType: input.inputType,
        requestPrompt: input.prompt,
        responseText: aiResult.response,
        status: 'SUCCESS',
        metadata: {
          model: aiResult.model,
          latencyMs: aiResult.latencyMs,
          audioDurationSec: input.audioDurationSec ?? null,
          contextRole,
          ragSources,
        },
      });

      return {
        response: aiResult.response,
        model: aiResult.model,
        latencyMs: aiResult.latencyMs,
        contextRole,
        conversationId: conversation.id,
        logId: log.id,
        ragSources,
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'AI processing failure';

      try {
        await this.logRepo.create({
          userId: user.userId,
          conversationId: conversation.id,
          role: user.role,
          inputType: input.inputType,
          requestPrompt: input.prompt,
          responseText: message,
          status: 'ERROR',
          metadata: { error: message },
        });
      } catch (logErr) {
        logger.error('Failed to record AI error activity log', {
          userId: user.userId,
          error: logErr instanceof Error ? logErr.message : String(logErr),
        });
      }

      throw err;
    }
  }
}
