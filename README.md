# AI Founder OS

A production-quality full-stack SaaS application for startup founders to manage ideas, tasks, customer feedback, launch roadmaps, and AI-powered business planning.

## Project Overview

AI Founder OS is a Next.js 16 App Router application that demonstrates modern full-stack patterns taught in a Next.js Full Stack course. It includes authentication, CRUD operations, multiple rendering strategies (SSG, SSR, ISR), REST API routes, Server Actions, Prisma ORM, and optional OpenAI integration.

## Features

- **Authentication** — Sign up, login, logout with protected dashboard
- **Startup Ideas** — Create, edit, delete, archive, search, and filter
- **Task Management** — Kanban board (Todo / In Progress / Done) with drag-and-drop
- **Customer Feedback** — Add, rate, search, filter, and delete feedback
- **Launch Roadmap** — Milestone planning with target dates
- **AI Business Plan Generator** — Problem, solution, market, revenue, GTM strategy
- **Analytics Dashboard** — Stats cards, charts, historical trends, productivity score
- **Bonus** — CSV export, idea validation score, founder productivity score

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Shadcn UI (Radix primitives)
- PostgreSQL
- Prisma ORM
- Auth.js (NextAuth v5)
- OpenAI API (optional)
- React Hook Form + Zod
- Server Actions + API Routes
- Recharts, dnd-kit, Sonner

## Installation

```bash
# Clone and install
npm install

# Copy environment variables
cp .env.example .env

# Set up database
npm run db:migrate

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
DATABASE_URL=
NEXTAUTH_SECRET=
OPENAI_API_KEY=
```

Also configure `AUTH_SECRET` and `AUTH_URL` (see `.env.example`).

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `AUTH_SECRET` / `NEXTAUTH_SECRET` | Yes | Session encryption secret |
| `AUTH_URL` / `NEXTAUTH_URL` | Yes | App URL (e.g. `http://localhost:3000`) |
| `OPENAI_API_KEY` | No | Enables live AI responses (mock fallback) |

## Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run migrations (development)
npm run db:migrate

# Push schema without migration (alternative)
npm run db:push

# Open Prisma Studio
npm run db:studio
```

## Routes

### Public Pages

| Route | Rendering |
|-------|-----------|
| `/` | SSG |
| `/about` | SSG |
| `/pricing` | SSG |
| `/blog` | ISR (60s) |
| `/blog/[slug]` | ISR (60s) |
| `/contact` | Client |
| `/login` | Client |
| `/signup` | Client |

### Dashboard (Protected, SSR)

| Route | Description |
|-------|-------------|
| `/dashboard` | Overview + AI planner |
| `/dashboard/ideas` | Startup ideas CRUD |
| `/dashboard/tasks` | Kanban task board |
| `/dashboard/feedback` | Customer feedback |
| `/dashboard/roadmap` | Launch roadmap |
| `/dashboard/analytics` | Charts and metrics |
| `/dashboard/settings` | Profile settings |

## API Routes

All API routes return structured responses:

```json
{ "success": true, "data": {} }
{ "success": false, "message": "Resource not found" }
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/ideas` | List / create ideas |
| PATCH/DELETE | `/api/ideas/[id]` | Update / delete idea |
| GET/POST | `/api/tasks` | List / create tasks |
| PATCH/DELETE | `/api/tasks/[id]` | Update / delete task |
| GET/POST | `/api/feedback` | List / create feedback |
| PATCH/DELETE | `/api/feedback/[id]` | Update / delete feedback |
| GET/POST | `/api/roadmap` | List / create roadmap items |
| DELETE | `/api/roadmap/[id]` | Delete roadmap item |
| POST | `/api/ai/business-plan` | Generate AI business plan |
| GET | `/api/export?type=ideas\|tasks\|feedback` | CSV export |
| POST | `/api/auth/signup` | User registration |

## Server Actions

Located in `src/app/actions/`:

| File | Purpose |
|------|---------|
| `createIdea.ts` | Create idea from dashboard form |
| `updateTask.ts` | Update task status (Kanban drag-and-drop) |
| `deleteFeedback.ts` | Delete feedback entry |

### API Routes vs Server Actions

| Use Case | Approach |
|----------|----------|
| External clients / public API | **API Routes** |
| Form submissions in dashboard | **Server Actions** |
| Kanban drag-and-drop mutations | **Server Actions** |
| CSV export / third-party consumers | **API Routes** |
| CRUD with fetch from client components | **API Routes** |

## Rendering Strategies

### SSG (Static Site Generation)

Used for content that rarely changes:

- Landing page (`/`)
- About page (`/about`)
- Pricing page (`/pricing`)

```ts
export const dynamic = "force-static";
```

### SSR (Server Side Rendering)

Used for authenticated, user-specific data:

- All `/dashboard/*` pages
- Analytics with fresh metrics

```ts
export const dynamic = "force-dynamic";
```

### ISR (Incremental Static Regeneration)

Used for blog and startup resources:

- Blog listing (`/blog`)
- Individual posts (`/blog/[slug]`)

```ts
export const revalidate = 60;
```

## Folder Structure

```
src/
├── app/
│   ├── (auth)/           # Login, signup
│   ├── (dashboard)/      # Protected dashboard
│   ├── api/              # REST API routes
│   ├── actions/          # Server Actions
│   ├── blog/             # ISR blog pages
│   ├── about/
│   ├── pricing/
│   └── contact/
├── components/
│   ├── ui/               # Shadcn-style components
│   ├── layout/
│   ├── dashboard/
│   ├── auth/
│   └── providers/
├── lib/                  # Auth, Prisma, validations
├── hooks/
├── types/
└── utils/
prisma/
└── schema.prisma
```

## Assumptions

- PostgreSQL database is available locally or via a cloud provider
- OpenAI API key is optional; mock responses are used when absent
- Single-user data isolation via `userId` on all models
- Credentials-based auth (email/password) for simplicity
- Blog content is static data revalidated via ISR (no CMS)

## Future Improvements

- Team collaboration and shared workspaces
- Real-time updates with Socket.IO
- OAuth providers (Google, GitHub)
- Rich text editor for ideas
- Email notifications
- Stripe billing integration
- Mobile app with shared API

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Connect PostgreSQL (Neon, Supabase, or Vercel Postgres)
5. Run `prisma migrate deploy` in build step

## License

MIT
