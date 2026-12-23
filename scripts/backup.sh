#!/bin/bash
set -e
cd /workspace/app

# Backup PostgreSQL database
BACKUP_DIR=/workspace/app/backups
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/caretrail_$TIMESTAMP.sql"

mkdir -p "$BACKUP_DIR"

echo "Backing up CareTrail database to $BACKUP_FILE..."
pg_dump -U caretrail -d caretrail > "$BACKUP_FILE"

echo "Backup complete: $BACKUP_FILE"
echo "To restore: psql -U caretrail -d caretrail < $BACKUP_FILE"
