.PHONY: help install setup start stop restart clean clean-lite logs db-studio db-reset backend frontend dev build

# Default target
help:
	@echo "Medical Cases Management System - Makefile Commands"
	@echo ""
	@echo "Setup & Installation:"
	@echo "  make install          - Install all dependencies (frontend + backend)"
	@echo "  make setup            - Complete first-time setup (install + db + schema)"
	@echo ""
	@echo "Running the Application:"
	@echo "  make start            - Start everything (db + backend + frontend)"
	@echo "  make dev              - Start in development mode (same as start)"
	@echo "  make stop             - Stop all services"
	@echo "  make restart          - Restart all services"
	@echo ""
	@echo "Individual Services:"
	@echo "  make db-up            - Start PostgreSQL database only"
	@echo "  make db-down          - Stop PostgreSQL database"
	@echo "  make backend          - Run backend server"
	@echo "  make frontend         - Run frontend dev server"
	@echo ""
	@echo "Database Management:"
	@echo "  make db-studio        - Open Prisma Studio (database GUI)"
	@echo "  make db-push          - Push schema changes to database"
	@echo "  make db-reset         - Reset database (WARNING: deletes all data)"
	@echo "  make db-migrate       - Generate and apply migrations"
	@echo ""
	@echo "Utilities:"
	@echo "  make logs             - Show logs from all services"
	@echo "  make logs-db          - Show PostgreSQL logs"
	@echo "  make logs-backend     - Show backend logs"
	@echo "  make clean-lite       - Remove containers and volumes only (keeps images & dependencies)"
	@echo "  make clean            - Full cleanup: remove containers, volumes, images, and dependencies"
	@echo "  make build            - Build frontend and backend for production"
	@echo ""

# Installation
install:
	@echo "📦 Installing dependencies..."
	@cd backend && npm install
	@cd frontend && npm install
	@echo "✅ Dependencies installed!"

# First-time setup
setup: install
	@echo "🔧 Setting up the application..."
	@if [ ! -f backend/.env ]; then \
		cp backend/.env.example backend/.env; \
		echo "✅ Created backend/.env from .env.example"; \
	else \
		echo "ℹ️  backend/.env already exists"; \
	fi
	@$(MAKE) db-up
	@echo "⏳ Waiting for PostgreSQL to be ready..."
	@sleep 3
	@cd backend && npm run prisma:generate
	@cd backend && npm run db:push
	@echo "✅ Setup complete! Run 'make start' to launch the application."

# Database operations
db-up:
	@echo "🐘 Starting PostgreSQL database..."
	@docker compose up -d
	@echo "✅ Database is running on localhost:5432"

db-down:
	@echo "🛑 Stopping PostgreSQL database..."
	@docker compose down
	@echo "✅ Database stopped"

db-studio:
	@echo "🎨 Opening Prisma Studio..."
	@cd backend && npm run prisma:studio

db-push:
	@echo "📤 Pushing schema to database..."
	@cd backend && npm run db:push
	@echo "✅ Schema updated"

db-reset:
	@echo "⚠️  WARNING: This will delete ALL data!"
	@read -p "Are you sure? (y/N): " confirm && [ "$$confirm" = "y" ] || exit 1
	@docker compose down -v
	@$(MAKE) db-up
	@sleep 3
	@cd backend && npm run db:push
	@echo "✅ Database reset complete"

db-migrate:
	@echo "🔄 Generating and applying migrations..."
	@cd backend && npm run prisma:migrate
	@echo "✅ Migration complete"

# Start all services (parallel execution using background jobs)
start: db-up
	@echo "🚀 Starting all services..."
	@echo "⏳ Waiting for database to be ready..."
	@sleep 3
	@echo "🔧 Checking if Prisma Client is generated..."
	@if [ ! -d backend/node_modules/.prisma/client ]; then \
		cd backend && npm run prisma:generate; \
	fi
	@echo "📡 Starting backend on http://localhost:3000..."
	@echo "🌐 Starting frontend on http://localhost:5173..."
	@echo ""
	@echo "Services starting in background..."
	@echo "Press Ctrl+C to stop all services"
	@trap 'make stop' INT; \
	cd backend && npm run start:dev & \
	BACKEND_PID=$$!; \
	cd frontend && npm run dev & \
	FRONTEND_PID=$$!; \
	wait $$BACKEND_PID $$FRONTEND_PID

# Development mode (alias for start)
dev: start

# Stop all services
stop:
	@echo "🛑 Stopping all services..."
	@docker compose down
	@pkill -f "ts-node src/main.ts" || true
	@pkill -f "vite" || true
	@echo "✅ All services stopped"

# Restart all services
restart: stop start

# Run backend only
backend:
	@echo "📡 Starting backend server..."
	@cd backend && npm run start:dev

# Run frontend only
frontend:
	@echo "🌐 Starting frontend dev server..."
	@cd frontend && npm run dev

# Logs
logs:
	@docker compose logs -f

logs-db:
	@docker compose logs -f postgres

logs-backend:
	@echo "To view backend logs, check the terminal where 'make start' is running"
	@echo "Or run 'make backend' in a separate terminal"

# Clean up (lite - keeps images and dependencies)
clean-lite: stop
	@echo "🧹 Light cleanup..."
	@echo "🐳 Removing Docker containers and volumes..."
	@docker compose down -v --remove-orphans
	@echo "✅ Cleanup complete! Docker images and node_modules preserved."

# Clean up (full - removes everything)
clean: stop
	@echo "🧹 Full cleanup..."
	@echo "🐳 Removing Docker containers, volumes, and images..."
	@docker compose down -v --rmi local --remove-orphans
	@echo "🗑️  Removing node_modules and build artifacts..."
	@rm -rf backend/node_modules frontend/node_modules
	@rm -rf backend/dist frontend/dist
	@echo "✅ Cleanup complete! All Docker resources and dependencies removed."

# Build for production
build:
	@echo "🏗️  Building for production..."
	@cd backend && npm run build
	@cd frontend && npm run build
	@echo "✅ Build complete!"
	@echo "Backend: backend/dist"
	@echo "Frontend: frontend/dist"

# Production start
start-prod: db-up
	@echo "🚀 Starting in production mode..."
	@sleep 3
	@cd backend && npm run start:prod &
	@cd frontend && npm run preview &
	@wait
