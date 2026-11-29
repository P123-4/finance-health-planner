# Privacy & Threat Model

Personal financial numbers and medication schedules are among the most sensitive categories of personal data. This application is architected from the ground up on zero-knowledge, local-first principles.

## Core Guarantees

1. **Zero External Telemetry**: The application contains no tracking scripts, third-party analytics pixels, or advertisement SDKs.
2. **On-Device Storage**: Ledger items, prescriptions, and dose logs are stored directly on the user's device in local browser storage or SQLite.
3. **Optional Authentication**: The core application functions immediately with zero sign-up or phone number requirements.
4. **Transparent Data Export**: All data can be extracted as plain text CSV or JSON at any moment.
5. **Irreversible Local Wipe**: Users can perform a hard wipe of their local database directly from the settings interface.
