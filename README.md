# Damini Dimension — Portfolio of Damini More

**Live:** https://damini-portfolio-main.vercel.app

AI Workflow Automation Specialist at NITI AI (Pucho.ai) — 400+ production AI workflows, AI WhatsApp & calling agents, LLM + RAG systems — and a full-stack developer shipping React / Next.js apps.

## Highlights

- **Avatar video intro** with a video-synced progress bar
- **Aira** — Gemini-powered chatbot that answers questions about my work
- **Shipped & Live** project showcase — real screenshots, live status, category filters
- **Blog** at `/blog` (Markdown posts + RSS feed at `/rss.xml`)
- Experience timeline, education, services, feedback wall and contact form
- Dark / light theme, custom cursor, particle background, mobile-first layout
- SEO: Open Graph / Twitter cards, JSON-LD `Person` schema, canonical URL

## Projects

**Featured (live, try in under a minute)**

| Project | What it is | Stack | Links |
|---|---|---|---|
| Maru Safar | AI-powered travel concierge | Next.js, AI | [live](https://maru-safar.vercel.app) |
| HabitQuest | Gamified habit tracker with a Gemini AI coach | Next.js, TypeScript, Prisma, PostgreSQL | [live](https://habit-tracker-cyan-two-45.vercel.app) · [code](https://github.com/Daminimore9021/Habit-Tracker) |
| ExpenseTrack | Expense tracker synced to Google Sheets (no-signup demo mode) | React, Vite, Apps Script | [live](https://expense-tracker-damini.vercel.app) |

**More projects**

| Project | Status | Links |
|---|---|---|
| Apna School — school management portal | Live | [live](https://apna-school-management-system.vercel.app) |
| Family Finance — household money tracker on Google Sheets | Private (PIN) | [code](https://github.com/Daminimore9021/family-finance) |
| My FinSense — budgets & expense analytics | Live | [live](https://personal-expense-tracker-amber-three.vercel.app) · [code](https://github.com/Daminimore9021/personal-expense-tracker) |
| Nation Hub — explore 250 countries | Live | [live](https://nation-hub-neon.vercel.app) · [code](https://github.com/Daminimore9021/Countries-Project) |
| Car Pooling — ride sharing & car rental (PHP) | Source | [code](https://github.com/Daminimore9021/Car-Pooling) |

## Tech

React 19 · Vite 7 · Tailwind CSS 4 · Framer Motion · React Router 7 · react-markdown · Supabase · Gemini API

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # generates RSS, then builds to dist/
```

Environment variables (`.env.local`):

| Name | Used by |
|---|---|
| `VITE_GEMINI_API_KEY` | Aira chatbot |
| `VITE_BACKEND_URL` | Contact / feedback / chatbot backend (Google Apps Script) |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | Supabase client |

## Adding a project

Edit [`src/data/projects.js`](src/data/projects.js) (`featured` or `more`; add `demo: { username, password }` to show a demo login) and drop a 1200px-wide screenshot in `public/images/projects/`.

## Adding a blog post

Add a Markdown file with front-matter to `content/blog/`; the RSS feed is regenerated on every build.

## Deploy

Hosted on Vercel (project `damini-portfolio-main`). `vercel.json` rewrites all routes to `index.html` so `/blog/:slug` works on refresh.

```bash
npx vercel deploy --prod
```
