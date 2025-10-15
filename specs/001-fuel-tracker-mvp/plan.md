# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.


**Language/Version**: .NET 9 (C#), Angular (latest stable), TypeScript (latest), PostgreSQL 16  
**Primary Dependencies**: .NET Aspire 9 (archistration), EF Core 9, Angular Material, Angular CLI, ASP.NET Core, AutoMapper, FluentValidation, Docker Compose, CSRF/session cookie auth, Identity, Material UI, RxJS, ESLint, Prettier  
**Storage**: PostgreSQL 16 (with EF Core 9 migrations auto-run in separate project at startup)  
**Testing**: xUnit (backend), Jest/Karma (frontend), TestBed, Playwright/Cypress (E2E), NEEDS CLARIFICATION for CI setup  
**Target Platform**: Linux/Windows server (backend), modern browsers (frontend, Chrome latest 2 versions, responsive/mobile/desktop)  
**Project Type**: Web application (separate backend and frontend, orchestrated with Aspire)  
**Performance Goals**: Server-side: p95 <500ms for history/dashboard queries (up to 5,000 entries); Frontend: FMP <2s on broadband/mid-range devices  
**Constraints**: Responsive design (Angular Material, breakpoints for mobile/desktop), session cookie auth with CSRF, data isolation, error handling (no stack traces to user), auto migrations, docker-compose for full stack, NEEDS CLARIFICATION for email delivery and production deployment  
**Scale/Scope**: MVP for single-tenant, 1-2k users, up to 5,000 entries per user, extensible for multi-tenant future

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*


**Gates (must pass):**
- Clarity Over Cleverness: All code must be simple, self-explanatory, and avoid unnecessary abstractions (backend and frontend).
- Meaningful Naming: All variables, methods, classes, and components must use clear, descriptive names.
- Single Responsibility: Each class, method, or component must do one thing well (SRP/SOLID).
- Consistent Structure: .NET must use StyleCop/.editorconfig; Angular must follow Angular style guide, ESLint, Prettier, folder-by-feature.
- Dependency Injection: Use DI frameworks in .NET and Angular; avoid service locators.
- Error Handling & Logging: Use structured exceptions, meaningful logging, HTTP interceptors for frontend errors, user-friendly error messages.
- Testing Discipline: Core logic must be covered by unit tests (xUnit, Jest/Karma, TestBed, E2E for critical paths).
- Code Reviews & DRY: Peer review required; no duplication; shared helpers/components reused.
- Documentation: Code must be self-documenting; concise comments only when intent is unclear.
- Security & Accessibility: Sanitize dynamic content, use ARIA roles, enforce session cookie auth with CSRF, ensure A11y compliance.
- Technology Constraints: .NET backend must use Clean Code/SOLID, StyleCop, .editorconfig; Angular must use strict TypeScript, ESLint, Prettier, folder-by-feature; strong typing everywhere.
- Development Workflow: All code must pass lint, formatting, and tests before merge; all changes require peer review; violations must be justified in Complexity Tracking.
- Governance: Constitution is authoritative; amendments require documentation and approval; compliance reviews at each milestone.

**NEEDS CLARIFICATION:**
- CI/CD pipeline and test coverage enforcement details
- Email delivery mechanism for registration/auth flows
- Production deployment and secrets management

## Project Structure

### Documentation (this feature)

```
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking


**No violations of the constitution detected at this stage.**

All unresolved clarifications are listed in the Technical Context and Constitution Check sections as NEEDS CLARIFICATION. These must be addressed in Phase 0 research. If not resolved, ERROR and halt before proceeding to design.
