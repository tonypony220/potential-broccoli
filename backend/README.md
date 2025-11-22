# Medical Cases Management - Backend

NestJS backend for managing medical cases with specimens, blocks, and slides hierarchy.

## Quick Start

### Installation
```bash
npm install
```

### Run
```bash
npm run start:dev
```

The server will start on `http://localhost:3000`

---

## Features

- **No Authentication**: Simplified API for demo purposes
- **File-based Storage**: Data persisted in `data.json` file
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
│   │   └── cases.service.ts      # Business logic & file I/O
│   ├── app.module.ts             # Root module
│   └── main.ts                   # Application entry point
├── data.json                     # Data storage (auto-created)
├── package.json
└── tsconfig.json
```

## Data Storage

Data is stored in `data.json` in the backend root directory. The file is automatically created on the first case creation.

## CORS Configuration

CORS is enabled for `http://localhost:5173` (default Vite frontend port).

## Error Handling

All endpoints include proper error handling:
- 404 for not found resources
- 500 for server errors
- Validation for request bodies
