# test app 

**First time setup:**
```bash
make setup
```

**Start the application:**
```bash
make start
```

That's it! The application will start:
- Database: `http://localhost:5432`
- Backend API: `http://localhost:3000`
- Frontend: `http://localhost:5173`

**Stop everything:**
```bash
# Press Ctrl+C in the terminal where 'make start' is running
# Or in a new terminal:
make stop
```

**See all available commands:**
```bash
make help
```

### Option 2: Manual Setup

**1. Start PostgreSQL Database**

From the project root:

```bash
docker compose up -d
```

This will start PostgreSQL on `localhost:5432`.

**2. Setup Backend**

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:generate
npm run db:push
npm run start:dev
```

Backend will run on `http://localhost:3000`

**3. Setup Frontend**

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
make db-studio
# Or manually:
cd backend
npm run prisma:studio
```

Opens at `http://localhost:5555`

### Stop Database

```bash
make db-down
# Or manually:
docker compose down
```

### Reset Database

```bash
make db-reset
# Or manually:
cd backend
npm run db:push
```

## Makefile Commands

The project includes a comprehensive Makefile for easy management:

### Setup Commands
- `make install` - Install all dependencies
- `make setup` - Complete first-time setup (recommended for new installations)

### Running Commands
- `make start` - Start everything (database + backend + frontend)
- `make dev` - Alias for `make start`
- `make stop` - Stop all services
- `make restart` - Restart all services

### Individual Services
- `make db-up` - Start PostgreSQL only
- `make db-down` - Stop PostgreSQL
- `make backend` - Run backend server only
- `make frontend` - Run frontend dev server only

### Database Commands
- `make db-studio` - Open Prisma Studio
- `make db-push` - Push schema changes
- `make db-reset` - Reset database (deletes all data)
- `make db-migrate` - Generate and apply migrations

### Utility Commands
- `make logs` - Show all logs
- `make logs-db` - Show database logs
- `make build` - Build for production
- `make clean` - Stop and clean up everything
- `make help` - Show all available commands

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
