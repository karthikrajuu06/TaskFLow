# TaskFlow — Task Management System

TaskFlow is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) Task Management System built for the **Software Developer Intern Assessment at Frigga Cloud Labs**. It provides a responsive SaaS dashboard for creating, organizing, filtering, and tracking daily tasks persisted in MongoDB Atlas.

---

## 1. Problem Statement

Individuals and small teams often struggle to track daily priorities, deadlines, and work-in-progress across scattered notes. TaskFlow solves this by offering a centralized, responsive web application where users can manage tasks end-to-end with real-time summary statistics, search, filtering, and sorting.

---

## 2. Features

- **Dashboard Summary Cards & Completion Meter:** Real-time counts (and percentage share) for **Total**, **Pending**, **In Progress**, and **Completed** tasks powered by MongoDB aggregation, plus a live completion-rate progress bar.
- **Full Task CRUD & 1-Click Status Cycling:** Create, view, edit, and delete tasks with confirmation before destructive actions, plus 1-click status cycling (`Pending` → `In Progress` → `Completed`).
- **Rich Task Metadata:** Title (required), description, priority (`Low`, `Medium`, `High`), status (`Pending`, `In Progress`, `Completed`), due date (with overdue indicator), and automatic `createdAt` / `updatedAt` timestamps.
- **Search, Filter, Sort & Dual Views:** Case-insensitive title search, status filter, priority filter, sorting by creation date or due date, one-click **Clear Filters**, and a **Card / Table** layout switcher.
- **Responsive Bento-Studio UI:** Floating sidebar rail (collapsible drawer on mobile), loading indicators, empty states, error recovery, toast notifications, and keyboard-accessible modals (`Escape` to close).

---

## 3. Technologies Used

- **Frontend:** React.js (`^19.3.1`), Vite (`^8.4.2`), Axios (`^1.22.0`), Lucide React (`^1.89.0`), CSS3
- **Backend:** Node.js (`v24.22.1`), Express.js (`^5.3.0`), CORS, dotenv
- **Database & ODM:** MongoDB Atlas, Mongoose (`^9.13.4`)
- **Testing & Quality:** Node.js built-in test runner (`node --test`), ESLint (`^10.16.0`), Postman
- **Version Control:** Git & GitHub

---

## 4. Application Architecture

- **Backend (MVC + Middleware):**
  - `server.js` loads environment variables, connects to MongoDB Atlas via `config/db.js`, and starts the Express server.
  - `app.js` configures CORS (`CLIENT_ORIGIN`), JSON body parsing, `/api/health`, `/api/tasks`, and centralized error handling (`errorHandler.js`).
  - `routes/taskRoutes.js` maps REST endpoints and applies `validateObjectId` and `validateTaskPayload` middleware before reaching `controllers/taskController.js`.
  - `models/Task.js` defines the Mongoose schema, enums, validation rules, and indexes.
- **Frontend (Component + Service Layer):**
  - `services/taskService.js` encapsulates all Axios HTTP calls and normalizes API error messages.
  - `hooks/useTasks.js` manages task list state, summary stats, active filters, loading/error states, and automatic re-syncing after CRUD operations.
  - `pages/Dashboard.jsx` and `components/*` render the responsive UI.

---

## 5. Folder Structure

```text
TaskFlow/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ConfirmModal.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── StatsCards.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskModal.jsx
│   │   │   └── Toast.jsx
│   │   ├── hooks/
│   │   │   └── useTasks.js
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── errorHandler.js
│   │   └── validateTask.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── tests/
│   │   └── taskApi.test.js
│   ├── utils/
│   │   └── AppError.js
│   ├── .env.example
│   ├── app.js
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

---

## 6. MongoDB Atlas Configuration

1. Create a free **M0** cluster in [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Under **Security → Database Access**, create a database user with **Read and write to any database** privileges.
3. Under **Security → Network Access**, add your IP address (or `0.0.0.0/0` for development).
4. Under **Deployment → Clusters → Connect → Drivers (Node.js)**, copy the `mongodb+srv://` connection string.
5. Note: If your password contains `@`, `#`, or `:`, URL-encode it (e.g., `@` → `%40`).

---

## 7. Installation Instructions

```bash
# 1. Clone the repository
git clone https://github.com/karthikrajuu06/TaskFLow.git
cd TaskFlow

# 2. Install backend dependencies
npm --prefix server install

# 3. Install frontend dependencies
npm --prefix client install
```

---

## 8. Environment Variables

### Backend (`server/.env`)
Copy `server/.env.example` to `server/.env` and fill in your values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/taskflow?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

### Frontend (`client/.env` — optional)
Copy `client/.env.example` to `client/.env` if your backend runs on a non-default URL:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 9. Running the Application

Open two terminals in the `TaskFlow` root directory:

```bash
# Terminal 1 — Start Backend (http://localhost:5000)
npm --prefix server run dev

# Terminal 2 — Start Frontend (http://localhost:5173)
npm --prefix client run dev
```

---

## 10. API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Health check |
| `GET` | `/tasks` | List tasks (`search`, `status`, `priority`, `sortBy`, `order`) |
| `GET` | `/tasks/stats` | Get task counts (`total`, `pending`, `inProgress`, `completed`) |
| `GET` | `/tasks/:id` | Get a single task by ID |
| `POST` | `/tasks` | Create a new task |
| `PUT` | `/tasks/:id` | Update an existing task |
| `DELETE` | `/tasks/:id` | Delete a task |

### Sample Request — `POST /api/tasks`
```json
{
  "title": "Prepare Frigga Cloud Labs Demo",
  "description": "Verify CRUD flows and push final README",
  "priority": "High",
  "status": "In Progress",
  "dueDate": "2026-12-12"
}
```

### Sample Response — `201 Created`
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "6759a1b2c3d4e5f600000001",
    "title": "Prepare Frigga Cloud Labs Demo",
    "description": "Verify CRUD flows and push final README",
    "priority": "High",
    "status": "In Progress",
    "dueDate": "2026-12-12T00:00:00.000Z",
    "createdAt": "2026-12-11T06:10:00.000Z",
    "updatedAt": "2026-12-11T06:10:00.000Z"
  }
}
```

### Sample Error Response — `400 Bad Request` / `404 Not Found`
```json
{
  "success": false,
  "message": "Invalid task ID format"
}
```

---

## 11. Application Screenshots

### 1. TaskFlow Studio Dashboard
![TaskFlow Studio Dashboard](./Screenshots/dashboard.png)

### 2. Filtered / Empty State View
![Filtered Empty State](./Screenshots/filtered-empty-state.png)

### 3. Edit Task Modal
![Edit Task Modal](./Screenshots/edit-task-modal.png)

### 4. Delete Task Confirmation
![Delete Task Confirmation](./Screenshots/delete-task-modal.jpg)

---

## 12. Testing Instructions & Results

### Automated Backend Tests
```bash
npm --prefix server test
```
**Observed Results:** `7/7` tests passing against MongoDB Atlas:
1. `connectDB` rejects missing `MONGODB_URI` cleanly.
2. `GET /api/health` returns `200`.
3. `POST /api/tasks` rejects invalid payloads (`400`).
4. Full CRUD lifecycle (`POST` → `GET` → `GET ?search&filter&sort` → `GET /stats` → `PUT` → `DELETE`).
5. Invalid ObjectIds return `400` and missing IDs return `404`.
6. Sorting by `createdAt` ascending (`Oldest Created`) and descending (`Newest Created`) returns tasks in expected chronological order.
7. Unknown routes return `404`.

### Frontend Lint & Production Build
```bash
npm --prefix client run lint   # 0 errors, 0 warnings
npm --prefix client run build  # Vite production bundle built cleanly
```

---

## 13. Code0 AI Development Experience

The **Code0 (CodeZero)** VS Code extension was used to perform structured, read-only architecture, API, database, frontend, and quality reviews across the TaskFlow codebase. Each analysis was independently verified against the live Express server, React frontend, MongoDB Atlas connection, and automated test suite (`npm --prefix server test`).

### Code0 Development Activities

#### Activity 1: Full-Stack Architecture Review
- **Prompt given to Code0:**
  > Analyze my TaskFlow MERN project. Explain the folder structure, frontend, backend, database, and how they communicate. Do not modify any files.
- **What Code0 suggested/generated:**
  Code0 mapped out the full-stack architecture:
  1. **Frontend:** React.js + Vite running on port `5173`, communicating via Axios (`taskService.js`) and managing state with the `useTasks.js` custom hook.
  2. **Backend:** Node.js + Express.js running on port `5000`, structured into routes, controllers, models, middleware, and tests.
  3. **Database:** MongoDB Atlas connected through Mongoose.
- **Independent review & verification:**
  - Verified the backend started on port `5000` and connected to MongoDB Atlas.
  - Verified the frontend started on port `5173`.
  - Executed `npm --prefix server test` and confirmed all `6/6` backend tests passed with `0` failures.
- **Changes made & final outcome:**
  No source files were modified (read-only analysis). Confirmed the complete request–response flow between React, Express, and MongoDB Atlas.

---

#### Activity 2: Express API Routes & Validation Review
- **Prompt given to Code0:**
  > Review all Express API routes in my server folder. Explain GET, POST, PUT, and DELETE endpoints. Identify request bodies, response formats, and validation rules. Do not modify files. Verify against: `server/routes/taskRoutes.js`, `server/middleware/validateTask.js`, `server/controllers/taskController.js`.
- **What Code0 suggested/generated:**
  Code0 documented the REST endpoints and validation behavior:

  | HTTP Method | Endpoint | Functionality |
  | :--- | :--- | :--- |
  | `GET` | `/api/tasks` | Lists tasks with search, filter, and sort |
  | `GET` | `/api/tasks/stats` | Retrieves task summary statistics |
  | `GET` | `/api/tasks/:id` | Retrieves a task by ID |
  | `POST` | `/api/tasks` | Creates a new task |
  | `PUT` | `/api/tasks/:id` | Updates an existing task |
  | `DELETE` | `/api/tasks/:id` | Deletes a task |

  **Validation rules identified:**
  - `title` is required, non-empty, and capped at 120 characters; `description` is capped at 1,000 characters.
  - `priority` accepts `Low`, `Medium`, or `High`; `status` accepts `Pending`, `In Progress`, or `Completed`.
  - `dueDate` must be `null`, empty, or a valid date.
  - Invalid MongoDB ObjectIds return `400`; missing task IDs return `404`; unknown fields are stripped; empty `PUT` payloads are rejected.
- **Independent review & verification:**
  Reviewed the generated endpoint summary against `taskRoutes.js`, `validateTask.js`, and `taskController.js`, and confirmed all validation and error scenarios are covered by `npm --prefix server test` (`6/6` passing).
- **Changes made & final outcome:**
  No source files were modified. Verified how Express routing order (`/stats` before `/:id`), validation middleware, and controllers handle API requests.

---

#### Activity 3: MongoDB Connection & Task Schema Analysis
- **Prompt given to Code0:**
  > Analyze my TaskFlow MongoDB integration. Inspect `server/config/db.js`, `server/models/Task.js`, `server/server.js`, and `server/.env.example`. Explain MongoDB Atlas connection, Mongoose schema and model, task document storage and retrieval, environment variable security, and database connection failure handling. Identify potential issues and suggest improvements. Do not modify any files.
- **What Code0 suggested/generated:**
  Code0 analyzed the database layer:
  - **Atlas Connection:** `server.js` loads `.env`, calls `connectDB()`, and starts listening only after MongoDB Atlas (`taskflow` database) connects, using a 5-second `serverSelectionTimeoutMS`.
  - **Mongoose Schema:** `title` (required, max 120), `description` (max 1,000), `priority` (`Low`/`Medium`/`High`), `status` (`Pending`/`In Progress`/`Completed`), `dueDate` (default `null`), and `timestamps: true` (`createdAt`, `updatedAt`).
  - **Operations:** `Task.create()`, `Task.find()`, `Task.findById()`, `Task.aggregate()`, `findByIdAndUpdate()`, and `findByIdAndDelete()`.
  - **Security & Failure Handling:** Credentials live in `server/.env` (excluded via `.gitignore`), `.env.example` holds placeholders only, and logs print only the cluster hostname—never the URI.
- **Independent review & verification:**
  Confirmed MongoDB Atlas connected in the backend terminal, Express started on port `5000`, and all `6/6` automated tests passed.
- **Changes made & final outcome:**
  No source files were modified. Documented schema constraints, credential safety, and future enhancements (pagination, graceful shutdown).

---

#### Activity 4: React Frontend Integration Analysis
- **Prompt given to Code0:**
  > Analyze my TaskFlow React frontend integration. Inspect `client/src/App.jsx`, `client/src/pages/Dashboard.jsx`, `client/src/hooks/useTasks.js`, `client/src/services/taskService.js`, and `client/src/components/`. Explain component architecture, state management, Axios communication, CRUD operations, filtering, sorting, loading and error handling. Identify potential bugs and improvements. Do not modify any files.
- **What Code0 suggested/generated:**
  Code0 mapped the frontend layers:
  - **Component Architecture:** `main.jsx` → `App.jsx` (global toast notifications) → `Dashboard.jsx` → `Sidebar`, `StatsCards`, `FilterBar`, `TaskList`, `TaskCard`, `TaskModal`, and `ConfirmModal`.
  - **State Management:** `useTasks` manages tasks, dashboard stats, search/filter/sort state, loading, and errors, re-fetching when filters change.
  - **Axios Communication (`VITE_API_URL`):**

    | Operation | HTTP Method |
    | :--- | :--- |
    | Load tasks | `GET` |
    | Load statistics | `GET` |
    | Create task | `POST` |
    | Update task | `PUT` |
    | Delete task | `DELETE` |

  - **UX & Error Handling:** Loading spinners, retry buttons, toast notifications, and `ConfirmModal` before deletes.
- **Independent review & verification:**
  Verified Vite ran cleanly on `http://localhost:5173/`, Express ran on port `5000` with Atlas connected, and reviewed the component data flow against `useTasks.js` and `taskService.js`.
- **Changes made & final outcome:**
  No source files were modified. Identified future UX improvements such as search debouncing, stale-request cancellation, and frontend unit tests.

---

#### Activity 5: Testing, Error Handling & Quality Review
- **Prompt given to Code0:**
  > Analyze my TaskFlow project's testing strategy and error handling. Inspect `server/tests/`, `server/middleware/`, `server/app.js`, `server/controllers/`, `client/src/hooks/useTasks.js`, and `client/src/services/taskService.js`. Explain backend automated testing, API validation, frontend error handling, edge cases, security and performance improvements. Run the existing backend tests if possible. Do not modify any files.
- **What Code0 suggested/generated:**
  Code0 reviewed the testing and error-handling setup:
  - **Backend Automated Testing:** Uses Node.js's built-in `node --test` runner with ephemeral HTTP server ports to test live MongoDB CRUD, invalid payloads, invalid ObjectIds, missing IDs, and unknown routes.
  - **Centralized Error Handling:** Maps validation/ObjectId issues to `400`, missing records/routes to `404`, database connectivity failures to `503`, and unexpected errors to `500`.
  - **Frontend Error Handling:** Axios normalizes API errors; `useTasks` and `Dashboard` surface loading indicators, retry actions, and toast feedback.
- **Independent review & verification:**
  Executed `npm --prefix server test` and confirmed `6/6` tests passed with `0` failures against MongoDB Atlas.
- **Changes made & final outcome:**
  No source files were modified. Captured future hardening ideas including frontend tests, rate limiting, security headers, and pagination.

---

## 14. Known Limitations

- Single-workspace task list without user authentication/accounts (designed per assessment scope).
- No pagination yet; all matching tasks are returned in a single list.

---

## 15. Future Improvements

- Add JWT-based user authentication and per-user task isolation.
- Add pagination, drag-and-drop Kanban board view, and due-date reminders.
- Add frontend unit/integration tests with Vitest + React Testing Library.
