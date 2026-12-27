<div align="center">

# 🚀 TaskFlow

**Plan your projects and move tasks with drag and drop**

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)

### [🌐 Open Live Demo](https://taskflow-app-848d.onrender.com)

*The first load may take about a minute, as the free server sleeps.*

</div>

---
## 📸 Screenshots

### Board
![Board](screenshots/board_taskflow.png)

### Projects
![Projects](screenshots/projects_taskflow.png)

### Login
![Login](screenshots/login_taskflow.png)

---
## ✨ Features

| Feature | Details |
|---|---|
| 🔐 Authentication | Sign up and login with JWT, hashed passwords |
| 📁 Projects | Create and view your own projects |
| ✅ Tasks | Add, edit and delete tasks |
| 🖱️ Drag and Drop | Move tasks between To Do, In Progress and Done |
| 🎬 Animation | Smooth transitions using Motion |
| 🛡️ Access Control | Only the project owner can access its tasks |

## 🏗️ Architecture

```mermaid
flowchart LR
  A[React App] -->|REST API + JWT| B[Express Server]
  B --> C[(PostgreSQL)]
```

## 🗄️ Database Design

```mermaid
erDiagram
  USERS ||--o{ PROJECTS : owns
  PROJECTS ||--o{ TASKS : contains
```

## 📡 API Endpoints

<details>
<summary>Click to view</summary>

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/me` | Current user ID |
| GET, POST | `/api/projects` | List or create projects |
| GET, POST | `/api/projects/:projectId/tasks` | List or create tasks |
| PATCH, DELETE | `/api/projects/:projectId/tasks/:taskId` | Update or delete a task |

</details>

## 💻 Run Locally

<details>
<summary>Click to view steps (PowerShell)</summary>

1. Clone the repo
   ```powershell
   git clone https://github.com/YOUR-USERNAME/taskflow.git
   cd taskflow
   ```
2. Start the database
   ```powershell
   docker compose up -d
   Get-Content server/schema.sql | docker compose exec -T db psql -U taskflow -d taskflow
   ```
3. Create `server/.env`
   ```
   PORT=5000
   DATABASE_URL=postgres://taskflow:taskflow123@localhost:5434/taskflow
   JWT_SECRET=your-secret
   ```
4. Start the backend
   ```powershell
   cd server
   npm install
   npm start
   ```
5. In a new terminal, start the frontend
   ```powershell
   cd client
   npm install
   npm run dev
   ```

</details>

## 🛣️ Roadmap

- [ ] Live updates
- [ ] Add teammates
- [ ] Dark and light mode
- [ ] Progress charts