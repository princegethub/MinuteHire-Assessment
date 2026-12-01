import {
  ActivityStats,
  IActivityLogRepository,
  PaginatedActivityLogs,
} from '../../domain/interfaces/IActivityLogRepository.js';
import { GetLogsQueryInput } from './log.schema.js';

export class LogService {
  constructor(private readonly logRepo: IActivityLogRepository) {}

  async getLogs(query: GetLogsQueryInput): Promise<PaginatedActivityLogs> {
    return this.logRepo.findMany({
      role: query.role,
      userId: query.userId,
      inputType: query.inputType,
      search: query.search,
      limit: query.limit,
      offset: query.offset,
    });
  }

  async getStats(): Promise<ActivityStats> {
    return this.logRepo.getStats();
  }
}
