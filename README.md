# Recruitment Management Platform

A modern, high-performance monorepo platform designed to replace legacy recruitment PHP applications. The platform separates candidate-facing application intake from private HR recruitment management while serving both via a unified, modular Node.js/Express REST API.

---

## 1. Project Overview

The system consists of two isolated React frontend applications and a modular backend:

- **Candidate Portal** (`apps/candidate-portal`): Public mobile-responsive intake form accessed primarily via QR codes shared on social media and job postings. Candidates fill in personal and professional details, upload resumes, and receive clean submission confirmations without initial login requirements.
- **HR Management Portal** (`apps/hr-portal`): Private internal management system for recruiters and hiring managers. Features candidate search, filtering, pipeline stage transitions, interview scheduling, visual analytics, candidate messaging, and campaign/QR-code tracking.
- **REST API** (`apps/api`): Node.js + Express + TypeScript API using modular architecture (`routes → controllers → services → repositories → database`).

---

## 2. Monorepo Architecture

```
recruitment-platform/
├── apps/
│   ├── candidate-portal/   # Public Candidate React Application
│   ├── hr-portal/          # Private HR Management Portal React Application
│   └── api/                # Express REST API Backend
├── packages/
│   ├── shared/             # Consolidated TypeScript types, validators, constants
│   └── ui/                 # Reusable React UI component primitives & CSS tokens
├── database/               # Migrations, DDL schemas, and seed scripts
└── docs/                   # Architecture diagrams, API specs, and ADRs
```

---

## 3. System Requirements

- **Node.js**: `v18.x` or `v20.x`
- **npm**: `v9.x` or higher
- **PostgreSQL**: `v14.x` or higher (Optional for initial API bootup; API includes graceful offline database probe)

---

## 4. Installation

Clone the repository and install all workspace dependencies from the root directory:

```bash
git clone <repository-url>
cd CIPL-resume
npm install
```

---

## 5. Environment Setup

Copy `.env.example` templates to `.env` in each respective workspace:

```bash
# Backend API Environment Setup
cp apps/api/.env.example apps/api/.env

# Candidate Portal Environment Setup
cp apps/candidate-portal/.env.example apps/candidate-portal/.env

# HR Portal Environment Setup
cp apps/hr-portal/.env.example apps/hr-portal/.env
```

### Key Environment Variables (`apps/api/.env`)
- `PORT`: HTTP API port (Default: `4000`)
- `NODE_ENV`: Application mode (`development` / `production`)
- `DATABASE_URL`: PostgreSQL connection string (`postgresql://postgres:postgres@localhost:5432/recruitment_db`)
- `JWT_SECRET`: Secret key used for signing session tokens
- `CORS_ORIGIN`: Allowed origins list

---

## 6. Development Commands

The root workspace includes scripts to run all services concurrently or individually:

```bash
# Run all applications concurrently (API, Candidate Portal, HR Portal)
npm run dev

# Run individual workspaces
npm run dev:api         # Starts Express API on http://localhost:4000
npm run dev:candidate   # Starts Candidate Portal on http://localhost:3001
npm run dev:hr          # Starts HR Portal on http://localhost:3000

# Build all applications & packages
npm run build

# Run TypeScript typechecks across all workspaces
npm run typecheck

# Code formatting & linting
npm run lint
npm run format
```

---

## 7. Folder Structure & Responsibilities

- **`apps/candidate-portal`**: Candidate form submission UI, public confirmation page, light-weight assets.
- **`apps/hr-portal`**: Dashboard widgets, candidate search grid, pipeline board, interview scheduling, campaign management.
- **`apps/api`**: Modular API handlers divided by domain (`auth`, `candidates`, `applications`, `interviews`, `pipeline`, `reports`, `emails`, `qr-codes`).
- **`packages/shared`**: Centralized domain interfaces (`types/`), helper functions & regex validators (`utils/`), and system constants (`constants/`).
- **`packages/ui`**: Shared presentational UI component primitives and CSS tokens.
- **`database/`**: Schema migrations (`migrations/`), database structure docs (`schema/`), and initial seeds (`seeds/`).

---

## 8. Git Workflow

The project uses a standard Gitflow branch model to support seamless multi-developer collaboration:

```
main       (Production releases only)
  ▲
  │
develop    (Active integration branch)
  ▲
  ├── feature/candidate-application
  ├── feature/hr-dashboard
  ├── feature/authentication
  ├── feature/candidate-api
  └── feature/interviews
```

1. **`main`**: Protected branch containing only production-ready releases. Direct commits are strictly prohibited.
2. **`develop`**: Integration branch for active sprint development.
3. **`feature/*`**: Isolated feature branches created off `develop`.

---

## 9. Branch Naming Conventions

All new work must be performed on dedicated feature branches named according to the target feature area:

- `feature/candidate-application`
- `feature/hr-dashboard`
- `feature/authentication`
- `feature/candidate-api`
- `feature/interviews`
- `feature/qr-campaigns`

---

## 10. Pull Request Expectations

1. **Base Branch**: Pull Requests must be targeted against `develop` (never directly to `main`).
2. **Pre-Submit Checks**: Before submitting a PR, ensure all quality checks pass locally:
   ```bash
   npm run typecheck
   npm run build
   ```
3. **Code Reviews**: Every PR requires review and approval from the peer developer prior to merging.
4. **No Direct Pushes**: Developers must never force-push or directly commit to `develop` or `main`.
# CIPL-Resume
