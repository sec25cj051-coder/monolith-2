#!/bin/bash
set -e
cd /workspace/app

echo "== CareTrail startup =="

# 1. Ensure Postgres is running
if ! pg_isready -q 2>/dev/null; then
  echo "Starting PostgreSQL..."
  pg_ctlcluster 17 main start 2>/dev/null || true
  sleep 2
fi

# 2. Ensure DB/user exist
su - postgres -c "psql -tc \"SELECT 1 FROM pg_roles WHERE rolname='caretrail'\" | grep -q 1 || psql -c \"CREATE USER caretrail WITH PASSWORD 'caretrail_dev' SUPERUSER;\"" 2>/dev/null || true
su - postgres -c "psql -tc \"SELECT 1 FROM pg_database WHERE datname='caretrail'\" | grep -q 1 || psql -c \"CREATE DATABASE caretrail OWNER caretrail;\"" 2>/dev/null || true

# 3. Backend setup
cd /workspace/app/backend
if [ ! -f .env ]; then cp .env.example .env; fi
if [ ! -d node_modules ]; then npm install; fi
npx prisma generate
npx prisma migrate deploy
npx ts-node prisma/seed.ts

# 4. Start backend
echo "Starting backend on http://localhost:4000"
npm run start
