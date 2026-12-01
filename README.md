# MinuteHire Full Stack Assessment

A production-structured full-stack application combining:
- **Task 1 — Hirely SaaS Landing Page**: Pixel-matched Next.js 14 replication of [`hirelysaas.framer.website`](https://hirelysaas.framer.website/) with `1310px` / `1320px` responsive layouts, `Creato Display` typography, Framer Motion spring physics, and 3D scroll-animated dashboard preview.
- **Task 2 — PostgreSQL + Prisma ORM + DB-Backed RBAC + RAG Voice AI**: SOLID clean-layered Express + TypeScript backend with normalized 7-table RBAC, JWT revocation on logout, tiered rate limiting, Zod schema validation, centralized error/status codes, RAG-augmented AI Voice assistant, and Swagger/OpenAPI docs.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Web Speech API (STT + TTS), Lucide Icons |
| **Backend** | Node.js, Express, TypeScript, Prisma ORM, Zod, `express-rate-limit`, `helmet`, `bcryptjs`, `jsonwebtoken`, `http-status-codes` |
| **Database** | PostgreSQL (Docker / Local) |
| **AI & RAG** | Google Gemini (`gemini-3.8-flash`) + `ResilientAIProvider` + `LocalKnowledgeRetriever` offline RAG fallback |
| **API Docs** | Swagger UI (`swagger-ui-express`) at `/swagger` |

---

## Project Structure

```text
MinuteHire/
├── frontend/
│   └── src/
│       ├── app/
│       │   ├── page.tsx                  # Task 1: Hirely SaaS Landing Page
│       │   └── portal/
│       │       ├── login/page.tsx        # 1-Click Demo Logins + Manual Sign In / Register
│       │       ├── student/page.tsx      # Student Voice AI Companion (guarded)
│       │       ├── teacher/page.tsx      # Teacher Voice AI Assistant (guarded)
│       │       └── admin/page.tsx        # Admin Governance Portal (Logs + RBAC Matrix)
│       ├── components/
│       │   ├── hirely/                   # Task 1 Landing Page sections
│       │   └── portal/                   # PortalGuard, PortalNavbar, VoiceInterface, admin/*
│       ├── services/                     # Typed API clients (auth, ai, admin, rbac)
│       ├── lib/                          # api.ts, authContext.tsx, speech.ts
│       └── types/                        # Centralized portal TypeScript models
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma                 # 7-table PostgreSQL RBAC & AI schema
│   │   ├── migrations/                   # Initial Prisma migration SQL
│   │   └── seed.ts                       # Idempotent RBAC & user seed runner
│   └── src/
│       ├── config/                       # Zod-validated env.ts & Prisma singleton
│       ├── constants/                    # Centralized api-codes, api-errors, api-success
│       ├── core/                         # ApiError, asyncHandler, structured logger
│       ├── domain/                       # Interfaces (DIP/ISP), types, canonical permissions
│       ├── infrastructure/               # Prisma repositories, Bcrypt/JWT/Blacklist, Gemini + RAG
│       ├── middlewares/                  # rateLimiter, validateSchema, authMiddleware, rbacMiddleware, errorHandler
│       ├── modules/                      # Feature modules: auth, ai, logs, rbac
│       ├── docs/swagger.ts               # OpenAPI 3.0 specification
│       ├── container.ts                  # Composition Root (Manual DI)
│       ├── app.ts                        # Express app factory
│       └── server.ts                     # HTTP server + graceful shutdown
└── docs/                                 # CREDENTIALS.md, ER_DIAGRAM.md, PROJECT_ROADMAP.md, SUBMISSION_SUMMARY.md
```

---

## Getting Started (Local Setup)

### 1. Prerequisites
- **Node.js** `>= 18`
- **PostgreSQL** `>= 14` (or Docker Desktop)

If using Docker for PostgreSQL:
```bash
docker run -d \
  --name minutehire-postgres \
  -e POSTGRES_USER=prince \
  -e POSTGRES_PASSWORD=prince \
  -e POSTGRES_DB=prince \
  -p 9876:5432 \
  postgres:latest
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` if needed (default matches the Docker command above):
```env
PORT=5001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
DATABASE_URL="postgresql://prince:prince@localhost:9876/prince?schema=public"
JWT_SECRET=minutehire_super_secret_jwt_key_2026
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.8-flash
```
Run Prisma migrations, generate client, and seed PostgreSQL:
```bash
npx prisma migrate deploy
npx prisma generate
npm run seed
npm run dev
```
Backend runs at `http://localhost:5001` and Swagger UI at `http://localhost:5001/swagger`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:3000`.

### 4. Run Both Concurrently (from repo root)
```bash
npm install
npm run dev
```

---

## Pre-Seeded Test Credentials & RBAC Permissions

| Role | Email | Password | Seeded Permissions |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@minutehire.com` | `Admin@123` | `profile:read`, `logs:read`, `logs:stats:read`, `rbac:read`, `rbac:manage`, `users:read` |
| **Teacher** | `teacher@minutehire.com` | `Teacher@123` | `profile:read`, `ai:chat`, `ai:chat:teacher` |
| **Student** | `student@minutehire.com` | `Student@123` | `profile:read`, `ai:chat`, `ai:chat:student` |

---

## Key API Endpoints

- `GET /api/health` — Service & PostgreSQL connectivity probe
- `POST /api/auth/login` — Authenticate and receive JWT + resolved RBAC permissions
- `POST /api/auth/register` — Register Teacher or Student account
- `GET /api/auth/me` — Get live profile & permissions (`profile:read`)
- `POST /api/auth/logout` — Revoke current JWT token
- `POST /api/ai/chat` — RAG + LLM conversational endpoint (`ai:chat`)
- `GET /api/admin/logs` — Paginated, searchable audit logs (`logs:read`)
- `GET /api/admin/logs/stats` — Aggregated interaction metrics (`logs:stats:read`)
- `GET /api/rbac/roles`, `GET /api/rbac/permissions`, `PUT /api/rbac/roles/:roleId/permissions` — Live RBAC policy management (`rbac:read` / `rbac:manage`)
