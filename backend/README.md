# Medical Cases Management - Backend

NestJS backend for managing medical cases with specimens, blocks, and slides hierarchy.

## Quick Start

### Installation
```bash
npm install
```

### Database Setup

1. **Start PostgreSQL with Docker**
```bash
# From the project root (rainpathtest/)
docker-compose up -d
```

2. **Copy environment variables**
```bash
cp .env.example .env
```

3. **Generate Prisma Client and run migrations**
```bash
npm run prisma:generate
npm run db:push
```

### Run
```bash
npm run start:dev
```

The server will start on `http://localhost:3000`

### Additional Commands

- **View Database with Prisma Studio**
```bash
npm run prisma:studio
```

- **Stop PostgreSQL**
```bash
# From the project root (rainpathtest/)
docker-compose down
```

---

## Features

- **No Authentication**: Simplified API for demo purposes
- **PostgreSQL Database**: Managed by Prisma ORM
- **Docker Compose**: Easy PostgreSQL setup
- **Shared Types**: TypeScript types shared with frontend
- **REST API**: Clean REST endpoints for case management

## Prerequisites

- Node.js >= 18
- npm or yarn

## Installation

```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

The server will start on `http://localhost:3000`

### Production Mode
```bash
npm run build
npm run start:prod
```

## API Endpoints

### Create a Case
**POST** `/cases`

Create a new medical case with nested hierarchy.

**Request Body:**
```json
{
  "specimens": [
    {
      "blocks": [
        {
          "slides": [
            {
              "staining": "H&E"
            }
          ]
        }
      ]
    }
  ]
}
```

**Response:**
```json
{
  "id": "uuid-generated",
  "specimens": [
    {
      "id": "uuid-generated",
      "blocks": [
        {
          "id": "uuid-generated",
          "slides": [
            {
              "id": "uuid-generated",
              "staining": "H&E"
            }
          ]
        }
      ]
    }
  ]
}
```

### Get All Cases
**GET** `/cases`

Retrieve all cases.

**Response:**
```json
[
  {
    "id": "uuid",
    "specimens": [...]
  }
]
```

### Get Case by ID
**GET** `/cases/:id`

Retrieve a specific case by its ID.

**Response:**
```json
{
  "id": "uuid",
  "specimens": [...]
}
```

## Project Structure

```
backend/
├── src/
│   ├── cases/
│   │   ├── cases.module.ts       # Cases module
│   │   ├── cases.controller.ts   # REST endpoints
│   │   └── cases.service.ts      # Business logic
│   ├── prisma/
│   │   ├── prisma.module.ts      # Prisma module
│   │   └── prisma.service.ts     # Prisma service
│   ├── app.module.ts             # Root module
│   └── main.ts                   # Application entry point
├── prisma/
│   └── schema.prisma             # Database schema
├── .env                          # Environment variables
├── .env.example                  # Example environment variables
├── package.json
└── tsconfig.json
```

## Database Schema

The application uses PostgreSQL with the following schema:

- **Cases**: Root entity
  - **Specimens**: Belongs to a case
    - **Blocks**: Belongs to a specimen
      - **Slides**: Belongs to a block (contains staining information)

All relationships use cascade delete for data integrity.

## Data Storage

Data is stored in PostgreSQL database. The database connection is configured via the `DATABASE_URL` environment variable.

## CORS Configuration

CORS is enabled for `http://localhost:5173` (default Vite frontend port).

## Error Handling

All endpoints include proper error handling:
- 404 for not found resources
- 500 for server errors
- Validation for request bodies
