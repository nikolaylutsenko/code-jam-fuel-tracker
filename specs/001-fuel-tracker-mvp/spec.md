
# Feature Specification: Fuel Tracker — MVP

**Feature Branch**: `001-fuel-tracker-mvp`  
**Created**: 2025-10-13  
**Status**: Draft  
**Input**: User description: "Minimum viable product (MVP) for a web application that helps drivers record fuel fill-ups and analyze consumption and costs over time. See full requirements in user prompt."


## User Scenarios & Testing *(mandatory)*

### User Story 1 - Register, Add Vehicle, and Log First Fill-Up (Priority: P1)

As a new user, I want to register, add my vehicle, and log my first full fuel fill-up so I can start tracking my fuel consumption and costs.

**Why this priority**: This is the core onboarding flow; without it, no other value can be delivered.

**Independent Test**: Can be fully tested by registering a new account, adding a vehicle, and logging a fill-up. The user should see their entry in history and stats.


**Acceptance Scenarios**:

1. **Given** a new visitor, **When** they sign up with a valid email and password, **Then** an account is created and they are signed in.
2. **Given** a signed-in user, **When** they add a vehicle and log a valid fill-up, **Then** the entry is saved and appears in their history.


---

### User Story 2 - View and Analyze Fuel History & Stats (Priority: P2)

As a user, I want to view my fill-up history and see statistics (cost per liter, consumption, rolling averages, per-brand comparisons) so I can understand my fuel usage and spending over time.

**Why this priority**: Delivers the main analytical value of the app, enabling users to make informed decisions.

**Independent Test**: Can be tested by logging multiple fill-ups and verifying that history, stats, and charts update correctly.


**Acceptance Scenarios**:

1. **Given** multiple fill-ups, **When** the user views the dashboard or stats, **Then** all metrics and charts reflect the correct calculations and filters.
2. **Given** a selected period or vehicle, **When** the user changes the selection, **Then** all widgets and charts update accordingly.


---

### User Story 3 - Edit/Delete Entries and Manage Profile (Priority: P3)

As a user, I want to edit or delete my fuel entries, manage my vehicles, and update my profile/settings (units, currency, etc.) so my data and preferences stay accurate.

**Why this priority**: Ensures data integrity and user control, supporting ongoing engagement.

**Independent Test**: Can be tested by editing/deleting entries, changing settings, and verifying updates in history and stats.


**Acceptance Scenarios**:

1. **Given** existing entries, **When** the user edits or deletes an entry, **Then** history and stats update consistently.
2. **Given** a user changes their unit or currency preferences, **When** they view stats, **Then** all values and labels reflect the new settings without altering stored data.


---

### Edge Cases

- What happens if a user tries to enter a fill-up with an odometer lower than the previous entry for the same vehicle?
- How does the system handle negative or zero values for liters or amount?
- What if a user tries to enter a fill-up with a future date?
- How are stats recalculated if an entry is added with a date earlier than an existing entry?
- What happens if a user deletes the only vehicle or all entries?
- How does the app behave if the user changes unit preferences after entering data?


## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to register, sign in, and sign out using email and password.
- **FR-002**: System MUST validate email format and uniqueness during registration.
- **FR-003**: System MUST enforce password policy: minimum 8 characters, at least 1 letter and 1 number.
- **FR-004**: System MUST persist user sessions until explicit logout or expiration.
- **FR-005**: System MUST allow users to add, edit, and delete vehicles (with required and optional fields).
- **FR-006**: System MUST allow users to create, edit, and delete fuel fill-up entries for their vehicles.
- **FR-007**: System MUST require all fill-ups to be full fill-ups (partial fill-ups out of scope for MVP).
- **FR-008**: System MUST validate that odometer values are monotonically increasing per vehicle.
- **FR-009**: System MUST prevent negative or zero values for liters and total amount.
- **FR-010**: System MUST prevent fill-up dates in the future (beyond today).
- **FR-011**: System MUST recalculate derived stats if an entry is added or edited with a date earlier than an existing entry.
- **FR-012**: System MUST provide history and detail views for fill-ups, sortable and filterable by date, brand, grade, station, and vehicle.
- **FR-013**: System MUST provide pagination or infinite scroll for history lists.
- **FR-014**: System MUST compute and display per-fill and aggregate metrics (cost per liter, consumption, cost per km, rolling averages, per-brand comparisons, etc.).
- **FR-015**: System MUST allow users to set and update profile fields: display name, preferred currency, distance unit, volume unit, and time zone.
- **FR-016**: System MUST store all canonical data in metric units; conversions for display only.
- **FR-017**: System MUST allow users to delete their account and all associated data.
- **FR-018**: System MUST enforce data isolation so users can only access their own data.
- **FR-019**: System MUST log authentication events (sign-in, password reset requests) in the database.
- **FR-020**: System MUST provide Terms of Service and Privacy Policy pages.
- **FR-021**: System MUST allow users to export their data (CSV) and delete it on request.
- **FR-022**: System MUST display error messages in a user-friendly way and not expose stack traces.
- **FR-023**: System MUST support responsive design for mobile and desktop.
- **FR-024**: System MUST support the latest two major versions of Chrome.
- **FR-025**: System MUST render first meaningful content within 2 seconds on typical broadband and mid-range devices.
- **FR-026**: System MUST complete history and dashboard queries for up to 5,000 entries within 500 ms (p95) server-side.
- **FR-027**: System MUST round and display values according to specified rules (currency, volume, efficiency, etc.).
- **FR-028**: System MUST provide empty-state messaging when no data is available for a selected range.
- **FR-029**: System MUST provide a sticky “Add Fill-Up” button and inline validation on forms.
- **FR-030**: System MUST provide tooltips/glossary for metrics.

### Key Entities

- **User**: Represents an individual account; attributes include email, password hash, display name, preferences (currency, units, time zone).
- **Vehicle**: Represents a car owned by a user; attributes include name/label (required), make/model, year, fuel type; related to User and FuelEntry.
- **FuelEntry**: Represents a single fill-up; attributes include vehicle, date, odometer, station name, fuel brand, fuel grade, liters, total amount, notes; related to Vehicle.
- **DerivedMetric**: Represents computed stats per fill-up or aggregate (e.g., cost per liter, consumption, rolling averages); not stored, but calculated on demand.


## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can register, add a vehicle, and log their first fill-up in under 5 minutes.
- **SC-002**: 95% of valid fill-up entries are saved and reflected in history and stats without errors.
- **SC-003**: All calculated stats and charts update within 1 second of data changes (P95, up to 5,000 entries).
- **SC-004**: 90% of users successfully complete a fill-up entry and view stats on their first attempt.
- **SC-005**: All user data is isolated; no user can access another’s data.
- **SC-006**: All error messages are user-friendly and do not expose technical details.
- **SC-007**: Application is fully usable on mobile (≥360px) and desktop (≥1280px) screens.
- **SC-008**: All features are accessible after a clean `git clone` and `docker compose up`.

