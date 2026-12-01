import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const booleanFromEnv = z
  .union([z.boolean(), z.string()])
  .transform((val) => {
    if (typeof val === 'boolean') return val;
    return val.toLowerCase() === 'true';
  });

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5001),
  JWT_SECRET: z
    .string()
    .min(16, 'JWT_SECRET must be at least 16 characters long')
    .default('minutehire_dev_secret_key_2026'),
  JWT_EXPIRES_IN: z.string().min(1).default('7d'),
  GEMINI_API_KEY: z.string().optional().default(''),
  GEMINI_MODEL: z.string().min(1).default('gemini-3.8-flash'),
  GROK_API_KEY: z.string().optional().default(''),
  GROK_MODEL: z.string().min(1).default('grok-3-mini'),
  FRONTEND_URL: z.string().default('http://localhost:3000'),
  DATABASE_URL: z
    .string()
    .min(1, 'DATABASE_URL is required')
    .default('postgresql://prince:prince@localhost:9876/prince?schema=public'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(15 * 60 * 1000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(150),
  RUN_SEED_ON_BOOT: booleanFromEnv.default(true),
  SEED_ADMIN_EMAIL: z.string().email().default('admin@minutehire.com'),
  SEED_ADMIN_PASSWORD: z.string().min(6).default('Admin@123'),
  SEED_TEACHER_EMAIL: z.string().email().default('teacher@minutehire.com'),
  SEED_TEACHER_PASSWORD: z.string().min(6).default('Teacher@123'),
  SEED_STUDENT_EMAIL: z.string().email().default('student@minutehire.com'),
  SEED_STUDENT_PASSWORD: z.string().min(6).default('Student@123'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment configuration:', parsed.error.issues);
  process.exit(1);
}

export const ENV = parsed.data;
export type AppConfig = typeof ENV;
