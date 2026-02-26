<h1 align="center">DevTasks</h1>

<p align="center">
  A minimal but complete full-stack task manager built to explore every major Next.js concept in one real application.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-15-336791?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" />
</p>

---

## Table of Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [Next.js Concepts Covered](#nextjs-concepts-covered)

---

## Screenshots

**Landing Page**

![Landing Page](screenshots/screencapture-localhost-3000-2026-02-26-04_08_47.png)

**Login**

![Login](screenshots/screencapture-localhost-3000-login-2026-02-26-04_09_05.png)

**Dashboard**

![Dashboard](screenshots/screencapture-localhost-3000-dashboard-2026-02-26-04_11_30.png)

**Task Detail**

![Task Detail](screenshots/screencapture-localhost-3000-dashboard-tasks-cmm2y4b3u000243qtsmyi5m7j-2026-02-26-04_12_24.png)

---

## Features

| | Feature |
|---|---|
| 🏠 | Static landing page with SEO metadata |
| 🔐 | Register & login with NextAuth.js (JWT + Credentials) |
| 🛡️ | Middleware-protected `/dashboard` route |
| ✅ | Create, toggle, and delete tasks via **Server Actions** |
| ⚡ | Optimistic UI updates using React `useOptimistic` |
| 🔗 | Dynamic task detail page (`/dashboard/tasks/[id]`) |
| 🌐 | REST API endpoint (`GET /api/tasks`) |
| 🔄 | Tag-based cache revalidation with `revalidateTag` |
| ⏳ | Suspense boundaries for async components |
| 🔔 | Toast notifications for task feedback |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Database | [PostgreSQL 15](https://www.postgresql.org/) via Docker |
| ORM | [Prisma 7](https://www.prisma.io/) |
| Auth | [NextAuth.js v4](https://next-auth.js.org/) — JWT + Credentials |
| Validation | [Zod](https://zod.dev/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Notifications | [react-hot-toast](https://react-hot-toast.com/) |

---

## Project Structure

```
├── app/
│   ├── layout.tsx                  # Root layout (Navbar + Toaster)
│   ├── page.tsx                    # Landing page (Server Component)
│   ├── login/page.tsx              # Login page
│   ├── dashboard/
│   │   ├── page.tsx                # Protected dashboard (Server Component)
│   │   └── tasks/[id]/page.tsx     # Dynamic task detail page
│   ├── actions/
│   │   └── task.actions.ts         # Server Actions — add, toggle, delete
│   └── api/
│       ├── auth/[...nextauth]/     # NextAuth handler
│       ├── register/route.ts       # POST /api/register
│       └── tasks/route.ts          # GET /api/tasks
├── components/
│   ├── Navbar.tsx                  # Session-aware navigation
│   ├── TaskForm.tsx                # Add task form (Client Component)
│   └── TaskList.tsx                # Task list with optimistic updates
├── lib/
│   ├── auth.ts                     # NextAuth config
│   ├── prisma.ts                   # Prisma client singleton
│   └── validations.ts              # Zod schemas
├── prisma/
│   └── schema.prisma               # User & Task models
├── middleware.ts                   # Edge middleware — protects /dashboard
└── docker-compose.yml              # Local PostgreSQL setup
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [Docker](https://www.docker.com/) (for the local database)

### 1. Clone the repo

```bash
git clone https://github.com/your-username/devtasks.git
cd devtasks
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

> See the [Environment Variables](#environment-variables) section below.

### 4. Start the database

```bash
docker compose up -d
```

### 5. Run Prisma migrations

```bash
npx prisma migrate dev --name init
```

### 6. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/devtasks"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Random secret used to sign JWT tokens |
| `NEXTAUTH_URL` | Base URL of the app (used by NextAuth) |

---

## Database Schema

```prisma
model User {
  id       String  @id @default(cuid())
  email    String  @unique
  password String
  name     String?
  tasks    Task[]
}

model Task {
  id        String   @id @default(cuid())
  title     String
  completed Boolean  @default(false)
  userId    String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  user      User     @relation(fields: [userId], references: [id])
}
```

---

## API Reference

> Task mutations (create, toggle, delete) are handled by **Server Actions**, not REST endpoints.

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `GET` | `/api/tasks` | Returns all tasks for the current user | ✅ Required |
| `POST` | `/api/register` | Creates a new user account | ❌ Public |

---

## Next.js Concepts Covered

<details>
<summary><strong>Core</strong></summary>

- **App Router** — file-based routing with nested layouts and route groups
- **Server Components** — data fetching directly in components, no `useEffect`
- **Client Components** — interactive forms and task list (`"use client"`)
- **Layouts** — shared `layout.tsx` wrapping all pages
- **Dynamic Routes** — `/dashboard/tasks/[id]`
- **Metadata API** — `export const metadata` for page-level SEO

</details>

<details>
<summary><strong>Data Layer</strong></summary>

- **Server Actions** — `"use server"` mutations called directly from the client
- **Route Handlers** — REST API endpoints in `app/api/`
- **Prisma ORM** — type-safe database access with PostgreSQL
- **Zod Validation** — schema validation on both auth and task inputs
- **`revalidateTag`** — on-demand cache invalidation after mutations

</details>

<details>
<summary><strong>Auth</strong></summary>

- **NextAuth.js** — JWT session strategy with Credentials provider
- **Password hashing** — `bcryptjs` for secure password storage
- **Middleware** — edge middleware protecting the `/dashboard` route
- **Session callbacks** — attaching `user.id` to the JWT and session

</details>

<details>
<summary><strong>UI & Advanced</strong></summary>

- **Tailwind CSS v4** — utility-first styling
- **Suspense** — streaming fallback UI while async components load
- **`useOptimistic`** — instant UI updates before the server responds
- **`useTransition`** — non-blocking server action calls
- **react-hot-toast** — styled toast notifications

</details>

---

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## License

Distributed under the [MIT License](LICENSE).