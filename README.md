# Daily Balance & Health Hub

> An offline-first, privacy-focused daily planner combining personal expense budgeting and medication scheduling into a single, clean workspace.

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![Local First](https://img.shields.io/badge/Storage-100%25%20Local-blue.svg)](docs/PRIVACY.md)

---

## 🌐 Try the Live App (Zero Install Required)

Once pushed to GitHub, this project automatically deploys to **GitHub Pages**! 
Anyone can use the planner directly in their browser on desktop or mobile:
👉 **`https://<your-username>.github.io/finance-health-planner/`**

---

## The Real-Life Problem
Most daily budgeting and health tracking apps come with serious trade-offs:
1. **Intrusive accounts & remote tracking**: They require your email or phone number and sync personal spending habits and medical prescriptions to third-party ad networks.
2. **Clutter & feature overload**: Budgeting apps lack medication management, and health apps ignore your monthly healthcare expenses.
3. **No offline control**: If your connection drops, you can't view your daily checklist or record a quick store receipt.

**Daily Balance & Health Hub** solves this by keeping all data **100% on-device** (in your browser's local store or local SQLite), with zero tracking scripts and instant one-click data exports.

---

## Key Features

### 💰 Finance & Budget Tracker
* **Expense Logger**: Record expenses with store titles, amounts, dates, and category tags.
* **Monthly Budgets**: Set spending limits per category with real-time visual progress bars (turns amber at 80%, rose if exceeded).
* **Expense Ledger**: Filter, search, and delete transactions locally.
* **Spreadsheet Export**: Export your complete transaction history to a CSV file for Excel or Google Sheets.

### 💊 Health & Medication Routine
* **Prescription Scheduler**: Record medication names, dosages, frequencies, and scheduled daily times.
* **Today's Dose Checklist**: Chronological daily list with one-click **"✓ Mark Taken"** or **"Skip"** actions.
* **Adherence Score**: Visual calculation of today's completed vs. scheduled dose percentage.
* **Active Roster Management**: Pause, resume, or delete prescriptions anytime.

### 🔒 Privacy & Data Ownership
* **Zero Telemetry**: No third-party analytics, remote databases, or mandatory accounts.
* **Full JSON Backup & Restore**: Download an offline JSON snapshot of your entire database or restore from a previous file.
* **Hard Reset**: One-click wipe of all local data from the settings page.

---

## Project Structure (Monorepo)

```
finance-health-planner/
├── .github/workflows/deploy.yml # Automatic GitHub Pages deployment
├── apps/
│   ├── web/                     # Next.js 14 Web Application
│   │   ├── src/app/             # Next.js App Router (Dashboard, Finance, Health, Settings)
│   │   ├── src/lib/storage.ts   # Local-first client persistence engine
│   │   └── public/index.html    # Standalone zero-dependency web app for GitHub Pages
│   └── mobile/                  # React Native + Expo companion application
├── packages/
│   ├── shared/                  # Common TypeScript interfaces & domain types
│   └── database/                # SQLite schema and database adapters
├── docs/
│   ├── ARCHITECTURE.md          # Architecture and domain decoupling
│   └── PRIVACY.md               # Zero-telemetry on-device privacy guarantee
└── README.md
```

---

## How to Run Locally

### Option 1: Standalone Web App (No Node.js Required)
Simply double-click `apps/web/public/index.html` in your file explorer, or serve it locally:
```bash
cd apps/web/public
python -m http.server 3000
```
Open `http://localhost:3000` in any web browser.

### Option 2: Full Next.js Developer Setup (Requires Node.js 18+)
```bash
# Install dependencies across all monorepo packages
npm install

# Start the web development server
npm run dev:web
```
Open `http://localhost:3000` in your browser.

---

## ⚠️ Medical & Financial Disclaimer
This application is strictly an organizational and personal productivity tool. It does not provide medical diagnosis, treatment recommendations, or licensed financial advice. Always adhere to the explicit instructions provided by your licensed healthcare physician or pharmacist.

---

## License
Distributed under the [MIT License](LICENSE).
