# System Architecture & Design

The **Finance & Health Daily Planner** is structured as an offline-first monorepo that strictly decouples financial ledger tracking from sensitive personal health routines.

```
finance-health-planner/
├── apps/
│   ├── web/        # Next.js App Router (TypeScript + Tailwind CSS)
│   └── mobile/     # React Native + Expo companion application
├── packages/
│   ├── shared/     # Common TypeScript domain types and validation contracts
│   └── database/   # SQLite schema definitions and client storage adapters
├── docs/           # System architecture, privacy model, and contribution guide
├── .env.example
├── README.md
└── LICENSE
```

## Key Architectural Principles

### 1. Domain Decoupling
Financial records (expenses, categories, monthly budgets) and Health records (medications, dose schedules, adherence logs) are managed via separate domain models. This prevents accidental exposure of health data through financial audit logs or CSV balance sheets.

### 2. Offline-First & Client Storage
* **Web**: Uses browser `localStorage` and `IndexedDB` abstractions. No sensitive user records are transmitted to third-party tracking servers.
* **Database**: Includes a declarative SQLite schema (`packages/database/src/schema.sql`) for local desktop/embedded persistence.

### 3. Data Portability
Users have complete ownership over their data via:
* **CSV Export**: Standard tabular export for financial expense records.
* **Full JSON Backup & Restore**: One-click complete migration and snapshot restore.
