# Purchasing verification tasks

## Current baseline

- Prisma schema validation, TypeScript, lint, and production build pass; all 23 migrations are applied to the configured database.
- Isolated database `erp_purchasing_test_20261228` has all 23 migrations applied and the project seed data loaded.
- Four isolated test identities are prepared: requester, purchasing manager, warehouse staff, and unauthorized user.
- Browser test confirmed a request is created with the logged-in requester and correct item totals; approval and one PO have also been exercised.
- Browser test also confirmed rejection, multi-supplier PO grouping, and that PR/PO detail pages and their list breadcrumbs load without 404 or page errors.
- Duplicate generation, server-side unauthorized actions and invalid receipt requests, concurrent receipts, and the complete flow remain to be verified.
- No test runner is configured in `package.json`.
- Owners are unassigned so the tasks can be distributed.

## Tasks

### PT-01 - Prepare an isolated test database

- **Priority:** P0
- **Status:** Done
- **Owner:** Unassigned
- **Depends on:** None
- **Goal:** Create a disposable database separate from the configured `erp` database.
- **Acceptance criteria:**
  - Verified the test connection points to `erp_purchasing_test_20261228`, separate from `erp`.
  - Do not use `npm run prisma`; it runs `prisma migrate reset --force`.
  - Test database name recorded without credentials.

### PT-02 - Validate migrations and seed on a fresh database

- **Priority:** P0
- **Status:** Done
- **Owner:** Unassigned
- **Depends on:** PT-01
- **Goal:** Apply all 23 migrations and load the minimum seed data needed by Purchasing.
- **Acceptance criteria:**
  - `prisma migrate deploy` completed on the empty test database.
  - `prisma migrate status` reports the database up to date.
  - Seed data provides approval, receipt, purpose, supplier, item, request, and PO records.

### PT-03 - Prepare test identities and roles

- **Priority:** P0
- **Status:** Done
- **Owner:** Unassigned
- **Depends on:** PT-02
- **Goal:** Create test identities for a requester, authorized approver, receiver, and unauthorized user.
- **Acceptance criteria:**
  - Approver has `purchasing_manager`.
  - Receiver has `warehouse_staff`.
  - Requester and unauthorized identity have no purchasing approval/receipt roles.
  - Role changes were limited to the isolated test database.

### PT-04 - Verify purchase request creation

- **Priority:** P1
- **Status:** Done
- **Owner:** Unassigned
- **Depends on:** PT-03
- **Goal:** Exercise request creation as the requester, including multiple items and suppliers.
- **Acceptance criteria:**
  - Browser test confirmed the creator comes from the authenticated session.
  - Request item and totals persisted correctly (1 item, quantity 1, total 37).
  - Invalid input cases remain to be checked as part of follow-up coverage.

### PT-05 - Verify review and purchase order generation

- **Priority:** P1
- **Status:** In progress
- **Owner:** Unassigned
- **Depends on:** PT-04
- **Goal:** Exercise approve/reject decisions and PO creation grouped by supplier.
- **Acceptance criteria:**
  - Authorized approver approved a request and generated one linked PO for its supplier.
  - Rejection passed; a request with two suppliers generated one PO per supplier.
  - PR/PO detail pages load, and detail breadcrumbs navigate to the correct list route without 404 or page errors.
  - Unauthorized action and duplicate creation remain to be checked.
  - Preserve item links and quantities when verifying supplier grouping.

### PT-06 - Verify partial and complete receiving

- **Priority:** P1
- **Status:** In progress
- **Owner:** Unassigned
- **Depends on:** PT-05
- **Goal:** Exercise partial receipt, completion, and invalid/concurrent receipt attempts.
- **Acceptance criteria:**
  - Partial receipts are recorded in history and update remaining quantities/status. Verified for PO-261228-001 at 18/20 received.
  - Final receipt marks the PO complete with the correct received percentage. Verified for PO-261228-001 at 20/20 and 100%.
  - Browser validation blocked a quantity of 3 against a remaining 2; the PO was unchanged. An unauthorized user saw no receipt form plus a role notice. Server-side rejection remains to be tested.
  - Concurrent receipt attempts remain to be tested. The action uses a transaction and conditional item update on `receiveQuantity`, but this is not a concurrency test.

### PT-07 - Record test results and follow-up

- **Priority:** P2
- **Status:** Not started
- **Owner:** Unassigned
- **Depends on:** PT-02, PT-04, PT-05, PT-06
- **Goal:** Capture reproducible results and identify any regression tests to add.
- **Acceptance criteria:**
  - Record test steps, pass/fail results, and any defects in `PROJECT_STATUS.md`.
  - Add focused automated tests only where the repository has a suitable test approach.
  - Leave the test database isolated; do not copy test data into the configured `erp` database.

## Safety note

Never point a reset, seed, or migration test at a database containing data that must be retained. The existing `npm run prisma` script resets its configured database.
