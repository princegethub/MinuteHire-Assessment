import { ITokenBlacklist } from '../../domain/interfaces/ITokenBlacklist.js';

/**
 * In-memory JWT revocation store with lazy expiration cleanup.
 * Swap with RedisTokenBlacklist for multi-instance horizontal scaling.
 */
export class InMemoryTokenBlacklist implements ITokenBlacklist {
  private readonly revokedTokens = new Map<string, number>();

  revoke(token: string, expiresAtMs: number): void {
    this.purgeExpired();
    this.revokedTokens.set(token, expiresAtMs);
  }

  isRevoked(token: string): boolean {
    const exp = this.revokedTokens.get(token);
    if (exp === undefined) return false;

    if (Date.now() > exp) {
      this.revokedTokens.delete(token);
      return false;
    }

    return true;
  }

  private purgeExpired(): void {
    const now = Date.now();
    for (const [tok, exp] of this.revokedTokens.entries()) {
      if (now > exp) {
        this.revokedTokens.delete(tok);
      }
    }
  }
}
