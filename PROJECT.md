# Project DNA

> **For AI coding agents.** Read this file FIRST before making any changes to this codebase.
> This file describes the full stack, structure, conventions, and available modules.

---

## Project Identity
Name: Git-Folio
Tagline: Organize. Manage. Showcase.
Version: V2
Purpose: A developer workspace to organize GitHub repos, manage visibility, and showcase work via an AI-generated, auto-synced GitHub profile README.

---

## Stack

| Layer | Technology | Runtime |
|-------|------------|---------|
| Frontend | React (Next.js) | Next.js App Router with RSC |
| Backend | Express (Node.js) | Node.js with --watch flag |
| Styling | shadcn/ui + Tailwind | HSL CSS variables |
| Database | PostgreSQL + Prisma | Persistent user data |
| State | Zustand + TanStack Query | Client state + server sync |
| Auth | GitHub OAuth | Via backend Express |
| AI | Claude API (Anthropic) | README generation |
| Webhooks | GitHub Webhooks | Auto-sync README on repo change |

---

## Project Structure

src/client/app/ → Next.js App Router (pages, layouts, API routes)
src/server/ → Express app (routes, services, middleware)
src/shared/ → Cross-stack contracts (schemas, types)
scripts/ → Dev scripts


---

## Pages

| Route | Purpose |
|-------|---------|
| / | Landing page — how Git-Folio works |
| /login | GitHub OAuth login |
| /onboarding | First-time setup — token guide + AI README generation |
| /dashboard | Main workspace — repos, folders, visibility, OSS |
| /readme-builder | Full GitHub profile README generator |
| /publish | Preview + publish README to GitHub |

---

## Core Features

### 1. Folder Organization
- Create custom folders (ML, Hackathons, College, OSS)
- Assign repos via checkbox modal (GitHub pin UI style)
- One repo can belong to multiple folders
- Stored in PostgreSQL (no data loss across devices)

### 2. Visibility Management
- Toggle private/public per repo via GitHub API
- Bulk toggle with fork/org/archived detection
- Skips forks with clear toast message

### 3. OSS Categorization
- Flag repos as open-source-ready
- Permanent "Open Source" folder in sidebar
- OSS badge shown in README Builder

### 4. AI Profile README Generator
- Scans ALL user repos (name, description, language, topics, README)
- Analyzes contribution patterns
- Generates full profile README:
  - Bio / Intro
  - Tech Stack (from actual repos)
  - Project Showcase (from folders)
  - GitHub Stats
  - Socials
  - Custom style (minimal / colorful / dark)
- User reviews → edits sections → publishes

### 5. Auto-sync README
- GitHub Webhook listens for repo changes
- When user adds repo to folder → auto-updates GitHub profile README
- No manual publish needed after first setup
- Toggle: auto-sync on/off per user

### 6. README Builder (Manual)
- Full profile README generator (not just projects)
- Sections: Bio, Tech Stack, Projects, Stats, Socials, OSS
- Live preview
- Insert between managed markers (GIT-FOLIO:START / GIT-FOLIO:END)
- Publish directly to GitHub

---

## Database Schema (Prisma)

User

id, githubId, login, name, avatar
accessToken (encrypted)
autoSync: boolean

Folder

id, name, userId
repos: FolderRepo[]

FolderRepo

folderId, repoId (GitHub repo id)

OSSRepo

userId, repoId

ReadmeProfile

userId
sections: ReadmeSection[]
style: minimal | colorful | dark
autoSync: boolean

ReadmeSection

id, type (bio|stats|projects|stack|socials|oss)
content, order, enabled

---

## Auth Flow
- GitHub OAuth via Express backend
- Frontend redirects to /api/auth/github
- Backend handles callback, creates/finds user in DB
- Returns session token to frontend
- Frontend stores session in Zustand + cookie

---

## AI README Generation Flow
1. Fetch all user repos from GitHub API
2. For each repo: get name, description, language, topics, README (first 500 chars)
3. Send to Claude API with prompt to analyze and generate profile README
4. Stream response to frontend
5. User edits sections
6. Publish to GitHub

---

## Auto-sync Flow
1. User enables auto-sync in settings
2. Backend registers GitHub Webhook on user's profile repo
3. On repo create/update → webhook fires → backend regenerates README section
4. Pushes updated README to GitHub automatically

---

## Build Phases

- Phase 1: ✅ Auth + Repo Fetch (PAT)
- Phase 2: ✅ Folder System
- Phase 3: ✅ Visibility + OSS Management
- Phase 4: ✅ README Builder (basic)
- Phase 5: Landing page + GitHub OAuth + PostgreSQL
- Phase 6: AI Profile README Generator
- Phase 7: Auto-sync via GitHub Webhooks
- Phase 8: Showcase + Deploy (Vercel + Render)

---

## Key Decisions
- PostgreSQL over localStorage → zero data loss, multi-device
- GitHub OAuth over PAT → better UX, no token management for users
- Claude API for README generation → analyzes real repo content
- GitHub Webhooks for auto-sync → no polling, instant updates
- Managed markers (GIT-FOLIO:START/END) → safe README updates