#!/usr/bin/env bash
set -e

echo "=== Adidas AI Shopping — Setup ==="

# Copy env files if they don't exist
if [ ! -f backend/.env ]; then
  cp backend/.env.example backend/.env
  echo "Created backend/.env (fill in OPENAI_API_KEY)"
fi

if [ ! -f frontend/.env.local ]; then
  cp frontend/.env.local.example frontend/.env.local
  echo "Created frontend/.env.local"
fi

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd frontend && npm install && cd ..

echo ""
echo "Setup complete. Run: docker compose up --build"
