import { Prisma, PrismaClient } from '@prisma/client';
import { CreateUserInput, IUserRepository } from '../../domain/interfaces/IUserRepository.js';
import { UserEntity, UserRole } from '../../domain/types/index.js';
import { rbacErrors } from '../../constants/index.js';

const userWithRbacInclude = {
  role: {
    include: {
      rolePermissions: {
        include: {
          permission: true,
        },
      },
    },
  },
  userPermissions: {
    include: {
      permission: true,
    },
  },
} satisfies Prisma.UserInclude;

type UserWithRbac = Prisma.UserGetPayload<{
  include: typeof userWithRbacInclude;
}>;

export function resolveEffectivePermissions(record: UserWithRbac): string[] {
  const effective = new Set<string>(
    record.role.rolePermissions.map((rp) => rp.permission.code)
  );

  for (const override of record.userPermissions) {
    if (override.effect === 'ALLOW') {
      effective.add(override.permission.code);
    } else if (override.effect === 'DENY') {
      effective.delete(override.permission.code);
    }
  }

  return Array.from(effective).sort();
}

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaClient) {}

  private toDomain(record: UserWithRbac): UserEntity {
    return {
      id: record.id,
      email: record.email,
      passwordHash: record.passwordHash,
      name: record.name,
      roleId: record.roleId,
      role: record.role.name as UserRole,
      avatarUrl: record.avatarUrl,
      isActive: record.isActive,
      permissions: resolveEffectivePermissions(record),
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: userWithRbacInclude,
    });
    return user ? this.toDomain(user) : null;
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: userWithRbacInclude,
    });
    return user ? this.toDomain(user) : null;
  }

  async create(input: CreateUserInput): Promise<UserEntity> {
    const roleRecord = await this.prisma.role.findUnique({
      where: { name: input.role },
    });

    if (!roleRecord) {
      throw rbacErrors.roleNotFound(input.role);
    }

    const user = await this.prisma.user.create({
      data: {
        ...(input.id ? { id: input.id } : {}),
        email: input.email.toLowerCase(),
        passwordHash: input.passwordHash,
        name: input.name,
        roleId: roleRecord.id,
        avatarUrl: input.avatarUrl ?? null,
      },
      include: userWithRbacInclude,
    });

    return this.toDomain(user);
  }

  async updateRole(userId: string, roleId: string): Promise<UserEntity> {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: { roleId },
      include: userWithRbacInclude,
    });
    return this.toDomain(user);
  }

  async countByRole(role: UserRole): Promise<number> {
    return this.prisma.user.count({
      where: {
        role: { name: role },
      },
    });
  }
}
