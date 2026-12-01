import { apiRequest } from '@/lib/api';
import { AIChatResponse, InputType } from '@/types/portal';

export const aiService = {
  async sendChatPrompt(input: {
    prompt: string;
    inputType: InputType;
    conversationId?: string | null;
    audioDurationSec?: number;
  }) {
    return apiRequest<AIChatResponse>('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({
        prompt: input.prompt,
        inputType: input.inputType,
        ...(input.conversationId ? { conversationId: input.conversationId } : {}),
        ...(input.audioDurationSec ? { audioDurationSec: input.audioDurationSec } : {}),
      }),
    });
  },
};
