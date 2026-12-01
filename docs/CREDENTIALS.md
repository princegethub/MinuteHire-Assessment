# MinuteHire Assessment - Test Credentials & RBAC Matrix

These test credentials are pre-seeded in PostgreSQL via `backend/prisma/seed.ts` (configurable via `backend/.env`):

| Role | Email / Username | Password | Seeded Permissions | Access Scope |
| :--- | :--- | :--- | :--- | :--- |
| **Admin** | `admin@minutehire.com` | `Admin@123` | `profile:read`, `logs:read`, `logs:stats:read`, `rbac:read`, `rbac:manage`, `users:read` | Admin Governance Portal: view & filter Student/Teacher AI logs, inspect metadata, and manage live RBAC Role-Permission matrix |
| **Teacher** | `teacher@minutehire.com` | `Teacher@123` | `profile:read`, `ai:chat`, `ai:chat:teacher` | Teacher Voice AI Assistant: curriculum planning, MCQ quiz generation, grading rubrics |
| **Student** | `student@minutehire.com` | `Student@123` | `profile:read`, `ai:chat`, `ai:chat:student` | Student Voice AI Companion: interactive Q&A, step-by-step explanations, interview prep |

---

### Quick Access URLs
* **Frontend Landing Page**: `http://localhost:3000`
* **Portal Login (with 1-Click Demo Logins)**: `http://localhost:3000/portal/login`
* **Swagger / OpenAPI Documentation**: `http://localhost:5001/swagger`
* **Health Check (with PostgreSQL probe)**: `http://localhost:5001/api/health`
