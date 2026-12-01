import { Response } from 'express';
import { AIService } from './ai.service.js';
import { AuthenticatedRequest } from '../../domain/types/index.js';
import { commonErrors, successMessages } from '../../constants/index.js';
import { ChatInteractionInput } from './ai.schema.js';

export class AIController {
  constructor(private readonly aiService: AIService) {}

  chatInteraction = async (req: AuthenticatedRequest, res: Response): Promise<Response> => {
    if (!req.user) {
      throw commonErrors.unauthorizedAccess();
    }

    const data = await this.aiService.interact(
      req.user,
      req.body as ChatInteractionInput
    );

    return successMessages.aiChatSuccess.sendResponse(res, { data });
  };
}
