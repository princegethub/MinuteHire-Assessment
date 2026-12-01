import { ENV } from './config/env.js';
import { prisma } from './config/prisma.js';
import { PrismaUserRepository } from './infrastructure/repositories/PrismaUserRepository.js';
import { PrismaActivityLogRepository } from './infrastructure/repositories/PrismaActivityLogRepository.js';
import { PrismaConversationRepository } from './infrastructure/repositories/PrismaConversationRepository.js';
import { PrismaRbacRepository } from './infrastructure/repositories/PrismaRbacRepository.js';
import { BcryptPasswordHasher } from './infrastructure/security/BcryptPasswordHasher.js';
import { JwtTokenService } from './infrastructure/security/JwtTokenService.js';
import { InMemoryTokenBlacklist } from './infrastructure/security/InMemoryTokenBlacklist.js';
import { GrokAIProvider } from './infrastructure/ai/GrokAIProvider.js';
import { GeminiAIProvider } from './infrastructure/ai/GeminiAIProvider.js';
import { FallbackAIProvider } from './infrastructure/ai/FallbackAIProvider.js';
import { ResilientAIProvider } from './infrastructure/ai/ResilientAIProvider.js';
import { LocalKnowledgeRetriever } from './infrastructure/ai/rag/LocalKnowledgeRetriever.js';
import { createAuthMiddleware } from './middlewares/authMiddleware.js';
import { AuthService } from './modules/auth/auth.service.js';
import { AuthController } from './modules/auth/auth.controller.js';
import { AIService } from './modules/ai/ai.service.js';
import { AIController } from './modules/ai/ai.controller.js';
import { LogService } from './modules/logs/log.service.js';
import { LogController } from './modules/logs/log.controller.js';
import { RbacService } from './modules/rbac/rbac.service.js';
import { RbacController } from './modules/rbac/rbac.controller.js';

/**
 * Composition Root (Dependency Injection Container).
 * Wires concrete Prisma repositories & infrastructure adapters into domain services and controllers.
 */
export function createContainer() {
  // Infrastructure: Repositories (Prisma)
  const userRepository = new PrismaUserRepository(prisma);
  const activityLogRepository = new PrismaActivityLogRepository(prisma);
  const conversationRepository = new PrismaConversationRepository(prisma);
  const rbacRepository = new PrismaRbacRepository(prisma);

  // Infrastructure: Security & AI Providers
  const passwordHasher = new BcryptPasswordHasher(10);
  const tokenService = new JwtTokenService(ENV.JWT_SECRET, ENV.JWT_EXPIRES_IN);
  const tokenBlacklist = new InMemoryTokenBlacklist();
  const knowledgeRetriever = new LocalKnowledgeRetriever();
  const aiProvider = new ResilientAIProvider([
    new GrokAIProvider(ENV.GROK_API_KEY, ENV.GROK_MODEL),
    new GeminiAIProvider(ENV.GEMINI_API_KEY, ENV.GEMINI_MODEL),
    new FallbackAIProvider(),
  ]);

  // Application Services
  const authService = new AuthService(
    userRepository,
    passwordHasher,
    tokenService,
    tokenBlacklist
  );
  const aiService = new AIService(
    aiProvider,
    activityLogRepository,
    conversationRepository,
    knowledgeRetriever
  );
  const logService = new LogService(activityLogRepository);
  const rbacService = new RbacService(rbacRepository, userRepository);

  // Controllers
  const authController = new AuthController(authService);
  const aiController = new AIController(aiService);
  const logController = new LogController(logService);
  const rbacController = new RbacController(rbacService);

  // Live DB-backed Auth Middleware with token revocation check
  const authMiddleware = createAuthMiddleware(
    tokenService,
    userRepository,
    tokenBlacklist
  );

  return {
    authMiddleware,
    authController,
    aiController,
    logController,
    rbacController,
  };
}

export type AppContainer = ReturnType<typeof createContainer>;
