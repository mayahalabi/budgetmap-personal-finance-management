# BudgetMap — Personal Finance Management & Analytics System

BudgetMap is a full-stack personal finance application that helps users organize income and expenses, manage category-based monthly budgets, track savings goals, and understand their financial activity through interactive dashboards and downloadable reports.

Developed as an educational software engineering project, BudgetMap combines a React frontend, a layered Node.js and Express REST API, and PostgreSQL-based financial analytics with automated email and in-app notifications.

## Features

| Module | Description |
| --- | --- |
| Financial dashboard | View total income, total expenses, net balance, category spending, and income-versus-expense charts. |
| Transactions | Record, edit, delete, and search income and expenses. |
| Categories | Organize financial records using custom categories. |
| Monthly budgets | Set category-specific spending limits, select reporting months, and track spending, remaining amounts, and utilization. |
| Budget alerts | Trigger an email when a newly recorded expense causes monthly category spending to exceed its configured limit, or adds to spending already above that limit. |
| Savings goals | Define savings targets and deadlines, update saved amounts, and visualize completion progress. |
| Notifications | Generate in-app updates for goal creation and applicable transaction events. |
| Email integration | Send goal creation confirmations and budget-limit alerts using Nodemailer and Gmail; includes a backend contact-message endpoint. |
| Financial reports | Export monthly budgets, transactions, and goals as CSV files. |
| Account management | Register with an avatar, log in, update profile information, change passwords, and log out. |

The interface includes reusable forms, input validation, search, loading and empty states, toast notifications, and confirmation dialogs.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, JavaScript (ES modules), JSX, React Router DOM |
| Styling | CSS, Bootstrap, Flexbox, CSS Grid |
| Data visualization | Recharts |
| User feedback | React-Toastify, SweetAlert2 |
| Backend | Node.js, Express.js, REST API |
| Database | PostgreSQL, node-postgres (`pg`), SQL, PL/pgSQL |
| Authentication | bcrypt, JSON Web Tokens (`jsonwebtoken`), Bearer authentication |
| Validation | express-validator, client-side form validation, database constraints |
| Email | Nodemailer, Gmail SMTP |
| Configuration | dotenv, CORS, environment variables |
| Communication | Fetch API, HTTP, JSON, CSV |

## Financial Analytics

BudgetMap prepares financial indicators using SQL aggregation and JavaScript data transformations.

| Indicator | Calculation |
| --- | --- |
| Total income | Sum of income transactions |
| Total expenses | Sum of expense transactions |
| Net balance | Total income − total expenses |
| Monthly category spending | Sum of expenses for a category in the selected month |
| Remaining category budget | Budget limit − category spending |
| Budget utilization | Category spending / budget limit × 100 |
| Savings goal progress | Current savings / target amount × 100 |

The dashboard's **Remaining Budget** card represents net balance in the current implementation. Budget-specific remaining amounts are calculated separately.

The backend uses `JOIN`, `LEFT JOIN`, `GROUP BY`, `SUM`, `COUNT`, conditional aggregation with `FILTER`, `COALESCE`, `NULLIF`, `ROUND`, `DATE_TRUNC`, `EXTRACT`, and `TO_CHAR` to retrieve and prepare financial data. Independent dashboard queries use `Promise.all()` for concurrent execution.

Recharts renders bar charts, while color-coded progress bars display budget utilization and savings goal completion. The main frontend uses USD formatting.

### Automated budget monitoring

```mermaid
flowchart TD
    A[Create transaction] --> B{Expense?}
    B -->|No| G[Create transaction notification]
    B -->|Yes| C{Current-month category budget exists?}
    C -->|No| H[Return transaction DTO]
    C -->|Yes| D[Calculate monthly category expenses]
    D --> E{Spending exceeds budget limit?}
    E -->|Yes| F[Send budget alert email]
    E -->|No| G
    F --> G
    G --> H
```

Goal creation also triggers a confirmation email and an in-app notification. These are rule-based, event-triggered workflows, not machine learning predictions.

### Monthly CSV reports

The reporting module retrieves three datasets for a selected month:

- Category budgets, spending, and remaining amounts.
- Income and expense transactions with category names.
- Savings goals created during that month.

The backend combines these datasets into a downloadable CSV report for further analysis in spreadsheet software or other data tools.

## Application Architecture

BudgetMap uses a layered architecture with reusable React components and hooks on the frontend and distinct routing, controller, service, repository, and domain layers on the backend.

```mermaid
flowchart TD
    A[React pages and components] --> B[Custom hooks]
    B --> C[Frontend API services]
    C -->|HTTP and JSON| D[Express routers]
    B -->|Dashboard request| D
    D --> E[Authentication and validation middleware]
    E --> F[Controllers]
    F --> G[Business services]
    G --> H[Repositories]
    H --> I[(PostgreSQL)]
    G -->|Dashboard queries| I
    H --> J[Domain entities]
    G --> K[DTO mapping]
    G --> L[Email and notification services]
    F --> M[Centralized error handler]
```

- **Frontend components and pages:** presentation, forms, charts, and user workflows.
- **Custom hooks and API services:** asynchronous requests, state management, loading states, and error feedback.
- **Routers and middleware:** endpoint registration, JWT verification, and request validation.
- **Controllers:** HTTP request handling and response generation.
- **Services:** business rules, financial analytics, DTO mapping, and cross-module orchestration.
- **Repositories:** parameterized SQL queries and database persistence.
- **Domain entities and DTOs:** structured internal records and data transfer objects.
- **Utilities:** JWT signing and verification, email delivery, formatting, validation helpers, and recursive object cloning.

The backend uses constructor-based dependency injection to connect repositories, services, and controllers. The dashboard service performs its analytical queries directly through the database connection pool.

## Project Structure

```text
midtermProject/
├── api/
│   ├── database/
│   │   ├── migrations/
│   │   │   └── add_auth.sql
│   │   └── schema.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── domain/
│   │   │   ├── dto/
│   │   │   ├── entities/
│   │   │   └── repositories/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── generateHash.js
│   └── package.json
└── frontend/
    ├── public/
    │   └── avatars/
    ├── src/
    │   ├── components/
    │   │   ├── auth/
    │   │   ├── budgets/
    │   │   ├── categories/
    │   │   ├── dashboard/
    │   │   ├── goals/
    │   │   └── transactions/
    │   ├── hooks/
    │   ├── pages/
    │   ├── services/
    │   ├── utils/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── package.json
```

The tree highlights the main application directories rather than listing every file. Additional package manifests, lockfiles, Git metadata, assets, and configuration files may be present in the repository. Consult the actual package manifests for dependency versions and scripts.

## Database Design

The PostgreSQL database is named `finance_db` and contains six principal tables.

| Table | Purpose |
| --- | --- |
| `users` | Account and profile information |
| `categories` | User-defined financial categories |
| `transactions` | Income and expense records |
| `budgets` | Spending limits and reporting periods |
| `goals` | Savings objectives and deadlines |
| `notifications` | User messages and notification metadata |

```mermaid
erDiagram
    USERS ||--o{ CATEGORIES : owns
    USERS ||--o{ TRANSACTIONS : owns
    USERS ||--o{ BUDGETS : owns
    USERS ||--o{ GOALS : owns
    USERS ||--o{ NOTIFICATIONS : receives
    CATEGORIES o|--o{ TRANSACTIONS : classifies
    CATEGORIES ||--o{ BUDGETS : groups
```

The diagram represents the intended application relationships, including category-based budgets. The original schema permits nullable foreign keys and requires reconciliation with the newer budget model. Database features include primary and foreign keys, amount and transaction-type constraints, timestamps, and automatic update-time triggers. The authentication migration includes a case-insensitive unique email index.

## API Overview

The Express server defaults to port `4000`. The frontend uses `http://localhost:4000/api`.

| Method / endpoint | Purpose |
| --- | --- |
| `GET /health` | Database connectivity check |
| `POST /api/auth/register` | Register an account |
| `POST /api/auth/login` | Authenticate and issue an access token |
| `GET /api/auth/me` | Retrieve authenticated profile |
| `PUT /api/auth/change-password` | Change password |
| `GET /api/dashboard` | Retrieve financial indicators and chart data |
| `/api/transactions` | Transaction CRUD, user listings, and search |
| `/api/categories` | Category CRUD, user listings, and search |
| `/api/budgets` | Budget CRUD, monthly listings, and search |
| `/api/goals` | Goal CRUD, user listings, and search |
| `/api/notifications` | Notification management and user listings |
| `/api/users` | Account and profile management |
| `GET /api/reports/monthly/export/csv` | Monthly CSV export |
| `POST /api/contact` | Contact message delivery |

This overview describes registered routes and their intended functionality; not every endpoint has been verified to work end to end.

## Authentication and Validation

The authentication workflow hashes registration and changed passwords using bcrypt (cost factor 12), verifies login credentials, and issues signed JWT access tokens with a configurable expiration (one hour by default). Protected routers use Bearer-token middleware to extract the authenticated user's ID. The frontend stores login state and the access token in browser local storage.

Validation is implemented through frontend forms, express-validator chains, and PostgreSQL constraints. SQL queries use parameterized values. Centralized middleware classifies validation, database connection, constraint, and internal server errors.

## Getting Started

### Prerequisites

- Node.js and npm (use versions compatible with the repository's package manifests)
- PostgreSQL
- A Gmail account and appropriate email credentials if testing email delivery

### 1. Set up the database

Create a local PostgreSQL database named `finance_db`. Review `api/database/schema.sql` and `api/database/migrations/add_auth.sql` before applying them.

The supplied SQL includes legacy index statements and older budget/account fields that differ from the current backend queries. Reconcile these differences or use a compatible existing development database before starting the application. Do not use real financial or account data in the educational version.

### 2. Configure the backend

Create a local `api/.env` file (or use the repository's environment template if available) with your own development values:

```dotenv
PORT=4000
PGHOST=localhost
PGPORT=5432
PGUSER=your_database_user
PGPASSWORD=your_database_password
PGDATABASE=finance_db
JWT_ACCESS_SECRET=your_new_random_secret
ACCESS_TOKEN_TTL=1h
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
```

Use a strong random JWT secret and keep the actual `.env` file out of version control. Never commit real credentials.

### 3. Start the backend

From the application directory containing `api/` and `frontend/`:

```bash
cd api
npm install
```

Use the startup script defined in `api/package.json` (`npm run` lists the available scripts). The reviewed backend entry point can also be started directly, provided the package is configured for ES modules:

```bash
node src/server.js
```

Check the API at `http://localhost:4000/health`.

### 4. Start the frontend

In a separate terminal, from the application directory:

```bash
cd frontend
npm install
```

Run the development script specified in `frontend/package.json` (for example, `npm run dev` if available), and open the local address printed by the development server.

## Project Status & Future Improvements

BudgetMap is an educational full-stack project demonstrating financial analytics, relational databases, REST API design, modular software architecture, and automated business workflows. It is not intended for production financial use in its current form.

Key areas for further development include:

- Protecting all account and report endpoints, enforcing per-user resource ownership, and excluding credential fields from API responses.
- Reconciling database migrations and API data contracts, and correcting repository method and route inconsistencies.
- Refining date scopes for dashboard analytics, handling empty aggregates, and separating monthly trends across years.
- Completing password recovery and notification management workflows.
- Improving email failure handling, alert deduplication, CSV escaping, and automated integration tests.

The implementation described here is based on source-code review; deployment and end-to-end execution have not been verified.

## Author

**Maya Halabi**

[GitHub](https://github.com/mayahalabi)
