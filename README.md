# Task Manager

A minimal full-stack task manager built with React (Vite) and Node.js + Express.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Data store: In-memory array (resets on server restart)

## Project Structure

- `backend/` Express API
- `frontend/` React app

## API Endpoints

Base URL: `http://localhost:5000`

- `GET /tasks` returns all tasks
- `POST /tasks` creates a task from `{ "title": "..." }`
- `PATCH /tasks/:id` updates completion from `{ "completed": true/false }`
- `PATCH /tasks/:id/title` updates title from `{ "title": "..." }`
- `DELETE /tasks/:id` deletes a task

Error responses are always JSON in the form:

```json
{ "error": "Message" }
```

## Setup

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd ../frontend
npm install
```

### 3. Install test dependencies for backend

```bash
cd ../backend
npm install
```

## Run Backend

```bash
cd backend
npm run dev
```

Backend runs on port `5000`.

## Run Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on port `5173`.

## Run Tests

```bash
cd backend
npm test
```

## Run With Docker

From the project root:

```bash
docker compose up --build
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## Assumptions

- No database is required.
- Task IDs are generated using a timestamp + random suffix.
- Backend CORS is enabled for local frontend access.
- Empty/whitespace-only titles are rejected.
- `PATCH /tasks/:id` only updates the `completed` field.
- `PATCH /tasks/:id/title` handles title edits.
- Tasks persist in a local JSON file between restarts.

## Extra Features

- Filters: All, Active, Completed
- Edit title: inline edit with Save and Cancel
- Persistence: tasks are saved to `backend/src/data/tasks.json`
- Tests: backend API tests using Jest + Supertest
- Docker: containerized frontend and backend with docker compose