export const swaggerDocument = {
  openapi: '3.0.3',
  info: {
    title: 'MinuteHire Assessment API',
    version: '2.2.0',
    description:
      'Production-structured backend API powered by Express, TypeScript, Prisma ORM (PostgreSQL), normalized DB-backed RBAC (`Role`, `Permission`, `RolePermission`, `UserPermission`), JWT token revocation, Zod schema validation, tiered rate limiting, and Resilient RAG Voice AI (`Grok → Gemini → Offline RAG Fallback`).',
    contact: {
      name: 'MinuteHire Full Stack Assessment',
    },
  },
  servers: [
    {
      url: 'http://localhost:5001',
      description: 'Local Development Server',
    },
    {
      url: 'https://minutehire-assessment-backend.onrender.com',
      description: 'Production Server (Render)',
    },
  ],
  tags: [
    { name: 'System', description: 'Health & PostgreSQL connectivity probes' },
    { name: 'Authentication', description: 'JWT login, registration, profile & token revocation' },
    { name: 'AI Voice Interaction', description: 'RAG-augmented multi-turn Voice/Text AI (Grok → Gemini → Fallback)' },
    { name: 'Admin & Audit Logs', description: 'Paginated activity logs & analytics (Admin only)' },
    { name: 'RBAC Management', description: 'Live PostgreSQL Role & Permission matrix management' },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Provide JWT token received from /api/auth/login',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', example: 'usr_student_001' },
          email: { type: 'string', example: 'student@minutehire.com' },
          name: { type: 'string', example: 'Alex Johnson' },
          role: { type: 'string', enum: ['ADMIN', 'TEACHER', 'STUDENT'], example: 'STUDENT' },
          role_id: { type: 'string', example: 'role_student' },
          avatar_url: { type: 'string', nullable: true },
          is_active: { type: 'boolean', example: true },
          permissions: {
            type: 'array',
            items: { type: 'string' },
            example: ['ai:chat', 'ai:chat:student', 'profile:read'],
          },
        },
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email', example: 'admin@minutehire.com' },
          password: { type: 'string', example: 'Admin@123' },
        },
      },
      RegisterRequest: {
        type: 'object',
        required: ['email', 'password', 'name', 'role'],
        properties: {
          email: { type: 'string', format: 'email', example: 'newstudent@minutehire.com' },
          password: { type: 'string', minLength: 6, example: 'Student@123' },
          name: { type: 'string', minLength: 2, example: 'John Doe' },
          role: { type: 'string', enum: ['TEACHER', 'STUDENT'], example: 'STUDENT' },
        },
      },
      AuthResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          code: { type: 'integer', example: 1401 },
          message: { type: 'string', example: 'Login successful' },
          token: { type: 'string' },
          user: { $ref: '#/components/schemas/User' },
          permissions: { type: 'array', items: { type: 'string' } },
        },
      },
      ChatRequest: {
        type: 'object',
        required: ['prompt'],
        properties: {
          prompt: {
            type: 'string',
            example: 'Explain recursion with a real-world analogy.',
          },
          inputType: { type: 'string', enum: ['VOICE', 'TEXT'], example: 'VOICE' },
          conversationId: { type: 'string', nullable: true, example: 'conv_123' },
          audioDurationSec: { type: 'number', nullable: true, example: 3.5 },
        },
      },
      ChatResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          code: { type: 'integer', example: 1412 },
          message: { type: 'string', example: 'AI interaction processed successfully' },
          data: {
            type: 'object',
            properties: {
              response: { type: 'string' },
              model: { type: 'string', example: 'grok-3-mini' },
              latencyMs: { type: 'integer', example: 340 },
              contextRole: { type: 'string', enum: ['STUDENT', 'TEACHER'] },
              conversationId: { type: 'string' },
              logId: { type: 'string' },
              ragSources: { type: 'array', items: { type: 'string' } },
            },
          },
        },
      },
      SyncRolePermissionsRequest: {
        type: 'object',
        required: ['permissions'],
        properties: {
          permissions: {
            type: 'array',
            items: { type: 'string' },
            example: ['profile:read', 'ai:chat', 'ai:chat:teacher'],
          },
        },
      },
      UpdateUserRoleRequest: {
        type: 'object',
        required: ['role'],
        properties: {
          role: { type: 'string', enum: ['ADMIN', 'TEACHER', 'STUDENT'], example: 'TEACHER' },
        },
      },
      UserPermissionOverrideRequest: {
        type: 'object',
        required: ['permission', 'effect'],
        properties: {
          permission: { type: 'string', example: 'logs:read' },
          effect: { type: 'string', enum: ['ALLOW', 'DENY'], example: 'ALLOW' },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          code: { type: 'integer', example: 1304 },
          statusCode: { type: 'integer', example: 403 },
          message: { type: 'string', example: 'Forbidden: Missing required permission(s)' },
          requestId: { type: 'string', example: '8b5c2a1e-1d64-4871-90cc-123456789abc' },
        },
      },
    },
  },
  paths: {
    '/api/health': {
      get: {
        tags: ['System'],
        summary: 'Health check including PostgreSQL connectivity probe',
        responses: {
          200: { description: 'Service and PostgreSQL database are healthy' },
          503: { description: 'Database connectivity degraded' },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Authentication'],
        summary: 'Log in and receive JWT + resolved RBAC permissions',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } },
        },
        responses: {
          200: {
            description: 'Authenticated with JWT token, user profile, and permissions array',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } },
          },
          400: { description: 'Validation error', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          401: { description: 'Invalid credentials', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          429: { description: 'Too many authentication attempts' },
        },
      },
    },
    '/api/auth/register': {
      post: {
        tags: ['Authentication'],
        summary: 'Register a new Teacher or Student account with role permissions',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } },
        },
        responses: {
          201: {
            description: 'Registered with JWT token and assigned role permissions',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } },
          },
          400: { description: 'Validation error' },
          409: { description: 'Email already exists' },
        },
      },
    },
    '/api/auth/me': {
      get: {
        tags: ['Authentication'],
        summary: 'Get current authenticated user profile and live permissions (requires profile:read)',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'Current user profile and live effective permissions' },
          401: { description: 'Missing, revoked, or invalid token' },
        },
      },
    },
    '/api/auth/logout': {
      post: {
        tags: ['Authentication'],
        summary: 'Log out and revoke current JWT token',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'Logged out successfully and token revoked' },
          401: { description: 'Missing or invalid token' },
        },
      },
    },
    '/api/ai/chat': {
      post: {
        tags: ['AI Voice Interaction'],
        summary: 'Process voice or text prompt via Grok → Gemini → RAG Fallback (requires ai:chat)',
        security: [{ BearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ChatRequest' } } },
        },
        responses: {
          200: {
            description: 'AI conversational response, conversationId, and RAG sources',
            content: { 'application/json': { schema: { $ref: '#/components/schemas/ChatResponse' } } },
          },
          403: { description: 'Forbidden if user lacks ai:chat permission' },
          429: { description: 'AI request rate limit exceeded' },
        },
      },
    },
    '/api/admin/logs': {
      get: {
        tags: ['Admin & Audit Logs'],
        summary: 'Retrieve paginated activity logs (requires logs:read permission)',
        security: [{ BearerAuth: [] }],
        parameters: [
          { name: 'role', in: 'query', schema: { type: 'string', enum: ['TEACHER', 'STUDENT', 'ADMIN'] } },
          { name: 'inputType', in: 'query', schema: { type: 'string', enum: ['VOICE', 'TEXT'] } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 50 } },
          { name: 'offset', in: 'query', schema: { type: 'integer', default: 0 } },
        ],
        responses: {
          200: { description: 'Paginated list of activity logs' },
          403: { description: 'Forbidden if user lacks logs:read permission' },
        },
      },
    },
    '/api/admin/logs/stats': {
      get: {
        tags: ['Admin & Audit Logs'],
        summary: 'Get interaction metrics (requires logs:stats:read permission)',
        security: [{ BearerAuth: [] }],
        responses: {
          200: { description: 'Aggregated counts' },
          403: { description: 'Forbidden if user lacks logs:stats:read permission' },
        },
      },
    },
    '/api/rbac/my-permissions': {
      get: {
        tags: ['RBAC Management'],
        summary: 'Get resolved role and live permissions for the authenticated user',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Role and effective permissions list' } },
      },
    },
    '/api/rbac/roles': {
      get: {
        tags: ['RBAC Management'],
        summary: 'List all roles with assigned permissions and user counts (requires rbac:read)',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Roles matrix' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/rbac/permissions': {
      get: {
        tags: ['RBAC Management'],
        summary: 'List full permission catalog (requires rbac:read)',
        security: [{ BearerAuth: [] }],
        responses: { 200: { description: 'Permission definitions' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/rbac/roles/{roleId}/permissions': {
      put: {
        tags: ['RBAC Management'],
        summary: 'Sync permissions assigned to a role (requires rbac:manage)',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'roleId', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/SyncRolePermissionsRequest' } },
          },
        },
        responses: { 200: { description: 'Updated role permissions' }, 403: { description: 'Forbidden' } },
      },
    },
    '/api/rbac/users/{userId}/role': {
      patch: {
        tags: ['RBAC Management'],
        summary: 'Reassign user role (requires rbac:manage)',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'userId', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': { schema: { $ref: '#/components/schemas/UpdateUserRoleRequest' } },
          },
        },
        responses: { 200: { description: 'Updated user role and effective permissions' } },
      },
    },
    '/api/rbac/users/{userId}/permissions': {
      put: {
        tags: ['RBAC Management'],
        summary: 'Grant or deny a specific permission override for a user (requires rbac:manage)',
        security: [{ BearerAuth: [] }],
        parameters: [{ name: 'userId', in: 'path', required: true, schema: { type: 'string' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UserPermissionOverrideRequest' },
            },
          },
        },
        responses: { 200: { description: 'Updated effective permissions for user' } },
      },
    },
  },
};
