import jwt from 'jsonwebtoken';
import { ITokenService } from '../../domain/interfaces/ITokenService.js';
import { AuthTokenPayload } from '../../domain/types/index.js';
import { authErrors } from '../../constants/index.js';

export class JwtTokenService implements ITokenService {
  constructor(
    private readonly secret: string,
    private readonly expiresIn: string
  ) {}

  sign(payload: AuthTokenPayload): string {
    return jwt.sign(payload, this.secret, {
      expiresIn: this.expiresIn as jwt.SignOptions['expiresIn'],
    });
  }

  verify(token: string): AuthTokenPayload {
    try {
      return jwt.verify(token, this.secret) as AuthTokenPayload;
    } catch (err) {
      if (err instanceof jwt.TokenExpiredError) {
        throw authErrors.tokenExpired(err);
      }
      throw authErrors.invalidToken(err instanceof Error ? err : undefined);
    }
  }
}
