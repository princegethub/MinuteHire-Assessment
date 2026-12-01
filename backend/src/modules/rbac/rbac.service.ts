import { IRbacRepository } from '../../domain/interfaces/IRbacRepository.js';
import { IUserRepository } from '../../domain/interfaces/IUserRepository.js';
import {
  PermissionEntity,
  PublicUserDTO,
  RoleWithPermissionsDTO,
} from '../../domain/types/index.js';
import { commonErrors, rbacErrors } from '../../constants/index.js';
import {
  SyncRolePermissionsInput,
  UpdateUserRoleInput,
  UserPermissionOverrideInput,
} from './rbac.schema.js';

export class RbacService {
  constructor(
    private readonly rbacRepo: IRbacRepository,
    private readonly userRepo: IUserRepository
  ) {}

  async listRoles(): Promise<RoleWithPermissionsDTO[]> {
    return this.rbacRepo.listRoles();
  }

  async listPermissions(): Promise<PermissionEntity[]> {
    return this.rbacRepo.listPermissions();
  }

  async syncRolePermissions(
    roleId: string,
    input: SyncRolePermissionsInput
  ): Promise<RoleWithPermissionsDTO> {
    return this.rbacRepo.syncRolePermissions(roleId, input.permissions);
  }

  async updateUserRole(
    userId: string,
    input: UpdateUserRoleInput
  ): Promise<PublicUserDTO> {
    const existingUser = await this.userRepo.findById(userId);
    if (!existingUser) {
      throw commonErrors.userNotFound();
    }

    const targetRole = await this.rbacRepo.findRoleByName(input.role);
    if (!targetRole) {
      throw rbacErrors.roleNotFound(input.role);
    }

    const updated = await this.userRepo.updateRole(userId, targetRole.id);

    return {
      id: updated.id,
      email: updated.email,
      name: updated.name,
      role: updated.role,
      role_id: updated.roleId,
      avatar_url: updated.avatarUrl,
      is_active: updated.isActive,
      permissions: updated.permissions,
    };
  }

  async setUserPermissionOverride(
    userId: string,
    input: UserPermissionOverrideInput
  ): Promise<{ userId: string; permissions: string[] }> {
    await this.rbacRepo.setUserPermissionOverride(
      userId,
      input.permission,
      input.effect
    );
    const permissions = await this.rbacRepo.getEffectiveUserPermissions(userId);
    return { userId, permissions };
  }

  async removeUserPermissionOverride(
    userId: string,
    permissionCode: string
  ): Promise<{ userId: string; permissions: string[] }> {
    await this.rbacRepo.removeUserPermissionOverride(userId, permissionCode);
    const permissions = await this.rbacRepo.getEffectiveUserPermissions(userId);
    return { userId, permissions };
  }
}
