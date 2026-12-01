import {
  PermissionEffect,
  PermissionEntity,
  RoleEntity,
  RoleWithPermissionsDTO,
  UserRole,
} from '../types/index.js';

export interface IRbacRepository {
  listRoles(): Promise<RoleWithPermissionsDTO[]>;
  listPermissions(): Promise<PermissionEntity[]>;
  findRoleById(roleId: string): Promise<RoleEntity | null>;
  findRoleByName(name: UserRole): Promise<RoleEntity | null>;
  syncRolePermissions(roleId: string, permissionCodes: string[]): Promise<RoleWithPermissionsDTO>;
  setUserPermissionOverride(
    userId: string,
    permissionCode: string,
    effect: PermissionEffect
  ): Promise<void>;
  removeUserPermissionOverride(userId: string, permissionCode: string): Promise<void>;
  getEffectiveUserPermissions(userId: string): Promise<string[]>;
}
