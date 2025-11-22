# Medical Cases Management System

Full-stack application for managing medical cases with specimens, blocks, and slides hierarchy.

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: NestJS + TypeScript
- **Database**: PostgreSQL (Docker)
- **ORM**: Prisma

## Quick Start

### Prerequisites

- Node.js >= 18
- Docker and Docker Compose
- npm or yarn

### 1. Start PostgreSQL Database

From the project root:

```bash
docker compose up -d
```

This will start PostgreSQL on `localhost:5432`.

### 2. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run db:push
npm run start:dev
```

Backend will run on `http://localhost:3000`

### 3. Setup Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`

## Project Structure

```
rainpathtest/
├── docker-compose.yml           # PostgreSQL container setup
├── backend/                     # NestJS API server
│   ├── prisma/
│   │   └── schema.prisma        # Database schema
│   ├── src/
│   │   ├── cases/              # Cases module
│   │   ├── prisma/             # Prisma service
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── .env                    # Environment variables
│   └── .env.example
├── frontend/                    # React application
│   └── src/
│       ├── components/         # React components
│       └── App.tsx
└── shared/
    └── types.ts                # Shared TypeScript types
```

## API Endpoints

- `POST /cases` - Create a new case
- `GET /cases` - Get all cases
- `GET /cases/:id` - Get case by ID

## Database Management

### View Database with Prisma Studio

```bash
cd backend
npm run prisma:studio
```

Opens at `http://localhost:5555`

### Stop Database

```bash
docker compose down
```

### Reset Database

```bash
cd backend
npm run db:push
```

## Environment Variables

Backend `.env`:
```
DATABASE_URL="postgresql://rainpath:rainpath123@localhost:5432/rainpath_db?schema=public"
PORT=3000
```

## Features

- Create medical cases with nested hierarchy
- Real-time visualization of case structure
- PostgreSQL database with Prisma ORM
- Type-safe API with shared TypeScript types
- Docker containerized database

## Development

### Watch Mode

Both frontend and backend support hot reload in development mode.

### Database Schema Changes

After modifying `prisma/schema.prisma`:

```bash
cd backend
npm run prisma:generate
npm run db:push
```

## Troubleshooting

### Database Connection Issues

1. Ensure Docker is running: `docker ps`
2. Check if PostgreSQL container is healthy: `docker compose ps`
3. Verify .env file has correct DATABASE_URL

### Port Already in Use

- Backend (3000): Change PORT in `.env`
- Frontend (5173): Modify `vite.config.ts`
- PostgreSQL (5432): Change port mapping in `docker-compose.yml`
