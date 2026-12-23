#!/bin/bash
set -e
cd /workspace/app

ZIP_NAME="CareTrail_Complete_Multilingual_Source.zip"
OUT_DIR=/artifacts
mkdir -p "$OUT_DIR"

# Exclude node_modules, dist, .git, uploads, backups, temp
zip -r "$OUT_DIR/$ZIP_NAME" . \
  -x '*/node_modules/*' \
  -x '*/dist/*' \
  -x '.git/*' \
  -x '*/uploads/*' \
  -x '*/backups/*' \
  -x '*.env' \
  -x '__pycache__/*'

echo "ZIP created: $OUT_DIR/$ZIP_NAME"
echo "Verifying integrity..."
unzip -t "$OUT_DIR/$ZIP_NAME" | tail -3
