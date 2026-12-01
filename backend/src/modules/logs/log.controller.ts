import { Response } from 'express';
import { LogService } from './log.service.js';
import { AuthenticatedRequest } from '../../domain/types/index.js';
import { successMessages } from '../../constants/index.js';
import { GetLogsQueryInput } from './log.schema.js';

export class LogController {
  constructor(private readonly logService: LogService) {}

  getLogs = async (req: AuthenticatedRequest, res: Response): Promise<Response> => {
    const query = req.query as unknown as GetLogsQueryInput;
    const result = await this.logService.getLogs(query);

    return successMessages.fetchSuccess.sendResponse(res, {
      data: result.logs,
      pagination: result.pagination,
    });
  };

  getLogStats = async (_req: AuthenticatedRequest, res: Response): Promise<Response> => {
    const stats = await this.logService.getStats();
    return successMessages.fetchSuccess.sendResponse(res, { stats });
  };
}
