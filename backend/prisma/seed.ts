import { prisma } from '../src/config/prisma.js';
import { seedDatabase } from '../src/infrastructure/database/seed.js';
import { logger } from '../src/core/logger/logger.js';

seedDatabase(prisma)
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    logger.error('Seed failed', {
      error: err instanceof Error ? err.message : String(err),
    });
    await prisma.$disconnect();
    process.exit(1);
  });
