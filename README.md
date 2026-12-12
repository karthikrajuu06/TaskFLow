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
 3.Frontend API communication through Axios.
 4.Task state management using the useTasks.js custom hook.
 5.Backend structure containing routes, controllers, models, middleware and tests.`
- **Independent review & verification:** `Verified the backend started successfully on port 5000.Confirmed successful MongoDB Atlas connection.Verified the frontend started successfully on port 5173.Executed npm --prefix server test.Confirmed all 6 backend tests passed with 0 failures.`
- **Changes made & final outcome:** `No source-code changes were made because this was an analysis-only task.Reviewed the architecture and understood the communication between frontend, backend and database.Successfully understood the complete request-response flow.Backend functionality verified through automated tests`

#### Activity 2: `Express API Routes & Validation`
- **Prompt given to Code0:** `Review all Express API routes in my server folder. Explain GET, POST, PUT, and DELETE endpoints. Identify request bodies, response formats, and validation rules. Do not modify files.Verify against: server/routes/taskRoutes.js, server/middleware/validateTask.js, server/controllers/taskController.js`
- **What Code0 suggested/generated:** `Code0 analyzed the Express REST API and documented the following endpoints:

HTTP Method    Endpoint            Functionality
GET           /api/tasks/      stats-Retrieves task statistics
GET           /api/tasks/:id   Retrieves a task by ID
POST          /api/tasks       Creates a new task
PUT          /api/tasks/:id     Updates an existing task
DELETE       /api/tasks/:id    Deletes a task

Validation rules identified:
Title is required, non-empty and limited to 120 characters
Description supports a maximum of 1,000 characters.Priority accepts Low, Medium or High.Status accepts Pending, In Progress or Completed.Due date must be null, empty or a valid JavaScript date.Invalid MongoDB ObjectIds return HTTP 400.Missing task IDs return HTTP 404.Unknown fields are removed from request payloads.Empty update requests are rejected. Code0 also explained standard JSON success and error responses, HTTP status codes, filtering, sorting and task statistics.`
- **Independent review & verification:** `
1.Reviewed the API endpoint documentation generated by Code0.
2.Previously executed npm --prefix server test.
3.Confirmed all 6 backend automated tests passed.
4.The test suite covered health checks, invalid payloads, CRUD operations, filtering, sorting, statistics, invalid ObjectIds, missing IDs and unknown routes.
`
- **Changes made & final outcome:** `<
1.No source-code modifications were made because this was an analysis-only task.
2.Reviewed the API methods, request structures and validation requirements.
3.Understood how Express routes, middleware and controllers handle API requests.
4.Documented the API functionality and error-handling behavior. 

Final Result: Successfully completed the Express API routes and validation analysis using Code0.>`

#### Activity 3: `MongoDB Connection & Task Schema`
- **Prompt given to Code0:** `Analyze my TaskFlow MongoDB integration. Inspect server/config/db.js, server/models/Task.js, server/server.js, and server/.env.example. Explain MongoDB Atlas connection, Mongoose schema and model, task document storage and retrieval, environment variable security, and database connection failure handling. Identify potential issues and suggest improvements. Do not modify any files.`
- **What Code0 suggested/generated:** `<

Code0 analyzed the MongoDB integration and identified the following:

1. MongoDB Atlas Connection

server.js loads environment variables.

connectDB() establishes the MongoDB connection.

Mongoose connects Express to MongoDB Atlas.

Express starts listening only after successful database connection.

The database name is taskflow.

2. Mongoose Schema

title: Required string, maximum 120 characters.

description: Optional string, maximum 1,000 characters.

priority: Low, Medium or High.

status: Pending, In Progress or Completed.

dueDate: Date field with a null default.

createdAt and updatedAt: Automatically maintained timestamps.

3. Database Operations

Code0 identified these Mongoose methods:

Task.create() – Creates tasks.

Task.find() – Retrieves multiple tasks.

Task.findById() – Retrieves an individual task.

Task.aggregate() – Calculates task statistics.

findByIdAndUpdate() – Updates tasks.

findByIdAndDelete() – Deletes tasks.

4. Environment Variable Security

MongoDB credentials are stored in server/.env.

.env.example contains placeholder values.

.gitignore excludes the actual .env file.

The application logs the database hostname rather than the complete connection URI.

5. Connection Failure Handling

Missing MongoDB URI causes a connection error.

Startup fails if MongoDB cannot connect.

The server uses a five-second server-selection timeout.

Runtime database errors can return HTTP 503 responses.
>`
- **Independent review & verification:** `<
1.Confirmed MongoDB Atlas connected successfully in the backend terminal.
2.Verified the application started on port 5000 after database connection.
3.Previously executed npm --prefix server test.
4.Confirmed all 6 backend tests passed with 0 failures.
5.Reviewed the database schema and connection architecture described by Code0.>`
- **Changes made & final outcome:** `<
1.No source-code modifications were made because this was an analysis-only task.
2.Understood the Mongoose schema and database CRUD operations.
3.Understood how environment variables protect database credentials.
4.Identified potential improvements involving pagination, graceful shutdown, database indexes and network security.

Final Result: Successfully analyzed MongoDB Atlas integration and Mongoose database operations using Code0.>`

#### Activity 4: `React Frontend Integration `
- **Prompt given to Code0:** `Analyze my TaskFlow React frontend integration. Inspect client/src/App.jsx, client/src/pages/Dashboard.jsx, client/src/hooks/useTasks.js, client/src/services/taskService.js, and client/src/components/. Explain component architecture, state management, Axios communication, CRUD operations, filtering, sorting, loading and error handling. Identify potential bugs and improvements. Do not modify any files.`
What Code0 suggested/generated:

Code0 analyzed the React frontend and identified the following:

1. Component Architecture

main.jsx – React application entry point.

App.jsx – Root component and global toast notifications.

Dashboard.jsx – Main dashboard and UI state management.

useTasks.js – Custom hook for task state and API operations.

taskService.js – Axios API communication.

Components include Sidebar, StatsCards, FilterBar, TaskList, TaskCard, TaskModal and ConfirmModal.

2. State Management
The useTasks hook manages:

Task list

Dashboard statistics

Search and filter values

Sorting preferences

Loading state

Error state

React's useEffect fetches tasks and statistics when filters change.

3. Axios API Communication

The frontend communicates with the Express backend using Axios.

Operation

HTTP Method

Load tasks

GET

Load statistics

GET

Create task

POST

Update task

PUT

Delete task

DELETE

The API base URL is configurable through VITE_API_URL, with a default of http://localhost:5000/api.

4. CRUD Operations

Create: Opens TaskModal and submits a new task.

Read: Fetches and displays tasks.

Update: Opens TaskModal with existing task details.

Delete: Uses ConfirmModal before deleting a task.

5. Filtering and Sorting

Search tasks by title.

Filter by status and priority.

Sort by creation date or due date.

Support ascending and descending order.

Clear active filters.

Display global dashboard statistics.

6. Loading and Error Handling

Loading indicators during API requests.

Error messages when API requests fail.

Retry functionality.

Success and error toast notifications.

Form submission and deletion loading states.

Independent review & verification:

Previously started the React frontend successfully using npm run dev.

Verified Vite was running on http://localhost:5173/.

Previously verified the Express backend on port 5000.

Confirmed MongoDB Atlas connectivity.

Previously executed backend tests and confirmed all 6 passed.

Reviewed the frontend architecture and API communication flow described by Code0.

Changes made & final outcome:

No source-code modifications were made because this was an analysis-only task.

Understood React component communication and state management.

Understood how Axios connects the frontend to the backend.

Identified possible improvements involving API request debouncing, stale response handling, date conversion, and frontend testing.

Final Result: Successfully completed React frontend integration analysis using Code0.
---

#### Activity 5: `Testing, Error Handling & Quality Review `
- **Prompt given to Code0:** `Analyze my TaskFlow project's testing strategy and error handling. Inspect server/tests/, server/middleware/, server/app.js, server/controllers/, client/src/hooks/useTasks.js, and client/src/services/taskService.js. Explain backend automated testing, API validation, frontend error handling, edge cases, security and performance improvements. Run the existing backend tests if possible. Do not modify any files.`

What Code0 suggested/generated:

Code0 analyzed the backend testing strategy, validation middleware, centralized error handling and frontend error management.

1. Backend Automated Testing

Uses Node.js built-in test runner.

Tests Express APIs using HTTP requests.

Tests MongoDB integration and CRUD operations.

Covers invalid payloads, ObjectIds and unknown routes.

Uses an ephemeral local server port.

2. Backend Validation

Validates task title and description.

Validates priority and status values.

Validates due dates.

Checks MongoDB ObjectId formats.

Rejects empty update requests.

3. Backend Error Handling

HTTP 400 – Validation errors.

HTTP 404 – Missing resources and unknown routes.

HTTP 503 – Database connectivity errors.

HTTP 500 – Unexpected server errors.

4. Frontend Error Handling

Axios converts API failures into JavaScript errors.

Loading indicators display during requests.

Error messages appear when requests fail.

Retry functionality allows users to fetch data again.

Toast notifications display operation results.

5. Potential Improvements

Add frontend unit and integration tests.

Implement search debouncing.

Cancel stale API requests.

Add pagination.

Improve database test isolation.

Add authentication and authorization.

Configure security headers and API rate limiting.

Improve database connection monitoring.

Independent review & verification:

Executed npm --prefix server test.

Confirmed all 6 backend tests passed.

Verified 0 test failures.

Confirmed MongoDB Atlas connectivity.

Verified backend startup on port 5000.

Verified frontend startup on port 5173.

Reviewed Code0's testing and error-handling findings.

Changes made & final outcome:

No source-code modifications were made because this was an analysis-only task.

Understood backend integration testing and API validation.

Reviewed centralized backend error handling.

Understood frontend loading, error and retry mechanisms.

Identified security, performance and testing improvements.

Final Result: Successfully completed testing and error-handling analysis using Code0. All 6 existing backend automated tests passed.

## 14. Known Limitations

- Single-workspace task list without user authentication/accounts (designed per assessment scope).
- No pagination yet; all matching tasks are returned in a single list.

---

## Application Screenshots

### 1. TaskFlow Dashboard
![alt text](image.png))

### 2. Create Task
![![alt text](image.png)

### 3. Edit Task
![alt text](image.png)

### 4. Delete Task
![alt text](image.png))


## 15. Future Improvements

- Add JWT-based user authentication and per-user task isolation.
- Add pagination, drag-and-drop Kanban board view, and due-date reminders.
- Add frontend unit/integration tests with Vitest + React Testing Library.

 


