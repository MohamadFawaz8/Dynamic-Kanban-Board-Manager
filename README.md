# Kanban Board Manager

A lightweight kanban-style task management app built with Next.js, React, Prisma, and PostgreSQL.

The project lets users create boards, add lists inside each board, create tasks inside lists, delete items, and move tasks between lists. Data is persisted with Prisma using a PostgreSQL database.

## Features

- Create and delete boards
- Create and delete lists within a board
- Create and delete tasks within a list
- Move tasks between lists
- Persist board data with Prisma and PostgreSQL

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Prisma ORM
- PostgreSQL
- Tailwind CSS 4

## Project Structure

- `src/app` - App Router pages and server actions
- `src/lib` - Prisma client helpers
- `prisma` - Database schema and migrations
- `public` - Static assets

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create your environment file

Copy `.env.example` to `.env` and update `DATABASE_URL` with your PostgreSQL connection string.

### 3. Apply the database schema

```bash
npx prisma migrate dev
```

This command creates the database tables and regenerates the Prisma client.

### 4. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production

Build and run the app locally in production mode with:

```bash
npm run build
npm run start
```

## Notes

- The app currently uses prompt-based inputs for creating boards, lists, and tasks.
- Task moves are done by entering the destination list name.
