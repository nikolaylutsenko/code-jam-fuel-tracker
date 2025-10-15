
<!--
Sync Impact Report
Version change: 1.x.x → 2.0.0
Modified principles: All replaced with Clean Code-aligned principles for .NET and Angular
Added sections: Technology Constraints, Development Workflow
Removed sections: None (template sections renamed/repurposed)
Templates requiring updates: plan-template.md (✅), spec-template.md (✅), tasks-template.md (✅)
Follow-up TODOs: TODO(RATIFICATION_DATE): Original ratification date unknown; please supply if available.
-->

# FuelTracker Constitution


## Core Principles


### I. Clarity Over Cleverness

Write simple, self-explanatory code. Avoid unnecessary abstractions, complex logic, or deeply nested conditionals. Prioritize readability and maintainability in both .NET and Angular codebases.

### II. Meaningful Naming

Use clear, descriptive names for variables, methods, classes, and components that express intent. Naming must make code self-documenting wherever possible.

### III. Single Responsibility

Each class, method, or component must do one thing and do it well (SRP from SOLID). Angular components focus on presentation; services handle business logic and data.

### IV. Consistent Structure

Follow project conventions for file layout, naming, and code formatting. .NET: StyleCop, .editorconfig. Angular: Angular style guide, ESLint, Prettier, strict TypeScript, folder-by-feature.

### V. Dependency Injection

Prefer constructor injection and inversion of control for testability and decoupling. Avoid service locators; keep services stateless where possible.

### VI. Error Handling & Logging

Use structured exceptions; avoid catching general exceptions. Log meaningfully with context. Angular: use interceptors for HTTP errors, show user-friendly messages, and avoid swallowing errors.

### VII. Testing Discipline

Cover core logic with unit tests. Methods must be deterministic and testable. Angular: use Jest/Karma + TestBed, harnesses for UI, prioritize critical paths and pure logic.

### VIII. Code Reviews & DRY

Peer review is required to uphold quality, prevent duplication, and share knowledge. Reuse shared components and helpers instead of rewriting logic. Enforce DRY (Don't Repeat Yourself).

### IX. Documentation

Keep code self-documenting. Add concise XML or inline comments only when needed for clarity. Brief comments when intent isn’t obvious; documentation is not a substitute for clear code.

### X. Security & Accessibility (A11y)

Sanitize dynamic content, avoid unsafe patterns (e.g., innerHTML). Use ARIA roles, keyboard navigation, and color-contrast checks. Security and accessibility are non-negotiable.


## Technology Constraints

- .NET backend must use Clean Code and SOLID principles, StyleCop, and .editorconfig for formatting.
- Angular frontend must follow Angular style guide, strict TypeScript, ESLint, Prettier, and folder-by-feature structure.
- Strong typing is required; avoid 'any' in TypeScript and dynamic in C#.
- Use dependency injection frameworks provided by .NET and Angular.
- Prefer Reactive Forms for Angular; use OnPush change detection and async pipe where feasible.
- All code must be covered by automated tests for core logic.


## Development Workflow

- All code changes require peer review before merge.
- Code must pass linting, formatting, and all automated tests before merging.
- New features and bug fixes must include or update relevant tests.
- Code reviews must verify adherence to all Core Principles.
- Violations of principles must be justified and documented in the implementation plan.


## Governance

- This constitution supersedes all other development practices for FuelTracker.
- Amendments require documentation, team approval, and a migration plan for any breaking changes.
- Constitution version must increment according to semantic versioning:

  - MAJOR: Backward incompatible governance/principle removals or redefinitions.
  - MINOR: New principle/section added or materially expanded guidance.
  - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.
- All PRs and reviews must verify compliance with the constitution.
- Compliance reviews are required at each release milestone.
- Use this constitution as the authoritative runtime development guidance.

**Version**: 2.0.0 | **Ratified**: TODO(RATIFICATION_DATE): Original ratification date unknown | **Last Amended**: 2025-10-13
<!-- Version: 2.0.0 | Ratified: TODO(RATIFICATION_DATE): Original ratification date unknown | Last Amended: 2025-10-13 -->