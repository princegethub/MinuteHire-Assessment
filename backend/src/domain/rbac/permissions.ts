import { UserRole } from '../types/index.js';

export const PERMISSIONS = {
  PROFILE_READ: 'profile:read',
  AI_CHAT: 'ai:chat',
  AI_CHAT_TEACHER: 'ai:chat:teacher',
  AI_CHAT_STUDENT: 'ai:chat:student',
  LOGS_READ: 'logs:read',
  LOGS_STATS_READ: 'logs:stats:read',
  RBAC_READ: 'rbac:read',
  RBAC_MANAGE: 'rbac:manage',
  USERS_READ: 'users:read',
} as const;

export type PermissionCode = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export interface PermissionDefinition {
  code: PermissionCode;
  resource: string;
  action: string;
  description: string;
}

export const PERMISSION_CATALOG: PermissionDefinition[] = [
  {
    code: PERMISSIONS.PROFILE_READ,
    resource: 'profile',
    action: 'read',
    description: 'Read own authenticated user profile and resolved permissions',
  },
  {
    code: PERMISSIONS.AI_CHAT,
    resource: 'ai',
    action: 'create',
    description: 'Interact with Voice and Text AI assistant endpoints',
  },
  {
    code: PERMISSIONS.AI_CHAT_TEACHER,
    resource: 'ai',
    action: 'teacher_context',
    description: 'Use AI assistant in Teacher pedagogical context',
  },
  {
    code: PERMISSIONS.AI_CHAT_STUDENT,
    resource: 'ai',
    action: 'student_context',
    description: 'Use AI assistant in Student learning companion context',
  },
  {
    code: PERMISSIONS.LOGS_READ,
    resource: 'logs',
    action: 'read',
    description: 'View and filter platform-wide AI interaction audit logs',
  },
  {
    code: PERMISSIONS.LOGS_STATS_READ,
    resource: 'logs',
    action: 'stats',
    description: 'View aggregated platform metrics and interaction statistics',
  },
  {
    code: PERMISSIONS.RBAC_READ,
    resource: 'rbac',
    action: 'read',
    description: 'Inspect roles, permissions, and RBAC matrix',
  },
  {
    code: PERMISSIONS.RBAC_MANAGE,
    resource: 'rbac',
    action: 'manage',
    description: 'Assign or revoke role permissions and update user roles',
  },
  {
    code: PERMISSIONS.USERS_READ,
    resource: 'users',
    action: 'read',
    description: 'View user accounts and assigned role details',
  },
];

export const ROLE_DEFINITIONS: Record<
  UserRole,
  { description: string; permissions: PermissionCode[] }
> = {
  ADMIN: {
    description:
      'Full system administrator with access to audit logs, analytics, user directory, and RBAC policy management',
    permissions: [
      PERMISSIONS.PROFILE_READ,
      PERMISSIONS.LOGS_READ,
      PERMISSIONS.LOGS_STATS_READ,
      PERMISSIONS.RBAC_READ,
      PERMISSIONS.RBAC_MANAGE,
      PERMISSIONS.USERS_READ,
    ],
  },
  TEACHER: {
    description:
      'Educator account with access to Voice/Text AI Teaching Assistant and own profile',
    permissions: [
      PERMISSIONS.PROFILE_READ,
      PERMISSIONS.AI_CHAT,
      PERMISSIONS.AI_CHAT_TEACHER,
    ],
  },
  STUDENT: {
    description:
      'Learner account with access to Voice/Text AI Learning Companion and own profile',
    permissions: [
      PERMISSIONS.PROFILE_READ,
      PERMISSIONS.AI_CHAT,
      PERMISSIONS.AI_CHAT_STUDENT,
    ],
  },
};
