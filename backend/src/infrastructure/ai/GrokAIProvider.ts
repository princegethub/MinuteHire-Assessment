import {
  AIGenerateRequest,
  AIGenerateResponse,
  IAIProvider,
} from '../../domain/interfaces/IAIProvider.js';
import { aiErrors } from '../../constants/index.js';

interface GrokChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

export class GrokAIProvider implements IAIProvider {
  public readonly name: string;
  private readonly apiKey: string | null;
  private readonly endpoint = 'https://api.x.ai/v1/chat/completions';

  constructor(apiKey?: string, modelName = 'grok-3-mini') {
    this.name = modelName;
    const validKey =
      apiKey && apiKey.trim().length > 0 && apiKey !== 'your_grok_api_key_here'
        ? apiKey.trim()
        : null;
    this.apiKey = validKey;
  }

  isAvailable(): boolean {
    return this.apiKey !== null;
  }

  async generate(request: AIGenerateRequest): Promise<AIGenerateResponse> {
    if (!this.apiKey) {
      throw aiErrors.providerNotConfigured();
    }

    const startTime = Date.now();
    const ragBlock =
      request.retrievedContext && request.retrievedContext.length > 0
        ? `\n\nRelevant Knowledge Base Context:\n${request.retrievedContext
            .map((c, idx) => `[${idx + 1}] ${c.title}:\n${c.content}`)
            .join('\n\n')}`
        : '';

    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      {
        role: 'system',
        content: `${request.systemInstruction}${ragBlock}`,
      },
    ];

    if (request.history && request.history.length > 0) {
      for (const turn of request.history) {
        messages.push({
          role: turn.role === 'model' ? 'assistant' : 'user',
          content: turn.text,
        });
      }
    }

    messages.push({ role: 'user', content: request.prompt });

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.name,
          messages,
          temperature: 0.6,
        }),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => '');
        throw new Error(`Grok API error [${res.status}]: ${errBody || res.statusText}`);
      }

      const data = (await res.json()) as GrokChatCompletionResponse;
      const content = data.choices?.[0]?.message?.content?.trim();

      if (!content) {
        throw new Error('Grok API returned an empty completion');
      }

      return {
        response: content,
        model: this.name,
        latencyMs: Date.now() - startTime,
        ragSources: request.retrievedContext?.map((c) => c.title) ?? [],
      };
    } finally {
      clearTimeout(timeout);
    }
  }
}
