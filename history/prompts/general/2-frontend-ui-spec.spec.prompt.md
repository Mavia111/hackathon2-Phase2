---
id: 2
title: Frontend UI Spec
stage: spec
date: 2026-01-24
surface: agent
model: claude-sonnet-4-5-20250929
feature: 001-ui-spec
branch: 001-ui-spec
user: user
command: /sp.specify
labels: [frontend, ui, specification, nextjs, authentication]
links:
  spec: specs/001-ui-spec/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-ui-spec/spec.md
  - specs/001-ui-spec/pages.md
  - specs/001-ui-spec/components.md
  - specs/001-ui-spec/checklists/requirements.md
tests:
  - none
---

## Prompt

```
/sp.specify

Focus ONLY on the frontend for Phase II.

Define detailed frontend specifications for the Todo Web Application using Next.js 16+ (App Router).

The specs must cover:
- Application routing using App Router
- Public pages (signup, signin)
- Protected pages (task list, create/edit task)
- Layout structure (auth vs app layout)
- Responsive UI using Tailwind CSS
- Reusable UI components
- Frontend authentication flow using Better Auth
- JWT handling on the frontend
- Centralized API client that attaches JWT to every request
- Loading, error, and empty states

Structure the output under:
- /specs/ui/pages.md
- /specs/ui/components.md

Ensure:
- Server Components by default
- Client Components only where interactivity is required
- No backend or database implementation
- Alignment with root and frontend CLAUDE.md rules

Do NOT write implementation code.
Only create or refine frontend specifications.
```

## Response snapshot

Created comprehensive frontend specifications for the Todo Web Application, including:
- Detailed page specifications covering signup, signin, task list, create/edit task pages
- Component specifications for reusable UI components
- JWT handling with HTTP-only cookies and refresh tokens
- Authentication flow and centralized API client specifications
- Loading, error, and empty state handling
- Responsive UI requirements using Tailwind CSS
- Proper routing structure with auth vs app layouts

## Outcome

- ✅ Impact: Complete frontend specification ready for implementation
- 🧪 Tests: none
- 📁 Files: Created spec.md, pages.md, components.md, and requirements checklist
- 🔁 Next prompts: Proceed with planning and implementation
- 🧠 Reflection: Specifications align with Next.js 16+ App Router patterns and authentication requirements

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): PASS - All requirements met
- Prompt variant (if applicable): standard specification creation
- Next experiment (smallest change to try): Begin implementation planning