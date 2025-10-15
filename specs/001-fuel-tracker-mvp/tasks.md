# Fuel Tracker MVP — Task Breakdown

**Feature Name:** Fuel Tracker MVP

---

## Phase 1: Setup Tasks (Project Initialization)

- **T001**: Use .NET Aspire CLI to scaffold solution and orchestrator project for backend, frontend, and PostgreSQL [P]
- **T002**: Create backend and frontend projects using Aspire CLI structure (apps, services, infra) [P]
- **T003**: Add .editorconfig for basic formatting (optional for MVP) [P]
- **T004**: Add README with setup instructions (include Aspire usage) [P]

---

## Phase 2: Foundational Tasks (Blocking Prerequisites)

- **T007**: Configure PostgreSQL database and connection strings in Aspire orchestrator (backend) [X]
- **T008**: Set up EF Core 9 migrations and auto-run at startup (backend, orchestrated by Aspire) [x]
- **T009**: Implement authentication framework (session cookie, CSRF) (backend & frontend) [x]
- **T010**: Set up Angular Material and responsive theming (frontend) [x]
- **T011**: Add base error handling and logging (backend & frontend) [x]

---

## Phase 3: User Story 1 (P1) — Register, Add Vehicle, Log First Fill-Up

**[Story: US1]**

**Goal:** As a new user, I want to register, add my vehicle, and log my first full fuel fill-up so I can start tracking my fuel consumption and costs.

**Independent Test Criteria:** Register a new account, add a vehicle, log a fill-up, and see the entry in history and stats.

- **T012**: Implement User model and registration endpoint (backend) [x]
- **T013**: Implement Vehicle model and add-vehicle endpoint (backend) [x]
- **T014**: Implement FuelEntry model and log-fill-up endpoint (backend)
- **T015**: Create registration, login, and add-vehicle forms (frontend)
- **T016**: Create log fill-up form and validation (frontend)
- **T017**: Implement fill-up history view (frontend)
- **T018**: Integrate backend endpoints with frontend forms (register, add vehicle, log fill-up) [P]
- **T019**: Validate odometer, liters, amount, and date (backend & frontend)
- **T020**: Show entry in history and stats after logging fill-up (frontend)
- **T021**: [Checkpoint] US1: End-to-end test — register, add vehicle, log fill-up, verify in history

---

## Phase 4: User Story 2 (P2) — View and Analyze Fuel History & Stats

**[Story: US2]**

**Goal:** As a user, I want to view my fill-up history and see statistics (cost per liter, consumption, rolling averages, per-brand comparisons) so I can understand my fuel usage and spending over time.

**Independent Test Criteria:** Log multiple fill-ups and verify that history, stats, and charts update correctly.

- **T022**: Implement stats calculation service (backend)
- **T023**: Add endpoints for stats and history queries (backend)
- **T024**: Create dashboard and stats UI components (frontend)
- **T025**: Implement charts for consumption, cost, and brand comparisons (frontend)
- **T026**: Add filters (date, vehicle, brand, grade, station) to history/stats (frontend)
- **T027**: Implement pagination/infinite scroll for history (frontend)
- **T028**: Integrate stats endpoints with dashboard UI (frontend) [P]
- **T029**: Validate stats and chart updates after data changes (frontend)
- **T030**: [Checkpoint] US2: End-to-end test — log multiple fill-ups, verify stats/charts update

---

## Phase 5: User Story 3 (P3) — Edit/Delete Entries and Manage Profile

**[Story: US3]**

**Goal:** As a user, I want to edit or delete my fuel entries, manage my vehicles, and update my profile/settings (units, currency, etc.) so my data and preferences stay accurate.

**Independent Test Criteria:** Edit/delete entries, change settings, and verify updates in history and stats.

- **T031**: Implement edit/delete endpoints for vehicles and fuel entries (backend)
- **T032**: Implement profile/settings endpoints (backend)
- **T033**: Create edit/delete UI for vehicles and entries (frontend)
- **T034**: Create profile/settings UI (frontend)
- **T035**: Implement unit/currency conversion logic (frontend)
- **T036**: Integrate edit/delete/profile endpoints with frontend (frontend) [P]
- **T037**: Validate updates in history/stats after edits/deletes/settings changes (frontend)
- **T038**: [Checkpoint] US3: End-to-end test — edit/delete entries, change settings, verify updates

---

## Final Phase: Polish & Cross-Cutting Concerns

- **T039**: Add Terms of Service and Privacy Policy pages (frontend)
- **T040**: Implement data export (CSV) and account deletion (backend & frontend)
- **T041**: Add empty-state messaging and tooltips/glossary (frontend)
- **T042**: Finalize error handling, accessibility, and responsive design (frontend)
- **T043**: Performance tuning for queries and frontend load times
- **T044**: [Final Checkpoint] MVP: Full regression test and deployment readiness review

---

## Dependencies (User Story Completion Order)

- US1 (Register, Add Vehicle, Log Fill-Up) → US2 (View/Analyze History & Stats) → US3 (Edit/Delete, Manage Profile)

## Parallel Execution Examples

- T002, T003, T004, T005, T006 can be done in parallel after T001
- Within each user story, tasks marked [P] can be parallelized (e.g., backend/frontend integration)

## Implementation Strategy

- **MVP First**: Complete all US1 tasks for a working onboarding and logging flow
- **Incremental Delivery**: Each user story is a complete, independently testable increment

---

**Total Tasks:** 44
- US1: 10 tasks
- US2: 9 tasks
- US3: 8 tasks
- Setup/Foundational/Polish: 17 tasks


**Parallel Opportunities:** 10+ (see [P] markers)

**Independent Test Criteria:** Defined per user story above

**Suggested MVP Scope:** Complete all US1 tasks (T012–T021)

**Note:**
- .NET Aspire is used for local development orchestration of backend, frontend, and PostgreSQL. Docker Compose may be used for production or CI, but Aspire is the default for local developer experience.
