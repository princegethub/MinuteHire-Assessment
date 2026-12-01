import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().email('A valid email address is required.').toLowerCase(),
  password: z.string().min(1, 'Password is required.'),
});

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must not exceed 100 characters.'),
  email: z.string().trim().email('A valid email address is required.').toLowerCase(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters long.')
    .max(128, 'Password must not exceed 128 characters.'),
  role: z.enum(['STUDENT', 'TEACHER']).default('STUDENT'),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
