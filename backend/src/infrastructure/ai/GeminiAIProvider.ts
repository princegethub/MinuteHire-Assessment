import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  AIGenerateRequest,
  AIGenerateResponse,
  IAIProvider,
} from '../../domain/interfaces/IAIProvider.js';
import { aiErrors } from '../../constants/index.js';

export class GeminiAIProvider implements IAIProvider {
  public readonly name: string;
  private readonly client: GoogleGenerativeAI | null;

  constructor(apiKey?: string, modelName = 'gemini-3.8-flash') {
    this.name = modelName;
    const validKey = apiKey && apiKey !== 'your_gemini_api_key_here' ? apiKey : null;
    this.client = validKey ? new GoogleGenerativeAI(validKey) : null;
  }

  isAvailable(): boolean {
    return this.client !== null;
  }

  async generate(request: AIGenerateRequest): Promise<AIGenerateResponse> {
    if (!this.client) {
      throw aiErrors.providerNotConfigured();
    }

    const startTime = Date.now();
    const ragBlock =
      request.retrievedContext && request.retrievedContext.length > 0
        ? `\n\nRelevant Knowledge Base Context:\n${request.retrievedContext
            .map((c, idx) => `[${idx + 1}] ${c.title}:\n${c.content}`)
            .join('\n\n')}`
        : '';

    const model = this.client.getGenerativeModel({
      model: this.name,
      systemInstruction: `${request.systemInstruction}${ragBlock}`,
    });

    let responseText: string;

    if (request.history && request.history.length > 0) {
      const chat = model.startChat({
        history: request.history.map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text }],
        })),
      });
      const result = await chat.sendMessage(request.prompt);
      responseText = result.response.text();
    } else {
      const result = await model.generateContent(request.prompt);
      responseText = result.response.text();
    }

    return {
      response: responseText,
      model: this.name,
      latencyMs: Date.now() - startTime,
      ragSources: request.retrievedContext?.map((c) => c.title) ?? [],
    };
  }
}
