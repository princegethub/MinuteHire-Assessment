# MinuteHire Assessment Execution Roadmap

This document tracks the completed architecture and implementation across **Task 1 (Hirely SaaS UI)** and **Task 2 (PostgreSQL + Prisma + RBAC + RAG Voice AI)**.

---

### Step 1: Project Scaffolding & Database Setup (Done)
- [x] Monorepo workspace (`frontend`, `backend`, `docs`).
- [x] Next.js 14 (TypeScript, Tailwind CSS, Framer Motion) & Express + TypeScript backend.
- [x] PostgreSQL + Prisma ORM with initial migration (`20261201100334_init_rbac_and_ai`) and idempotent `.env`-driven seeding.

### Step 2: Task 1 — Hirely SaaS Frontend UI Replication (Done)
- [x] Replicated `hirelysaas.framer.website` with exact `1310px` / `1320px` container widths (`15px` padding).
- [x] Hero section with overdamped Framer Motion spring physics (`stiffness: 300, damping: 100, mass: 1`) and 3D scroll-animated dashboard mockup.
- [x] Benefits, Key Features (sticky scroll), Testimonial (scroll-reveal text), App & Payroll, Brand Partners marquee, Extra Features (orbit animation), FAQ accordion, Pre-Footer CTA, and Footer.

### Step 3: Task 2 — SOLID Backend, RBAC & RAG AI Pipeline (Done)
- [x] Clean Layered + SOLID architecture (`domain/interfaces`, `infrastructure/repositories`, `modules/*`, `container.ts` DI composition root).
- [x] Centralized `ApiError`, `ApiSuccess`, numeric `api-codes`, and Prisma error mapping (`P2002`, `P2025`, `P2003`).
- [x] Tiered `express-rate-limit` (`globalRateLimiter`, `authRateLimiter`, `aiRateLimiter`), `helmet`, `X-Request-Id` correlation logging, and Zod request/env validation.
- [x] Normalized DB-backed RBAC (`Role`, `Permission`, `RolePermission`, `UserPermission`) + `/api/rbac/*` management endpoints.
- [x] RAG-augmented AI Voice pipeline (`LocalKnowledgeRetriever` + `GeminiAIProvider` + `FallbackAIProvider` via `ResilientAIProvider`) with multi-turn `conversationId` history.
- [x] Interactive OpenAPI / Swagger docs at `/swagger`.

### Step 4: Task 2 — Modular Frontend Portal (Done)
- [x] Typed `src/types/portal.ts` and API service layer (`authService`, `aiService`, `adminService`, `rbacService`).
- [x] `AuthProvider` with live `/api/auth/me` permission hydration and `hasPermission()` helper.
- [x] `PortalGuard` protecting `/portal/student`, `/portal/teacher`, and `/portal/admin` with `403 Forbidden` feedback.
- [x] `/portal/login` with Sign In / Register toggle and 1-click evaluator logins.
- [x] `/portal/student` & `/portal/teacher` Voice AI interface with Web Speech API (STT + TTS), RAG source badges, and multi-turn `conversationId`.
- [x] Modular `/portal/admin` dashboard (`StatsCards`, `LogsFilterBar`, `LogsTable`, `LogDetailModal`, and live `RbacMatrixPanel`).
