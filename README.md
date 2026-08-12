# Planie — Fullstack Project Management App

![Planie Screenshot](./public/screenshot.png)

> Built by **Vaishnavi Kumari** — [GitHub](https://github.com/jeeone815) · [jeeone815@gmail.com](mailto:jeeone815@gmail.com)

**Planie** is a fullstack Kanban-style project management app built with Next.js 14, Server Actions, React, Prisma, Stripe, Tailwind, and SQLite.

## ✨ Key Features

- 🔐 Authentication (Clerk)
- 🏢 Organizations / Workspaces
- 📋 Board creation with beautiful cover images
- 🗂️ Lists with drag & drop reorder and copy
- 🃏 Cards with description, rename, delete, drag & drop reorder and copy
- 📝 Activity log per card and per organization
- 🚫 Board limit per organization (free tier)
- 💳 Stripe subscription to unlock unlimited boards
- 🌙 Dark mode toggle
- 🗄️ SQLite DB (via Prisma ORM)
- 🎨 shadcn/ui & TailwindCSS

## 🛠️ Tech Stack

| Layer | Technology |
| :------------ | :------------------------------------ |
| Framework | Next.js 14 (App Router, Server Actions) |
| Auth | Clerk |
| Database | SQLite (Prisma ORM) |
| Payments | Stripe |
| Images | Unsplash API |
| UI | shadcn/ui + TailwindCSS |
| Drag & Drop | @hello-pangea/dnd |
| State | Zustand + TanStack Query |

## 🚀 Getting Started

### Prerequisites

**Node version 18.x.x**

### Clone the repository

```shell
git clone https://github.com/jeeone815/planie.git
```

### Install packages

```shell
npm install
```

### Setup `.env` file

```js
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

DATABASE_URL="file:./dev.db"

NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=

STRIPE_API_KEY=

NEXT_PUBLIC_APP_URL=http://localhost:3000

STRIPE_WEBHOOK_SECRET=
```

### Setup Database

```shell
npx prisma generate
npx prisma db push
```

### Start the app

```shell
npm run dev
```

## 📦 Available Commands

Running commands with npm `npm run [command]`

| command | description |
| :-------------- | :--------------------------------------- |
| `dev` | Starts a development instance of the app |
| `build` | Builds the app for production |
| `start` | Starts the production server |
| `lint` | Runs ESLint |

---

Made with ❤️ by [Vaishnavi Kumari](https://github.com/jeeone815)
