---
id: 1
title: Backend Spec
stage: spec
date: 2026-01-25
surface: agent
model: claude-sonnet-4-5-20250929
feature: 002-fastapi-backend
branch: 002-fastapi-backend
user: user
command: /sp.specify
labels: [backend, fastapi, api, authentication, security]
links:
  spec: specs/002-fastapi-backend/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/002-fastapi-backend/spec.md
  - specs/002-fastapi-backend/checklists/requirements.md
tests:
  - none
---

## Prompt

```
the complete backend for Phase II of the Todo Web Application.

Context:
- Frontend is already completed using Next.js 16+ and Better Auth
- Backend must integrate seamlessly with the frontend
- Authentication is handled by Better Auth using JWT
- Database is Neon Serverless PostgreSQL

Environment Variables:
- NEON_DB_URL = postgresql://neondb_owner:npg_NU2ynelbM1IX@ep-hidden-wind-a7n05o80-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
- BETTER_AUTH_SECRET = dC4KPEGo5N3uwta0sK5eN3nt5pBbiFGy
- BETTER_AUTH_URL = http://localhost:3000

Tech Stack:
- FastAPI
- SQLModel
- Neon Serverless PostgreSQL
- JWT-based authentication (Better Auth compatible)

Requirements:
1. Application Setup
   - Create FastAPI app entry point
   - Configure CORS for frontend origin
   - Load environment variables securely

2. Authentication & Security
   - Implement JWT verification middleware/dependency
   - Verify JWT using BETTER_AUTH_SECRET
   - Extract authenticated user ID from token
   - Reject unauthenticated requests with 401
   - Enforce user isolation on every request

3. Database Integration
   - Connect to Neon PostgreSQL using SQLModel
   - Define Task model linked to user_id
   - Create tables automatically on startup
   - Use proper indexes for user filtering

4. REST API Implementation
   Implement the following endpoints under `/api/`:
   - GET    /api/{user_id}/tasks
   - POST   /api/{user_id}/tasks
   - GET    /api/{user_id}/tasks/{id}
   - PUT    /api/{user_id}/tasks/{id}
   - DELETE /api/{user_id}/tasks/{id}
   - PATCH  /api/{user_id}/tasks/{id}/complete

   Rules:
   - JWT user_id must match path user_id
   - Users can only access their own tasks
   - Return proper HTTP status codes
   - Validate request bodies with Pydantic models

5. Frontend Integration
   - Accept Authorization: Bearer <token> header
   - Return JSON responses expected by frontend API client
   - Ensure error responses are frontend-friendly

6. Code Quality
   - Follow backend/CLAUDE.md conventions
   - Organize code into models, routes, db, and auth utilities
   - No unused code or dead endpoints
   - No placeholder logic

7. Constraints
   - No frontend changes
   - No mock authentication
   - No manual user table management (Better Auth owns users)
   - Backend must be production-ready and error-free

Deliverable:
- Fully working FastAPI backend
- Secure, authenticated, multi-user task system
- Ready to run with `uvicorn main:app --reload`
```

## Response snapshot

Created comprehensive specification for the FastAPI backend of the Todo Web Application, including:
- Three prioritized user stories covering personal task management, individual task operations, and secure access control
- Detailed functional requirements (19 specific requirements) covering all API endpoints, authentication, security, and database integration
- Key entity definition for the Task model
- Six measurable success criteria
- Identified edge cases for security and error handling
- Quality checklist confirming specification completeness

## Outcome

- ✅ Impact: Complete backend specification ready for implementation
- 🧪 Tests: none
- 📁 Files: Created spec.md and requirements checklist
- 🔁 Next prompts: Proceed with planning and implementation
- 🧠 Reflection: Specification aligns with all requirements and follows security best practices

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS - All requirements met
- Prompt variant (if applicable): standard specification creation
- Next experiment (smallest change to try): Begin backend implementation planning