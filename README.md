# Task Manager

A full stack task manager application built with React, Express, and SQLite.

## Tech Stack

- **Frontend:** React (Vite), Axios, Lucide React icons
- **Backend:** Node.js, Express
- **Database:** SQLite (using Node's built-in `node:sqlite`)

## Features

- Add, edit, delete, and mark tasks as complete
- Filter tasks by status (all / active / completed)
- Data is persisted in a local SQLite database
- Clean dark themed UI

## How to Run

### Backend

```
cd backend
npm install
node server.js
```

Server starts on http://localhost:3000

### Frontend

Open a second terminal:

```
cd frontend
npm install
npm run dev
```

App opens on http://localhost:5173

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /tasks | Get all tasks |
| POST | /tasks | Create a task |
| PATCH | /tasks/:id | Update task title or status |
| DELETE | /tasks/:id | Delete a task |

## Assumptions

- Used Node v22+ for native SQLite support (no extra DB driver needed)
- Frontend and backend run on different ports so CORS is enabled
- Tasks persist across server restarts since SQLite writes to disk
- Used optimistic UI updates for a snappier feel
