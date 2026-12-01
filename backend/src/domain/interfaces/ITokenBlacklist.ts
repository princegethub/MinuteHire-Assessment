export interface ITokenBlacklist {
  revoke(token: string, expiresAtMs: number): void;
  isRevoked(token: string): boolean;
}
