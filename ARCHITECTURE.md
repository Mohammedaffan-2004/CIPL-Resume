# System Architecture & Directory Responsibilities

This document details the architectural boundaries, design principles, and module responsibilities across the recruitment platform monorepo.

---

## 🎯 Architecture Principles

1. **Strict Isolation of Frontends**: The `candidate-portal` and `hr-portal` are decoupled React applications. Candidate-facing logic and HR administration logic do not leak into each other's bundles.
2. **Feature-Driven Organization**: Frontend applications organize logic by business domain (`features/`) rather than technical type.
3. **Layered Backend Architecture**: The API enforces strict unidirectional dependency flow:
   `Routes → Controllers → Services → Repositories → Database`
   - **Controllers**: Handle HTTP requests/responses, request validation parsing, and status code mapping. **Zero business or database logic.**
   - **Services**: Implement business workflows, validation logic, external notifications, and data transformations. **Zero HTTP framework dependencies.**
   - **Repositories**: Execute database queries, ORM/SQL executions, and transactions. **Zero HTTP or presentation logic.**
4. **Cross-Cutting Infrastructure Services (`apps/api/src/services`)**: Storage adapters (file/resume uploads) and transactional email handlers are decoupled from specific business domain modules.
5. **Unified Shared Package (`packages/shared`)**: Single source of truth for domain interfaces, entity DTOs, regex validators, date formatters, and system constants shared between backend API endpoints and frontend applications.
6. **Reusable UI Isolation (`packages/ui`)**: Presentational atom/molecule UI components live outside specific apps to ensure consistent styling without coupling.

---

## 📂 Directory Responsibilities

### `apps/candidate-portal`
- **Responsibility**: Lightweight, fast, public-facing single-page application.
- **Key Modules**:
  - `src/features/application-form/`: Resume submission form, file upload inputs, candidate details fields.
  - `src/features/confirmation/`: Application submitted confirmation screen after successful submission.
  - `src/layouts/`: Candidate page layout wrappers.
  - `src/routes/`: App routing configuration.
  - `src/services/`: API integration handlers targeting public API routes.

### `apps/hr-portal`
- **Responsibility**: Feature-rich, administrative management interface for HR staff.
- **Key Modules**:
  - `src/features/auth/`: Login, authentication session state, password management.
  - `src/features/dashboard/`: Key metrics overview, quick actions, recruitment KPIs.
  - `src/features/candidates/`: Candidate list, advanced search, filtering, pagination, candidate profile view, resume preview, status update, export.
  - `src/features/interviews/`: Interview scheduling, candidate assignment, feedback entry forms.
  - `src/features/pipeline/`: Drag-and-drop or column-based recruitment pipeline stage management.
  - `src/features/reports/`: Visual graphs, data tables, analytics export functionality.
  - `src/features/emails/`: Email templates, communication log history, candidate messaging.
  - `src/features/qr-codes/`: Campaign management, QR code generator for job postings.
  - `src/layouts/`: Dashboard layout wrappers (Sidebar, Topbar).
  - `src/routes/`: Protected route guards and navigation configuration.

### `apps/api`
- **Responsibility**: Core business server handling REST API requests, authentication, file storage, and database persistence.
- **Structural Layers**:
  - `src/config/`: App environment parameters, server ports, database strings.
  - `src/database/`: PostgreSQL pool client initialization and raw database adapter.
  - `src/middlewares/`: Express request handlers:
    - `auth.middleware.ts`: Token verification and session attachment.
    - `rbac.middleware.ts`: Role-based access control guards (Admin, Recruiter, Interviewer).
    - `upload.middleware.ts`: Multipart form file upload parser (resume attachments).
    - `validation.middleware.ts`: Schema payload validation.
    - `logging.middleware.ts`: HTTP request logger.
    - `error.middleware.ts`: Global exception handling.
  - `src/modules/`: Business domain modules implementing `routes`, `controllers`, `services`, and `repositories` (`auth`, `candidates`, `applications`, `interviews`, `pipeline`, `reports`, `emails`, `qr-codes`).
  - `src/services/`: Infrastructure services (`storage.service.ts` for resume file saving & `email.service.ts` for transactional email delivery).
  - `src/utils/`: Infrastructure helpers such as structured loggers and standardized REST response wrappers.
  - `tests/`: Reserved space for `unit` and `integration` test suites.

### `packages/shared`
- **Responsibility**: Unified shared package providing domain contracts (`src/types`), common utilities (`src/utils`), and system constants (`src/constants`).

### `packages/ui`
- **Responsibility**: Primitive, un-opinionated React component library (Buttons, Form Inputs, Badges, Cards, Modals) and CSS design tokens.

### `database/`
- **Responsibility**: Database schema management.
  - `migrations/`: SQL migration files or runner configurations for schema changes.
  - `schema/`: Documentation of table DDL definitions and relationships.
  - `seeds/`: Placeholder scripts for seeding initial roles, default pipeline stages, and test environments.

### `docs/`
- **Responsibility**: Living documentation for developers and architects (`architecture/`, `api/`, `decisions/`).
