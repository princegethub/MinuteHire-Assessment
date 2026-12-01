# MinuteHire Assessment - Final Submission Summary

This document summarizes the architecture, database schema, credentials, and implemented features for the **MinuteHire Full Stack Developer Technical Assessment**.

---

## 1. Application Endpoints & Docs

* **Frontend**: `http://localhost:3000` (Portal Login: `http://localhost:3000/portal/login`)
* **Backend API**: `http://localhost:5001` (Health: `http://localhost:5001/api/health`)
* **Swagger / OpenAPI**: `http://localhost:5001/swagger`

---

## 2. Test Credentials

| Role | Email | Password | Permissions |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@minutehire.com` | `Admin@123` | `profile:read`, `logs:read`, `logs:stats:read`, `rbac:read`, `rbac:manage`, `users:read` |
| **Teacher** | `teacher@minutehire.com` | `Teacher@123` | `profile:read`, `ai:chat`, `ai:chat:teacher` |
| **Student** | `student@minutehire.com` | `Student@123` | `profile:read`, `ai:chat`, `ai:chat:student` |

---

## 3. Architecture & Key Highlights

### Task 1 — Hirely SaaS Landing Page (`frontend/src/components/hirely/`)
* Pixel-matched to `https://hirelysaas.framer.website/` (`1310px` / `1320px` layout widths, `Creato Display` typography, Framer Motion spring animations, scroll-linked 3D dashboard preview, and responsive design).

### Task 2 — Backend, PostgreSQL RBAC & RAG Voice AI (`backend/src/`)
* **PostgreSQL + Prisma ORM**: Normalized 7-table schema (`roles`, `permissions`, `role_permissions`, `user_permissions`, `users`, `conversations`, `activity_logs`) with Prisma migrations.
* **SOLID & Clean Architecture**: Domain interfaces (`IUserRepository`, `IRbacRepository`, `IActivityLogRepository`, `IKnowledgeRetriever`, `IAIProvider`) wired via `src/container.ts`.
* **Centralized Error & Response Layer**: `ApiError`, `ApiSuccess`, numeric `api-codes`, and `mapPrismaErrorToApiError` handling Zod, Prisma, JWT, and 404 errors uniformly.
* **Security & Validation**: `helmet`, tiered `express-rate-limit`, Zod `validateSchema` middleware, and `X-Request-Id` request correlation.
* **RAG + Conversational Voice AI**: `LocalKnowledgeRetriever` + `ResilientAIProvider` (`GeminiAIProvider` with `FallbackAIProvider`) supporting multi-turn `conversationId` history and `ragSources` audit logging.

### Modular Frontend Portal (`frontend/src/app/portal/`, `frontend/src/components/portal/`)
* `PortalGuard` + `AuthProvider` with live `/api/auth/me` permission hydration.
* `VoiceInterface` with Web Speech API STT/TTS, RAG source chips, and multi-turn conversation state.
* Modular Admin Dashboard (`StatsCards`, `LogsFilterBar`, `LogsTable`, `LogDetailModal`, and live `RbacMatrixPanel` to toggle PostgreSQL role permissions).
