import { apiRequest } from '@/lib/api';
import { ActivityLogItem, ActivityStats, PaginationMeta } from '@/types/portal';

export interface LogsQueryFilters {
  role?: string;
  inputType?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

export const adminService = {
  async getLogs(filters: LogsQueryFilters = {}) {
    const query = new URLSearchParams();
    if (filters.role) query.set('role', filters.role);
    if (filters.inputType) query.set('inputType', filters.inputType);
    if (filters.search) query.set('search', filters.search);
    if (filters.limit !== undefined) query.set('limit', String(filters.limit));
    if (filters.offset !== undefined) query.set('offset', String(filters.offset));

    return apiRequest<ActivityLogItem[]>(`/api/admin/logs?${query.toString()}`) as Promise<{
      success: boolean;
      data?: ActivityLogItem[];
      pagination?: PaginationMeta;
      message?: string;
    }>;
  },

  async getStats() {
    return apiRequest('/api/admin/logs/stats') as Promise<{
      success: boolean;
      stats?: ActivityStats;
      message?: string;
    }>;
  },
};
