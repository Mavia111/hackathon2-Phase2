---
id: 1
title: Amend Constitution
stage: constitution
date: 2026-01-24
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: user
command: /sp.constitution
labels: [constitution, setup, governance]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

```
/sp.constitution

You are building Phase II of the Hackathon Todo Application.

Principles:
- Spec-driven development only (Spec-Kit Plus)
- No manual coding by the user
- Frontend and backend live in a monorepo
- Authentication is mandatory for all APIs
- JWT is the only auth mechanism between frontend and backend
- Users must only access their own data
- Neon PostgreSQL is the only persistence layer

Source of Truth:
- /specs directory
- CLAUDE.md files (root, frontend, backend)

Technology:
- Frontend: Next.js 16+ App Router
- Backend: FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Auth: Better Auth + JWT

All work must strictly follow specs.
```

## Response snapshot

Created updated constitution file with specific principles for the Hackathon Todo Application Phase II, incorporating all the specified requirements including spec-driven development, monorepo architecture, mandatory authentication, JWT standard, data access control, and Neon PostgreSQL persistence.

## Outcome

- ✅ Impact: Created complete project constitution with 6 core principles and supporting sections
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with project-specific governance
- 🔁 Next prompts: Implement features following the established constitution
- 🧠 Reflection: Constitution now serves as authoritative source for all development decisions

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS - All principles properly incorporated
- Prompt variant (if applicable): standard constitution creation
- Next experiment (smallest change to try): Begin feature specification following constitution