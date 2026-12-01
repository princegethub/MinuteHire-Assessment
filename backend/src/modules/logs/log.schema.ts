import { z } from 'zod';

const emptyToUndefined = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((val) => (val === '' ? undefined : val), schema.optional());

export const getLogsQuerySchema = z.object({
  role: emptyToUndefined(z.enum(['ADMIN', 'TEACHER', 'STUDENT'])),
  userId: emptyToUndefined(z.string().trim().min(1).max(128)),
  inputType: emptyToUndefined(z.enum(['VOICE', 'TEXT'])),
  search: emptyToUndefined(z.string().trim().max(200)),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});

export type GetLogsQueryInput = z.infer<typeof getLogsQuerySchema>;
