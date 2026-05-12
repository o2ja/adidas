# Adidas AI Shopping Experience

A demo Adidas website with conversational commerce powered by adiBot (GPT-4o + FAISS RAG).

## Quick Start

```bash
# 1. Setup
bash scripts/setup.sh

# 2. Add your OpenAI key to backend/.env
# OPENAI_API_KEY=sk-...

# 3. Run
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Tech Stack
- Next.js 14 + Tailwind CSS + Zustand + Framer Motion
- FastAPI + SQLAlchemy + asyncpg + PostgreSQL 16
- OpenAI GPT-4o + sentence-transformers + FAISS
