import {
  AIGenerateRequest,
  AIGenerateResponse,
  IAIProvider,
} from '../../domain/interfaces/IAIProvider.js';
import { logger } from '../../core/logger/logger.js';

/**
 * Chain-of-Responsibility AI provider that tries configured providers in priority order
 * (e.g. Grok -> Gemini -> Offline RAG Fallback) until one succeeds.
 */
export class ResilientAIProvider implements IAIProvider {
  public readonly name = 'resilient-ai-provider';

  constructor(private readonly providers: IAIProvider[]) {}

  isAvailable(): boolean {
    return this.providers.some((p) => p.isAvailable());
  }

  async generate(request: AIGenerateRequest): Promise<AIGenerateResponse> {
    let lastError: unknown = null;

    for (const provider of this.providers) {
      if (!provider.isAvailable()) continue;

      try {
        return await provider.generate(request);
      } catch (err) {
        lastError = err;
        logger.warn('AI provider failed; trying next provider in chain', {
          provider: provider.name,
          error: err instanceof Error ? err.message : String(err),
        });
      }
    }

    throw lastError ?? new Error('No AI providers available');
  }
}
