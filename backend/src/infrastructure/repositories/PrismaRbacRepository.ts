import { PrismaClient } from '@prisma/client';
import { IRbacRepository } from '../../domain/interfaces/IRbacRepository.js';
import {
  PermissionEffect,
  PermissionEntity,
  RoleEntity,
  RoleWithPermissionsDTO,
  UserRole,
} from '../../domain/types/index.js';
import { commonErrors, rbacErrors } from '../../constants/index.js';
import { resolveEffectivePermissions } from './PrismaUserRepository.js';

export class PrismaRbacRepository implements IRbacRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async listRoles(): Promise<RoleWithPermissionsDTO[]> {
    const roles = await this.prisma.role.findMany({
      include: {
        rolePermissions: {
          include: {
            permission: true,
          },
          orderBy: {
            permission: { code: 'asc' },
          },
        },
        _count: {
          select: { users: true },
        },
      },
      orderBy: { name: 'asc' },
    });

    return roles.map((role) => ({
      id: role.id,
      name: role.name as UserRole,
      description: role.description,
      isSystem: role.isSystem,
      permissions: role.rolePermissions.map((rp) => ({
        id: rp.permission.id,
        code: rp.permission.code,
        resource: rp.permission.resource,
        action: rp.permission.action,
        description: rp.permission.description,
      })),
      userCount: role._count.users,
    }));
  }

  async listPermissions(): Promise<PermissionEntity[]> {
    return this.prisma.permission.findMany({
      orderBy: [{ resource: 'asc' }, { code: 'asc' }],
    });
  }

  async findRoleById(roleId: string): Promise<RoleEntity | null> {
    const role = await this.prisma.role.findUnique({ where: { id: roleId } });
    if (!role) return null;
    return {
      ...role,
      name: role.name as UserRole,
    };
  }

  async findRoleByName(name: UserRole): Promise<RoleEntity | null> {
    const role = await this.prisma.role.findUnique({ where: { name } });
    if (!role) return null;
    return {
      ...role,
      name: role.name as UserRole,
    };
  }

  async syncRolePermissions(
    roleId: string,
    permissionCodes: string[]
  ): Promise<RoleWithPermissionsDTO> {
    const role = await this.prisma.role.findUnique({ where: { id: roleId } });
    if (!role) {
      throw rbacErrors.roleNotFound(roleId);
    }

    const uniqueCodes = Array.from(new Set(permissionCodes));
    const permissions = await this.prisma.permission.findMany({
      where: { code: { in: uniqueCodes } },
    });

    if (permissions.length !== uniqueCodes.length) {
      const found = new Set(permissions.map((p) => p.code));
      const missing = uniqueCodes.filter((c) => !found.has(c));
      throw rbacErrors.unknownPermissions(missing);
    }

    await this.prisma.$transaction([
      this.prisma.rolePermission.deleteMany({ where: { roleId } }),
      ...permissions.map((perm) =>
        this.prisma.rolePermission.create({
          data: {
            roleId,
            permissionId: perm.id,
          },
        })
      ),
    ]);

    const updated = await this.prisma.role.findUniqueOrThrow({
      where: { id: roleId },
      include: {
        rolePermissions: {
          include: { permission: true },
          orderBy: { permission: { code: 'asc' } },
        },
        _count: { select: { users: true } },
      },
    });

    return {
      id: updated.id,
      name: updated.name as UserRole,
      description: updated.description,
      isSystem: updated.isSystem,
      permissions: updated.rolePermissions.map((rp) => ({
        id: rp.permission.id,
        code: rp.permission.code,
        resource: rp.permission.resource,
        action: rp.permission.action,
        description: rp.permission.description,
      })),
      userCount: updated._count.users,
    };
  }

  async setUserPermissionOverride(
    userId: string,
    permissionCode: string,
    effect: PermissionEffect
  ): Promise<void> {
    const [user, permission] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId } }),
      this.prisma.permission.findUnique({ where: { code: permissionCode } }),
    ]);

    if (!user) throw commonErrors.userNotFound();
    if (!permission) throw rbacErrors.permissionNotFound(permissionCode);

    await this.prisma.userPermission.upsert({
      where: {
        userId_permissionId: {
          userId,
          permissionId: permission.id,
        },
      },
      update: { effect },
      create: {
        userId,
        permissionId: permission.id,
        effect,
      },
    });
  }

  async removeUserPermissionOverride(
    userId: string,
    permissionCode: string
  ): Promise<void> {
    const permission = await this.prisma.permission.findUnique({
      where: { code: permissionCode },
    });
    if (!permission) {
      throw rbacErrors.permissionNotFound(permissionCode);
    }

    await this.prisma.userPermission.deleteMany({
      where: {
        userId,
        permissionId: permission.id,
      },
    });
  }

  async getEffectiveUserPermissions(userId: string): Promise<string[]> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        role: {
          include: {
            rolePermissions: {
              include: { permission: true },
            },
          },
        },
        userPermissions: {
          include: { permission: true },
        },
      },
    });

    if (!user) {
      throw commonErrors.userNotFound();
    }

    return resolveEffectivePermissions(user);
  }
}
