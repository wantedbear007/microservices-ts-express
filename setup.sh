#!/bin/bash

set -e  # Exit immediately if any command fails

echo "🔧 Setup started..."

# Run pre-checks
./scripts/pre-checks.sh
if [ $? -ne 0 ]; then
  echo "❌ Pre-checks failed. Exiting setup."
  exit 1
fi

echo "📦 Adding shared dependency to workspace root..."
pnpm add ./src/shared --workspace-root

echo "📥 Installing dependencies..."
pnpm install

echo "✅ Setup complete!"