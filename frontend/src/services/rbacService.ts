import { apiRequest } from '@/lib/api';
import { PermissionItem, RoleWithPermissions, User, UserRole } from '@/types/portal';

export const rbacService = {
  async getMyPermissions() {
    return apiRequest('/api/rbac/my-permissions') as Promise<{
      success: boolean;
      role?: UserRole;
      permissions?: string[];
      message?: string;
    }>;
  },

  async listRoles() {
    return apiRequest('/api/rbac/roles') as Promise<{
      success: boolean;
      roles?: RoleWithPermissions[];
      message?: string;
    }>;
  },

  async listPermissions() {
    return apiRequest('/api/rbac/permissions') as Promise<{
      success: boolean;
      permissions?: PermissionItem[];
      message?: string;
    }>;
  },

  async syncRolePermissions(roleId: string, permissions: string[]) {
    return apiRequest(`/api/rbac/roles/${roleId}/permissions`, {
      method: 'PUT',
      body: JSON.stringify({ permissions }),
    }) as Promise<{
      success: boolean;
      role?: RoleWithPermissions;
      message?: string;
    }>;
  },

  async updateUserRole(userId: string, role: UserRole) {
    return apiRequest(`/api/rbac/users/${userId}/role`, {
      method: 'PATCH',
      body: JSON.stringify({ role }),
    }) as Promise<{
      success: boolean;
      user?: User;
      message?: string;
    }>;
  },
};
