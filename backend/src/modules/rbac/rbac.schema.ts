import { z } from 'zod';

export const roleIdParamSchema = z.object({
  roleId: z.string().trim().min(1, 'roleId is required.'),
});

export const userIdParamSchema = z.object({
  userId: z.string().trim().min(1, 'userId is required.'),
});

export const syncRolePermissionsSchema = z.object({
  permissions: z
    .array(z.string().trim().min(1))
    .min(0, 'Permissions array is required.'),
});

export const updateUserRoleSchema = z.object({
  role: z.enum(['ADMIN', 'TEACHER', 'STUDENT']),
});

export const userPermissionOverrideSchema = z.object({
  permission: z.string().trim().min(1, 'Permission code is required.'),
  effect: z.enum(['ALLOW', 'DENY']).default('ALLOW'),
});

export type SyncRolePermissionsInput = z.infer<typeof syncRolePermissionsSchema>;
export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
export type UserPermissionOverrideInput = z.infer<typeof userPermissionOverrideSchema>;
