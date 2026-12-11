# TaskFlow — Task Management System

TaskFlow is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) Task Management System built as part of the **Software Developer Intern Assessment for Frigga Cloud Labs**. It provides a clean SaaS dashboard for creating, organizing, filtering, and tracking daily tasks persisted in MongoDB Atlas.

---

## 1. Problem Statement

Individuals and small teams often struggle to track daily priorities, deadlines, and work-in-progress across scattered notes. TaskFlow solves this by offering a centralized, responsive web application where users can manage tasks end-to-end with real-time summary statistics, search, filtering, and sorting.

---

## 2. Features

- **Dashboard Summary Cards:** Real-time counts for **Total**, **Pending**, **In Progress**, and **Completed** tasks powered by MongoDB aggregation.
- **Full Task CRUD:** Create, view, edit, and delete tasks with confirmation before destructive actions.
- **Rich Task Metadata:** Title (required), description, priority (`Low`, `Medium`, `High`), status (`Pending`, `In Progress`, `Completed`), due date (with overdue indicator), and automatic `createdAt` / `updatedAt` timestamps.
- **Search, Filter & Sort:** Case-insensitive title search, status filter, priority filter, sorting by creation date or due date, and a one-click **Clear Filters** action.
- **Responsive SaaS UI:** Sidebar navigation (collapsible drawer on mobile), loading indicators, empty states, error recovery, toast notifications, and keyboard-accessible modals (`Escape` to close).

---

## 3. Technologies Used

- **Frontend:** React.js (`^19.3.1`), Vite (`^8.4.2`), Axios (`^1.22.0`), Lucide React (`^1.89.0`), CSS3
- **Backend:** Node.js (`v24.22.1`), Express.js (`^5.3.0`), CORS, dotenv
- **Database & ODM:** MongoDB Atlas, Mongoose (`^9.13.4`)
- **Testing & Quality:** Node.js built-in test runner (`node --test`), ESLint (`^10.16.0`), Postman (manual API verification)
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
git clone <your-github-repo-url>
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

## 11. Screenshots

*(Add screenshots of your running application here before final submission)*

- **Dashboard Overview:** `![Dashboard](./docs/screenshots/dashboard.png)`
- **Create / Edit Task Modal:** `![Task Modal](./docs/screenshots/task-modal.png)`
- **Mobile Responsive View:** `![Mobile View](./docs/screenshots/mobile-view.png)`

---

## 12. Testing Instructions & Results

### Automated Backend Tests
```bash
npm --prefix server test
```
**Observed Results:** `6/6` tests passing against MongoDB Atlas:
1. `connectDB` rejects missing `MONGODB_URI` cleanly.
2. `GET /api/health` returns `200`.
3. `POST /api/tasks` rejects invalid payloads (`400`).
4. Full CRUD lifecycle (`POST` → `GET` → `GET ?search&filter&sort` → `GET /stats` → `PUT` → `DELETE`).
5. Invalid ObjectIds return `400` and missing IDs return `404`.
6. Unknown routes return `404`.

### Frontend Lint & Production Build
```bash
npm --prefix client run lint   # 0 errors, 0 warnings
npm --prefix client run build  # Vite production bundle built cleanly
```

---

## 13. Code0 AI Development Experience

*(Summarize your experience using the Code0 VS Code extension during development—for example, how it helped with boilerplate, debugging, or refactoring, and how you verified its suggestions.)*

### Code0 Development Activities (Record 3–5 Real Interactions)

#### Activity 1: `Full-Stack Architecture`
- **Prompt given to Code0:** `Analyze my TaskFlow MERN project. Explain the folder structure, frontend, backend, database, and how they communicate. Do not modify any files.`
- **What Code0 suggested/generated:** `Code0 analyzed the project and identified the following architecture:
 1.Frontend: React.js and Vite (Port 5173).
 2.Backend: Node.js and Express.js (Port 5000).
  Database: MongoDB Atlas using Mongoose.

Frontend API communication through Axios.

Task state management using the useTasks.js custom hook.

Backend structure containing routes, controllers, models, middleware and tests.`
- **Independent review & verification:** `<What you checked/tested>`
- **Changes made & final outcome:** `<What you kept, edited, or fixed>`

#### Activity 2: `Express API Routes & Validation`
- **Prompt given to Code0:** `Review all Express API routes in my server folder. Explain GET, POST, PUT, and DELETE endpoints. Identify request bodies, response formats, and validation rules. Do not modify files.Verify against: server/routes/taskRoutes.js, server/middleware/validateTask.js, server/controllers/taskController.js`
- **What Code0 suggested/generated:** `<Summarize Code0's output>`
- **Independent review & verification:** `<What you checked/tested>`
- **Changes made & final outcome:** `<What you kept, edited, or fixed>`

#### Activity 3: `MongoDB Connection & Task Schema`
- **Prompt given to Code0:** `<Paste your actual prompt>`
- **What Code0 suggested/generated:** `<Summarize Code0's output>`
- **Independent review & verification:** `<What you checked/tested>`
- **Changes made & final outcome:** `<What you kept, edited, or fixed>`

---

## 14. Known Limitations

- Single-workspace task list without user authentication/accounts (designed per assessment scope).
- No pagination yet; all matching tasks are returned in a single list.

---

## 15. Future Improvements

- Add JWT-based user authentication and per-user task isolation.
- Add pagination, drag-and-drop Kanban board view, and due-date reminders.
- Add frontend unit/integration tests with Vitest + React Testing Library.
