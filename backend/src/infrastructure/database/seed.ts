import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { ENV } from '../../config/env.js';
import { prisma as defaultPrisma } from '../../config/prisma.js';
import { logger } from '../../core/logger/logger.js';
import { PERMISSION_CATALOG, ROLE_DEFINITIONS } from '../../domain/rbac/permissions.js';
import { UserRole } from '../../domain/types/index.js';

export async function seedDatabase(client: PrismaClient = defaultPrisma): Promise<void> {
  logger.info('Seeding RBAC roles, permissions, users, and activity logs via Prisma...');

  // 1. Seed canonical Permission catalog
  const permissionIdByCode = new Map<string, string>();
  for (const permDef of PERMISSION_CATALOG) {
    const perm = await client.permission.upsert({
      where: { code: permDef.code },
      update: {
        resource: permDef.resource,
        action: permDef.action,
        description: permDef.description,
      },
      create: {
        code: permDef.code,
        resource: permDef.resource,
        action: permDef.action,
        description: permDef.description,
      },
    });
    permissionIdByCode.set(perm.code, perm.id);
  }

  // 2. Seed system Roles & RolePermission mappings
  const roleIdByName = new Map<UserRole, string>();
  for (const [roleName, def] of Object.entries(ROLE_DEFINITIONS) as Array<
    [UserRole, (typeof ROLE_DEFINITIONS)[UserRole]]
  >) {
    const role = await client.role.upsert({
      where: { name: roleName },
      update: {
        description: def.description,
        isSystem: true,
      },
      create: {
        id: `role_${roleName.toLowerCase()}`,
        name: roleName,
        description: def.description,
        isSystem: true,
      },
    });
    roleIdByName.set(roleName, role.id);

    // Sync default role_permissions idempotently
    for (const permCode of def.permissions) {
      const permId = permissionIdByCode.get(permCode);
      if (!permId) continue;

      await client.rolePermission.upsert({
        where: {
          roleId_permissionId: {
            roleId: role.id,
            permissionId: permId,
          },
        },
        update: {},
        create: {
          roleId: role.id,
          permissionId: permId,
        },
      });
    }
  }

  // 3. Seed default Admin, Teacher, and Student users linked to Role rows (configured via .env)
  const [adminHash, teacherHash, studentHash] = await Promise.all([
    bcrypt.hash(ENV.SEED_ADMIN_PASSWORD, 10),
    bcrypt.hash(ENV.SEED_TEACHER_PASSWORD, 10),
    bcrypt.hash(ENV.SEED_STUDENT_PASSWORD, 10),
  ]);

  const adminRoleId = roleIdByName.get('ADMIN')!;
  const teacherRoleId = roleIdByName.get('TEACHER')!;
  const studentRoleId = roleIdByName.get('STUDENT')!;

  await client.user.upsert({
    where: { email: ENV.SEED_ADMIN_EMAIL.toLowerCase() },
    update: {
      name: 'System Administrator',
      roleId: adminRoleId,
      passwordHash: adminHash,
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      isActive: true,
    },
    create: {
      id: 'usr_admin_001',
      email: ENV.SEED_ADMIN_EMAIL.toLowerCase(),
      passwordHash: adminHash,
      name: 'System Administrator',
      roleId: adminRoleId,
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      isActive: true,
    },
  });

  await client.user.upsert({
    where: { email: ENV.SEED_TEACHER_EMAIL.toLowerCase() },
    update: {
      name: 'Prof. Sarah Jenkins',
      roleId: teacherRoleId,
      passwordHash: teacherHash,
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      isActive: true,
    },
    create: {
      id: 'usr_teacher_001',
      email: ENV.SEED_TEACHER_EMAIL.toLowerCase(),
      passwordHash: teacherHash,
      name: 'Prof. Sarah Jenkins',
      roleId: teacherRoleId,
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      isActive: true,
    },
  });

  await client.user.upsert({
    where: { email: ENV.SEED_STUDENT_EMAIL.toLowerCase() },
    update: {
      name: 'Alex Johnson',
      roleId: studentRoleId,
      passwordHash: studentHash,
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      isActive: true,
    },
    create: {
      id: 'usr_student_001',
      email: ENV.SEED_STUDENT_EMAIL.toLowerCase(),
      passwordHash: studentHash,
      name: 'Alex Johnson',
      roleId: studentRoleId,
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      isActive: true,
    },
  });

  // 4. Seed initial sample activity logs
  await client.activityLog.upsert({
    where: { id: 'log_seed_001' },
    update: {},
    create: {
      id: 'log_seed_001',
      userId: 'usr_student_001',
      role: 'STUDENT',
      inputType: 'VOICE',
      requestPrompt:
        'Can you explain the difference between supervised and unsupervised learning?',
      responseText:
        'Supervised learning uses labeled datasets to train algorithms to classify data or predict outcomes. In contrast, unsupervised learning analyzes and clusters unlabeled data to discover hidden patterns.',
      status: 'SUCCESS',
      metadata: JSON.stringify({
        model: 'gemini-1.5-flash',
        latencyMs: 650,
        audioDurationSec: 4.2,
      }),
      timestamp: new Date(Date.now() - 3600000 * 2),
    },
  });

  await client.activityLog.upsert({
    where: { id: 'log_seed_002' },
    update: {},
    create: {
      id: 'log_seed_002',
      userId: 'usr_teacher_001',
      role: 'TEACHER',
      inputType: 'VOICE',
      requestPrompt:
        'Draft a 5-question multiple choice quiz on React state and lifecycle methods for beginners.',
      responseText:
        'Here is a 5-question quiz covering useState, useEffect, and component lifecycle fundamentals with answer keys and explanations.',
      status: 'SUCCESS',
      metadata: JSON.stringify({
        model: 'gemini-1.5-flash',
        latencyMs: 820,
        audioDurationSec: 5.1,
      }),
      timestamp: new Date(Date.now() - 3600000 * 1),
    },
  });

  logger.info(
    `RBAC Seed complete: ${PERMISSION_CATALOG.length} permissions, ${roleIdByName.size} roles, 3 users.`
  );
}
