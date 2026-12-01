export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT';
export type ContextRole = 'TEACHER' | 'STUDENT';
export type InputType = 'VOICE' | 'TEXT';
export type LogStatus = 'SUCCESS' | 'ERROR';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  role_id?: string;
  avatar_url?: string | null;
  is_active?: boolean;
  permissions?: string[];
  created_at?: string;
}

export interface ActivityLogItem {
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

export interface PaginationMeta {
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

export interface ActivityStats {
  totalInteractions: number;
  totalStudents: number;
  totalTeachers: number;
  voiceInteractions: number;
  textInteractions: number;
}

export interface PermissionItem {
  id: string;
  code: string;
  resource: string;
  action: string;
  description: string;
}

export interface RoleWithPermissions {
  id: string;
  name: UserRole;
  description: string;
  isSystem: boolean;
  permissions: PermissionItem[];
  userCount: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  inputType: InputType;
  timestamp: string;
  model?: string;
  latencyMs?: number;
  ragSources?: string[];
}

export interface AIChatResponse {
  response: string;
  model: string;
  latencyMs: number;
  contextRole: ContextRole;
  conversationId: string;
  logId: string;
  ragSources?: string[];
}
