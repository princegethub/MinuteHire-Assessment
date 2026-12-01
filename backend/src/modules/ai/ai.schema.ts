import { z } from 'zod';

export const chatInteractionSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'Prompt string is required.')
    .max(4000, 'Prompt must not exceed 4000 characters.'),
  inputType: z.enum(['VOICE', 'TEXT']).default('VOICE'),
  conversationId: z.string().trim().min(1).max(128).nullable().optional(),
  audioDurationSec: z.coerce.number().positive().max(3600).nullable().optional(),
});

export type ChatInteractionInput = z.infer<typeof chatInteractionSchema>;
