# Daily Balance & Health Hub

An offline-first, privacy-focused daily planner that combines personal expense budgeting and medication scheduling in one place.

## Why This Project?
Managing daily expenses and keeping up with prescription routines are two common daily chores. Most apps require cloud accounts, display ads, or sync sensitive health records to remote servers. This application keeps all personal records directly on your local device.

## Core Features
* **Expense Manager**: Track purchases across categories (Groceries, Housing, Healthcare, etc.)
* **Monthly Budgets**: Set spending limits per category with visual progress bars.
* **Medication Planner**: Schedule prescriptions, dosage, and daily intake times.
* **Daily Dose Checklist**: One-click dose marking (Taken or Skipped) with adherence tracking.
* **Data Portability**: Instant CSV export for spreadsheets and JSON backups for offline snapshots.
* **Privacy by Design**: Zero remote database dependencies; runs locally in your browser or desktop SQLite.

## Monorepo Layout
* pps/web/: Next.js 14 web application with Tailwind CSS.
* pps/web/public/index.html: Standalone interactive web app preview that runs immediately in any browser with zero installation.
* pps/mobile/: React Native Expo companion application.
* packages/shared/: Shared domain models and TypeScript contracts.
* packages/database/: SQLite schema definitions and local persistence adapters.

## Quick Start

### Option 1: Standalone Instant Preview (No Node.js Required)
Simply open pps/web/public/index.html directly in your browser or launch Python's built-in server:
`ash
cd apps/web/public
python -m http.server 3000
`
Then navigate to http://localhost:3000.

### Option 2: Full Next.js Web Application
`ash
npm install
npm run dev:web
`

## Disclaimer
This project is an organizational tracking tool and does not provide medical or financial advice. Always consult certified healthcare professionals regarding medications.

## License
MIT
