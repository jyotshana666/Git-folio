# Project DNA

> **For AI coding agents.** Read this file FIRST before making any changes to this codebase.
> This file describes the full stack, structure, conventions, and available modules.

## Project Identity
Name: Git-Folio
Tagline: Organize. Manage. Showcase.
Purpose: GitHub repo organizer — custom folders, visibility management, README Builder

## Core Features
1. Folder System — group repos into named folders (stored in localStorage + GitHub Topics)
2. Visibility Management — bulk toggle private/public via GitHub API
3. OSS Categorization — flag repos as open-source-ready
4. README Builder — generate + publish profile README sections

## GitHub Integration
- Auth: GitHub PAT (V1), OAuth App (V2)
- API: GitHub REST via @octokit/rest
- Scopes needed: repo, user, read:org

## Build Phases
- Phase 1: Auth + repo fetch
- Phase 2: Folder system (checkbox modal UX)
- Phase 3: Visibility + OSS management
- Phase 4: README Builder
- Phase 5: Showcase landing page

## Key Decisions
- Folders stored in localStorage (not GitHub) — GitHub Topics used as optional sync
- No drag-drop — checkbox modal like GitHub pin UI
- Private repos excluded from README Builder by default



## Stack
**React (Next.js) + Express (Node.js) + shadcn/ui + Tailwind**

| Layer | Technology | Runtime |
|-------|-----------|---------|
| Frontend | React (Next.js) | Next.js App Router with RSC |
| Backend | Express (Node.js) | Node.js with --watch flag for auto-reload |
| Styling | shadcn/ui + Tailwind | HSL CSS variables matching shadcn convention (--primary, --background, etc.) |

---

## Project Structure

```
src/client/app/ → Next.js App Router (layouts, pages, API routes)
src/server/ → Express app (routes, services, middleware)
src/shared/    → Cross-stack contracts (schemas, types)
scripts/       → Dev scripts (dev server, schema sync)
```

### Entry Points
| Layer | File | Purpose |
|-------|------|---------|
| Frontend | `src/client/app/layout.tsx (root layout) + page.tsx (root page)` | App entry point |
| Backend | `src/server/main.js` | Server entry point (port 3001) |
| Styles | `src/client/styles/globals.css (:root block) + components.json` | Design tokens & global styles |

### Routing
- **Frontend:** File-based routing via app/ directory
- **API:** All endpoints under `/api/`

---

## Styling: shadcn/ui + Tailwind
Add components via: npx shadcn@latest add <component>. Uses cn() utility for class merging.

**Token location:** `src/client/styles/globals.css (:root block) + components.json`

---

## API Endpoints

| Method | Path | Response |
|--------|------|----------|
| `GET` | `/api/health` | `{ status: "ok", timestamp }` |
| `POST` | `/api/auth/login` | `{ user, token }` |
| `POST` | `/api/auth/register` | `{ user, token }` |
| `GET`  | `/api/auth/me` | `{ user }` |

### API Contract
Single source of truth: `src/shared/api.schema.ts`


---

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (frontend + backend concurrently) |
| `npm run build` | Production build → `.next/` |

---

## Conventions

| Rule | Value | Example |
|------|-------|---------|
| File naming | kebab-case | `user-profile.tsx` |
| Components | PascalCase | `UserProfile` |
| Imports | Relative from current dir | `./components/Button` |
| State | Local first, lift when shared | `useState` → context → global |
| API calls | Via `useFetch` hook | `const { data } = useFetch('/api/users')` |

---

## AI Context Files

> **These files exist to save AI tokens.** Read them instead of scanning the full codebase.

| File | What AI Learns | Tokens |
|------|---------------|--------|
| `PROJECT.md` | Stack, structure, conventions, commands | ~300 |
| `src/client/_contracts.ts` | All frontend modules + their purposes | ~150 |
| `src/server/_contracts.js` | All backend modules + their purposes | ~100 |
| `src/shared/api.schema.ts` | All API types and request/response shapes | ~80 |

**Total AI context: ~630 tokens** (vs ~5000+ scanning raw files)

---

## Features Included

### Authentication (JWT)
JWT stored in httpOnly cookie. Call login(email, password) → sets user state.

**Files:**
- `src/client/hooks/useAuth.ts — Auth state management`
- `src/client/pages/Login.tsx — Login form page`

### Database (Prisma)
SQLite for dev, Postgres for prod. Run: npx prisma init to generate schema.

**Files:**
- `src/server/db/client.js — Prisma client singleton`

---

## Environment Variables

See `.env.example` for all required variables with descriptions.

| Variable | Default | Purpose |
|----------|---------|---------|
| `PORT` | `3001` | Backend server port |
| `NODE_ENV` | `development` | Environment mode |
| `JWT_SECRET` | — | Secret for JWT signing (change in prod!) |
| `DATABASE_URL` | `sqlite://./dev.db` | Database connection string |
