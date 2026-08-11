# AI Resume Builder — MVP Starter

Full-stack starter for the AI Resume Builder: **Next.js 15 (React 19 + Tailwind)** frontend
and **FastAPI + PostgreSQL** backend, with a working OpenAI-powered resume generation endpoint.

This is the Phase 1 MVP slice of the full product spec — enough to run locally, generate a
resume with AI, and build outward from.

## Project layout

```
ai-resume-builder/
├── frontend/          Next.js app (App Router, TypeScript, Tailwind)
├── backend/           FastAPI app (SQLAlchemy, Postgres, OpenAI)
├── .vscode/           Recommended VS Code settings + extensions
└── README.md
```

## Prerequisites

- Node.js 20+
- Python 3.11+
- PostgreSQL 14+ (running locally, or use a hosted instance like Supabase/Railway)
- An OpenAI API key

## 1. Open in VS Code

```bash
code ai-resume-builder
```

VS Code will prompt you to install the recommended extensions (`.vscode/extensions.json`):
Python, Pylance, Tailwind CSS IntelliSense, ESLint, Prettier.

## 2. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# edit .env: set DATABASE_URL and OPENAI_API_KEY

uvicorn app.main:app --reload --port 8000
```

Backend runs at http://localhost:8000 — interactive docs at http://localhost:8000/docs.

The app auto-creates tables on startup (`Base.metadata.create_all`) for MVP speed. Swap in
Alembic migrations before production.

## 3. Frontend setup

```bash
cd frontend
npm install

cp .env.local.example .env.local
# edit .env.local: set NEXT_PUBLIC_API_URL=http://localhost:8000

npm run dev
```

Frontend runs at http://localhost:3000.

## 4. Try it end-to-end

1. Go to http://localhost:3000/builder
2. Fill in your target role, experience, and a job description
3. Click **Generate with AI** — this calls `POST /api/ai/generate-resume` on the backend,
   which calls OpenAI and returns structured resume content
4. The generated resume is saved via `POST /api/resumes` and shown in the preview pane

## What's included vs. what's next

**Included (this scaffold):**
- Resume CRUD (Postgres via SQLAlchemy)
- AI resume generation endpoint (OpenAI, structured JSON output)
- Basic builder UI with form + live preview
- CORS, env config, typed API client

**Not included yet (see full spec for Phase 2–4):**
- Auth (Auth0/Firebase), Stripe billing, ATS scoring engine, job matching, PDF/DOCX export,
  multi-agent orchestration (LangGraph), mock interviews, LinkedIn import

Ask me to scaffold any of these next and I'll extend this project.
