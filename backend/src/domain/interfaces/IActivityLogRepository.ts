import { ActivityLogDTO, InputType, LogStatus, UserRole } from '../types/index.js';

export interface CreateActivityLogInput {
  userId: string;
  conversationId?: string | null;
  role: UserRole;
  inputType: InputType;
  requestPrompt: string;
  responseText: string;
  status?: LogStatus;
  metadata?: Record<string, unknown>;
}

export interface ActivityLogFilter {
  role?: UserRole;
  userId?: string;
  conversationId?: string;
  inputType?: InputType;
  search?: string;
  limit: number;
  offset: number;
}

export interface PaginatedActivityLogs {
  logs: ActivityLogDTO[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    hasMore: boolean;
  };
}

export interface ActivityStats {
  totalInteractions: number;
  totalStudents: number;
  totalTeachers: number;
  voiceInteractions: number;
  textInteractions: number;
}

export interface IActivityLogRepository {
  create(input: CreateActivityLogInput): Promise<ActivityLogDTO>;
  findMany(filter: ActivityLogFilter): Promise<PaginatedActivityLogs>;
  getStats(): Promise<ActivityStats>;
}
