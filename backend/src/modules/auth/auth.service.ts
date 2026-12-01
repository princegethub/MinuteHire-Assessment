import crypto from 'crypto';
import { IUserRepository } from '../../domain/interfaces/IUserRepository.js';
import { IPasswordHasher } from '../../domain/interfaces/IPasswordHasher.js';
import { ITokenService } from '../../domain/interfaces/ITokenService.js';
import { ITokenBlacklist } from '../../domain/interfaces/ITokenBlacklist.js';
import { PublicUserDTO, UserEntity } from '../../domain/types/index.js';
import { authErrors, commonErrors } from '../../constants/index.js';
import { LoginInput, RegisterInput } from './auth.schema.js';

export interface AuthResult {
  token: string;
  user: PublicUserDTO;
  permissions: string[];
}

export class AuthService {
  constructor(
    private readonly userRepo: IUserRepository,
    private readonly passwordHasher: IPasswordHasher,
    private readonly tokenService: ITokenService,
    private readonly tokenBlacklist?: ITokenBlacklist
  ) {}

  private toPublicUser(user: UserEntity, includeCreatedAt = false): PublicUserDTO {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      role_id: user.roleId,
      avatar_url: user.avatarUrl,
      is_active: user.isActive,
      permissions: user.permissions,
      ...(includeCreatedAt ? { created_at: user.createdAt.toISOString() } : {}),
    };
  }

  async login(input: LoginInput): Promise<AuthResult> {
    const user = await this.userRepo.findByEmail(input.email);
    if (!user) {
      throw authErrors.invalidCredentials();
    }

    if (!user.isActive) {
      throw authErrors.userInactive();
    }

    const isValid = await this.passwordHasher.compare(input.password, user.passwordHash);
    if (!isValid) {
      throw authErrors.incorrectPassword();
    }

    const token = this.tokenService.sign({
      userId: user.id,
      email: user.email,
      roleId: user.roleId,
      role: user.role,
      name: user.name,
      permissions: user.permissions,
    });

    return {
      token,
      user: this.toPublicUser(user),
      permissions: user.permissions,
    };
  }

  async register(input: RegisterInput): Promise<AuthResult> {
    const existing = await this.userRepo.findByEmail(input.email);
    if (existing) {
      throw authErrors.duplicateEmail();
    }

    const passwordHash = await this.passwordHasher.hash(input.password);
    const userId = `usr_${crypto.randomUUID()}`;
    const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(input.name)}`;

    const user = await this.userRepo.create({
      id: userId,
      email: input.email,
      passwordHash,
      name: input.name,
      role: input.role,
      avatarUrl,
    });

    const token = this.tokenService.sign({
      userId: user.id,
      email: user.email,
      roleId: user.roleId,
      role: user.role,
      name: user.name,
      permissions: user.permissions,
    });

    return {
      token,
      user: this.toPublicUser(user),
      permissions: user.permissions,
    };
  }

  async getProfile(userId: string): Promise<PublicUserDTO> {
    const user = await this.userRepo.findById(userId);
    if (!user) {
      throw commonErrors.userNotFound();
    }

    return this.toPublicUser(user, true);
  }

  logout(token: string): void {
    if (!this.tokenBlacklist || !token) return;
    const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
    this.tokenBlacklist.revoke(token, Date.now() + sevenDaysMs);
  }
}
