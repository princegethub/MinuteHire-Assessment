import {
  AIGenerateRequest,
  AIGenerateResponse,
  IAIProvider,
} from '../../domain/interfaces/IAIProvider.js';
import { logger } from '../../core/logger/logger.js';

/**
 * Decorator / Chain-of-Responsibility AI provider that tries the primary LLM provider
 * and gracefully degrades to a deterministic fallback provider on outage or missing credentials.
 */
export class ResilientAIProvider implements IAIProvider {
  public readonly name = 'resilient-ai-provider';

  constructor(
    private readonly primary: IAIProvider,
    private readonly fallback: IAIProvider
  ) {}

  isAvailable(): boolean {
    return this.primary.isAvailable() || this.fallback.isAvailable();
  }

  async generate(request: AIGenerateRequest): Promise<AIGenerateResponse> {
    if (this.primary.isAvailable()) {
      try {
        return await this.primary.generate(request);
      } catch (err) {
        logger.warn('Primary AI provider failed; falling back to offline responder', {
          provider: this.primary.name,
          error: err instanceof Error ? err.message : String(err),
        });
      }
    }

    return this.fallback.generate(request);
  }
}
