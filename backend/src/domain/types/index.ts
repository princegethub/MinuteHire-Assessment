import { Request } from 'express';

export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';
export type ContextRole = 'TEACHER' | 'STUDENT';
export type InputType = 'VOICE' | 'TEXT';
export type LogStatus = 'SUCCESS' | 'ERROR';
export type PermissionEffect = 'ALLOW' | 'DENY';

export interface RoleEntity {
  id: string;
  name: UserRole;
  description: string;
  isSystem: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PermissionEntity {
  id: string;
  code: string;
  resource: string;
  action: string;
  description: string;
  createdAt: Date;
}

export interface RoleWithPermissionsDTO {
  id: string;
  name: UserRole;
  description: string;
  isSystem: boolean;
  permissions: Array<{
    id: string;
    code: string;
    resource: string;
    action: string;
    description: string;
  }>;
  userCount: number;
}

export interface UserEntity {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  roleId: string;
  role: UserRole;
  avatarUrl: string | null;
  isActive: boolean;
  permissions: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface PublicUserDTO {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  role_id: string;
  avatar_url: string | null;
  is_active: boolean;
  permissions: string[];
  created_at?: string;
}

export interface ConversationEntity {
  id: string;
  userId: string;
  title: string;
  contextRole: ContextRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface ActivityLogDTO {
  id: string;
  user_id: string;
  user_name?: string;
  user_email?: string;
  conversation_id: string | null;
  role: UserRole;
  input_type: InputType;
  request_prompt: string;
  response_text: string;
  status: LogStatus;
  metadata: string | null;
  timestamp: string;
}

export interface AuthTokenPayload {
  userId: string;
  email: string;
  roleId: string;
  role: UserRole;
  name: string;
  permissions: string[];
}

export interface AuthenticatedRequest extends Request {
  user?: AuthTokenPayload;
  requestId?: string;
}
