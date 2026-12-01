# MinuteHire Database Entity Relationship (ER) Diagram

This document defines the **PostgreSQL + Prisma ORM** database schema and normalized RBAC entity relationships for the **MinuteHire Full Stack Assessment**.

## Mermaid ER Diagram

```mermaid
erDiagram
    ROLES ||--o{ USERS : "assigned_to"
    ROLES ||--o{ ROLE_PERMISSIONS : "grants"
    PERMISSIONS ||--o{ ROLE_PERMISSIONS : "mapped_in"
    USERS ||--o{ USER_PERMISSIONS : "overrides"
    PERMISSIONS ||--o{ USER_PERMISSIONS : "overridden_by"
    USERS ||--o{ CONVERSATIONS : "starts"
    USERS ||--o{ ACTIVITY_LOGS : "generates"
    CONVERSATIONS ||--o{ ACTIVITY_LOGS : "contains"

    ROLES {
        string id PK "CUID / Role ID"
        enum name UK "ADMIN | TEACHER | STUDENT"
        string description "Role summary"
        boolean is_system "System-managed flag"
        datetime created_at
        datetime updated_at
    }

    PERMISSIONS {
        string id PK "CUID / Permission ID"
        string code UK "e.g. logs:read, ai:chat, rbac:manage"
        string resource "ai | logs | profile | rbac | users"
        string action "read | create | manage | stats"
        string description "Human-readable description"
        datetime created_at
    }

    ROLE_PERMISSIONS {
        string role_id PK,FK "Reference to ROLES.id"
        string permission_id PK,FK "Reference to PERMISSIONS.id"
        datetime assigned_at
    }

    USER_PERMISSIONS {
        string user_id PK,FK "Reference to USERS.id"
        string permission_id PK,FK "Reference to PERMISSIONS.id"
        enum effect "ALLOW | DENY"
        datetime assigned_at
    }

    USERS {
        string id PK "UUID / CUID"
        string email UK "Unique Email Address"
        string password_hash "Bcrypt Hashed Password"
        string name "Full Name"
        string role_id FK "Reference to ROLES.id"
        string avatar_url "Profile avatar URL (optional)"
        boolean is_active "Account active status"
        datetime created_at
        datetime updated_at
    }

    CONVERSATIONS {
        string id PK "UUID / Session ID"
        string user_id FK "Reference to USERS.id"
        string title "Conversation summary / Topic"
        enum context_role "STUDENT | TEACHER"
        datetime created_at
        datetime updated_at
    }

    ACTIVITY_LOGS {
        string id PK "UUID / Log ID"
        string user_id FK "Reference to USERS.id"
        string conversation_id FK "Reference to CONVERSATIONS.id (nullable)"
        enum role "ADMIN | TEACHER | STUDENT"
        enum input_type "VOICE | TEXT"
        text request_prompt "User query or transcript"
        text response_text "AI response"
        enum status "SUCCESS | ERROR"
        text metadata "JSON: model, latencyMs, ragSources, audioDurationSec"
        datetime timestamp "Indexed DESC"
    }
```

## Schema Highlights

* **Normalized RBAC (`roles`, `permissions`, `role_permissions`, `user_permissions`)**:
  * Effective permissions are resolved live on every authenticated request:
    `(RolePermissions ∪ UserPermission[ALLOW]) \ UserPermission[DENY]`
  * Supports instant permission revocation and user deactivation (`is_active`) without waiting for JWT expiration.
* **PostgreSQL Migrations**: Managed via Prisma Migrate (`backend/prisma/migrations/20261201100334_init_rbac_and_ai/`).
* **Indexed Audit Trail (`activity_logs`)**: Indexed on `user_id`, `role`, `input_type`, and `timestamp DESC` with case-insensitive (`ILIKE`) search support.
