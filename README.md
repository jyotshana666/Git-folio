# git-folio

> Scaffolded with [create-aistack](https://github.com/create-aistack) — the AI-first project scaffolder.

## Quick Start

```bash
npm install
npm run dev
```


## 🧠 AI Context (Read This!)

This project is **optimized for AI coding agents**. Instead of pasting your entire codebase, share these files:

| File | What It Contains | Tokens |
|------|-----------------|--------|
| [`PROJECT.md`](./PROJECT.md) | Full project DNA — stack, structure, conventions | ~300 |
| [`src/client/_contracts.ts`](./src/client/_contracts.ts) | Frontend module index with descriptions | ~150 |
| [`src/server/_contracts.js`](./src/server/_contracts.js) | Backend module index with descriptions | ~100 |
| [`src/shared/api.schema.ts`](./src/shared/api.schema.ts) | API type definitions | ~80 |

**→ Share `PROJECT.md` in your first prompt. That's it. ~90% token savings.**

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | **Next.js (App Router)** |
| Backend | **Express (Node.js)** |
| Styling | **shadcn/ui + Tailwind** |
| Features | auth, db |

## Project Structure

```
git-folio/
├── PROJECT.md              ← 🧠 AI Project DNA
├── src/
│   ├── client/             ← Frontend
│   │   ├── _contracts.ts   ← 🧠 AI module index
│   │   ├── app/            ← Next.js App Router
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── api/        ← API routes
│   │   ├── components/     ← Reusable UI
│   │   ├── hooks/          ← Custom hooks
│   │   └── styles/         ← CSS / design tokens
│   ├── server/             ← Backend
│   │   ├── _contracts.js  ← 🧠 AI module index
│   │   ├── routes/         ← API endpoints
│   │   ├── services/       ← Business logic
│   │   └── middleware/     ← Express middleware
│   └── shared/             ← Cross-stack contracts
│       └── api.schema.ts
└── scripts/
    └── dev.js              ← Concurrent dev servers
```

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |

## License

MIT
