#!/bin/bash

REQUIRED_NODE_VERSION="20.18.3"
REQUIRED_PNPM_VERSION="10.11.0"

# ===== Check Node.js =====
NODE_CURRENT_VERSION=$(node -v 2>/dev/null | sed 's/^v//')

if [ -z "$NODE_CURRENT_VERSION" ]; then
  echo "❌ Node.js is not installed."
  exit 1
fi

if [ "$(printf '%s\n' "$REQUIRED_NODE_VERSION" "$NODE_CURRENT_VERSION" | sort -V | head -n1)" != "$REQUIRED_NODE_VERSION" ]; then
  echo "❌ Node.js version $NODE_CURRENT_VERSION is less than required $REQUIRED_NODE_VERSION"
  exit 1
else
  echo "✅ Node.js version $NODE_CURRENT_VERSION is >= $REQUIRED_NODE_VERSION"
fi

# ===== Check pnpm =====
PNPM_CURRENT_VERSION=$(pnpm -v 2>/dev/null)

if [ -z "$PNPM_CURRENT_VERSION" ]; then
  echo "❌ pnpm is not installed."
  exit 1
fi

if [ "$(printf '%s\n' "$REQUIRED_PNPM_VERSION" "$PNPM_CURRENT_VERSION" | sort -V | head -n1)" != "$REQUIRED_PNPM_VERSION" ]; then
  echo "❌ pnpm version $PNPM_CURRENT_VERSION is less than required $REQUIRED_PNPM_VERSION"
  exit 1
else
  echo "✅ pnpm version $PNPM_CURRENT_VERSION is >= $REQUIRED_PNPM_VERSION"
fi


# ===== Check .env files =====

ENV_FILES=(".env" ".env.production" ".env.development")
MISSING_FILES=()

for file in "${ENV_FILES[@]}"; do
  if [ ! -f "$file" ]; then
    echo "❌ Missing $file"
    MISSING_FILES+=("$file")
  else
    echo "✅ Found $file"
  fi
done

if [ ${#MISSING_FILES[@]} -ne 0 ]; then
  echo "❌ One or more .env files are missing: ${MISSING_FILES[*]}"
  exit 1
fi
