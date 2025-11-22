# Quick Reference Guide

## 🚀 Getting Started in 2 Commands

```bash
make setup    # First time only
make start    # Every time you want to run the app
```

## 📝 Common Tasks

| Task | Command |
|------|---------|
| Start everything | `make start` |
| Stop everything | `make stop` or `Ctrl+C` |
| View database | `make db-studio` |
| Reset database | `make db-reset` |
| See all commands | `make help` |

## 🌐 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Database Studio**: http://localhost:5555 (after `make db-studio`)
- **PostgreSQL**: localhost:5432

## 🔧 Development Workflow

```bash
# Start working
make start

# Make changes to code (auto-reload enabled)

# View database
make db-studio

# Stop when done
make stop
```

## 📊 Database Changes

```bash
# 1. Edit backend/prisma/schema.prisma
# 2. Apply changes
make db-push

# 3. Regenerate Prisma Client
cd backend && npm run prisma:generate
```

## 🐛 Troubleshooting

**Problem**: Port already in use
```bash
make stop
make start
```

**Problem**: Database connection failed
```bash
make db-down
make db-up
# Wait 3 seconds
make db-push
```

**Problem**: Prisma Client not generated
```bash
cd backend && npm run prisma:generate
```

**Problem**: Want to start fresh
```bash
make clean      # Full cleanup (removes images & dependencies)
make setup
```

**Problem**: Just reset database data
```bash
make db-reset   # Keeps everything else intact
```

**Problem**: Light cleanup (keep images & node_modules)
```bash
make clean-lite
```

## 📦 Project Structure

```
.
├── Makefile              ← Commands
├── docker-compose.yml    ← Database config
├── backend/              ← NestJS API
│   ├── prisma/
│   │   └── schema.prisma ← Database schema
│   └── src/
└── frontend/             ← React app
    └── src/
```

## ⌨️ Useful Shortcuts

```bash
# Individual services
make backend              # Backend only
make frontend             # Frontend only
make db-up                # Database only

# Logs
make logs                 # All logs
make logs-db              # Database logs

# Production
make build                # Build everything
```

## 🔑 Environment Variables

File: `backend/.env`

```env
DATABASE_URL="postgresql://rainpath:rainpath123@localhost:5432/rainpath_db?schema=public"
PORT=3000
```

## 📚 More Help

- Full docs: `README.md`
- Setup guide: `SETUP.md`
- Migration guide: `MIGRATION.md`
- All commands: `make help`

---

**Most common workflow:**
```bash
make setup     # First time
make start     # Start app
# Do your work...
Ctrl+C         # Stop app
```
