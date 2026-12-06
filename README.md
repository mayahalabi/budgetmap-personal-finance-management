# BudgetMap — Personal Finance Management System

BudgetMap is a personal finance management and analytics application designed to help users understand their financial activity, organize income and expenses, manage monthly budgets, and track savings goals through a clean, centralized interface.

Developed as an educational software engineering project, BudgetMap combines a modular React frontend, REST-style API integration, and a PostgreSQL database design.

## Features

| Module | Description |
| --- | --- |
| Financial dashboard | View total income, total expenses, remaining budget, and interactive financial charts. |
| Transactions | Add, edit, delete, and search income and expense records. |
| Categories | Create and manage custom financial categories. |
| Monthly budgets | Set category-based spending limits, navigate between months, and visualize budget utilization. |
| Savings goals | Define target amounts and deadlines, update savings, and track completion with progress bars. |
| Financial reports | Select a month and year and request a CSV export of budgets, transactions, and goals. |
| Notifications | View financial notifications and updates. |
| Account management | Register with an avatar, log in, update profile information, change passwords, and log out. |

The frontend also includes form validation, loading and empty states, search interfaces, toast feedback, and confirmation dialogs for destructive actions.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, JavaScript (ES6+), JSX |
| Navigation | React Router DOM |
| Styling | CSS, Bootstrap, Flexbox, CSS Grid |
| Data visualization | Recharts |
| User feedback | React-Toastify, SweetAlert2 |
| API communication | Fetch API, HTTP, JSON, REST-style endpoints |
| Authentication integration | Bearer tokens, browser LocalStorage |
| Database | PostgreSQL, SQL, PL/pgSQL |

## Financial Analytics

The dashboard presents three key financial indicators:

- **Total Income** — money received.
- **Total Expenses** — money spent.
- **Remaining Budget** — remaining budget reported by the API.

Recharts provides bar charts for income versus expenses and spending by category. Budget utilization and savings goal completion are displayed using dynamic, color-coded progress bars. The currency formatting utility uses USD (`en-US`).

The monthly report interface requests CSV exports for further analysis in spreadsheet software or other data analysis tools.

## Application Architecture

BudgetMap separates presentation, state management, and API communication to improve maintainability and component reuse.

```mermaid
flowchart TD
    A[React application] --> B[Pages and reusable components]
    B --> C[Custom React hooks]
    C --> D[Frontend API services]
    D --> E[Backend API]
    C -->|Dashboard request| E
    E -. Intended persistence .-> F[(PostgreSQL)]
    G[Shared utilities] --> B
    G --> C
```

- **Pages:** coordinate application workflows, forms, search, and feedback.
- **Components:** reusable forms, tables, navigation bars, metric cards, and charts.
- **Hooks:** manage asynchronous operations, loading states, errors, and local state synchronization.
- **Services:** encapsulate HTTP requests using JavaScript classes and shared module instances.
- **Utilities:** provide currency and date formatting, string processing, debouncing, and browser storage helpers.

## Project Structure

```text
midtermProject/
├── api/
│   └── database/
│       ├── migrations/
│       │   └── add_auth.sql
│       └── schema.sql
└── frontend/
    ├── public/
    │   └── avatars/
    └── src/
        ├── components/
        │   ├── auth/
        │   ├── budgets/
        │   ├── categories/
        │   ├── dashboard/
        │   ├── goals/
        │   ├── transactions/
        │   ├── NotificationList.jsx
        │   └── SettingsForm.jsx
        ├── hooks/
        ├── pages/
        ├── services/
        ├── utils/
        ├── App.css
        ├── App.jsx
        ├── CustBtn.jsx
        ├── index.css
        └── main.jsx
```

The tree shows the reviewed portion of the repository.

## Database Design

The PostgreSQL schema targets a database named `finance_db` and defines six core entities:

| Table | Purpose |
| --- | --- |
| `users` | User accounts and personal information |
| `categories` | User-defined financial categories |
| `transactions` | Income and expense records |
| `budgets` | Financial spending limits |
| `goals` | Savings targets and progress |
| `notifications` | Financial messages and read status |

```mermaid
erDiagram
    USERS ||--o{ CATEGORIES : owns
    USERS ||--o{ TRANSACTIONS : owns
    USERS ||--o{ BUDGETS : owns
    USERS ||--o{ GOALS : owns
    USERS ||--o{ NOTIFICATIONS : receives
    CATEGORIES o|--o{ TRANSACTIONS : classifies
```

The schema includes primary keys, foreign keys, financial amount constraints, timestamps, and automatic update-time triggers. An authentication migration adds password-hash and role fields and a case-insensitive unique email index.

The diagram represents the intended entity relationships; the supplied schema permits nullable foreign keys.

## API Integration

The frontend is configured to communicate with `http://localhost:4000/api`.

| API endpoint or group | Purpose |
| --- | --- |
| `POST /api/auth/register` | User registration |
| `POST /api/auth/login` | User authentication |
| `PUT /api/auth/change-password` | Password change |
| `GET /api/dashboard` | Dashboard analytics |
| `/api/transactions` | Transaction management and search |
| `/api/categories` | Category management and search |
| `/api/budgets` | Budget management and monthly filtering |
| `/api/goals` | Savings goal management and search |
| `/api/notifications` | Notification retrieval and management requests |
| `/api/users` | User profile and account operations |
| `GET /api/transactions/spending-by-category` | Category spending data |
| `GET /api/reports/monthly/export/csv` | Monthly CSV export request |

These are the endpoints referenced by the frontend; server-side implementation and availability are not established by this README.

## Getting Started

### Prerequisites

- Node.js and npm
- PostgreSQL
- The project's backend API and its configuration

### Local setup

1. Clone or download the repository and enter the `midtermProject` directory (if present).
2. Create a PostgreSQL database named `finance_db`.
3. Review `api/database/schema.sql` and `api/database/migrations/add_auth.sql` before applying them. The schema contains legacy index statements and must be reconciled with the current API's expected fields before a fresh installation.
4. Configure and start the backend using its own package scripts and environment settings. The frontend expects the API on port `4000`.
5. In the frontend directory, install dependencies using `npm install` if its `package.json` is present. Run the development script defined there (`npm run dev` if that script is provided).
6. Open the frontend address printed by the development server.

Exact dependency versions, backend startup commands, and environment variables depend on repository files not included in the reviewed source. Do not commit database credentials, authentication secrets, or real user data.

## Project Status

BudgetMap is an educational project with frontend workflows and database design implemented. End-to-end behavior has not been verified in this review. Areas for further development include reconciling the database schema with API payloads, strengthening route protection and authorization, completing notification actions, and consolidating API request handling.

## Author

**Maya Halabi**

[GitHub](https://github.com/mayahalabi)
