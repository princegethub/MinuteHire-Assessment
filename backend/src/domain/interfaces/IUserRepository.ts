import { UserEntity, UserRole } from '../types/index.js';

export interface CreateUserInput {
  id?: string;
  email: string;
  passwordHash: string;
  name: string;
  role: UserRole;
  avatarUrl?: string | null;
}

export interface IUserRepository {
  findByEmail(email: string): Promise<UserEntity | null>;
  findById(id: string): Promise<UserEntity | null>;
  create(input: CreateUserInput): Promise<UserEntity>;
  updateRole(userId: string, roleId: string): Promise<UserEntity>;
  countByRole(role: UserRole): Promise<number>;
}
