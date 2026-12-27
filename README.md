# Assignment 2 — Tasks API

- Full name — Nariman Serikkali
- Group — SE-2536
- Last digit of student ID — 0
- Variant — 0 (Tasks)

This project rebuilds the Assignment 1 Tasks API with Express 5. Tasks are stored in `data/tasks.json`.

## Run locally

Use Node.js LTS version 22 or newer and npm. In the project directory, run:

```bash
npm install
npm start
```

The default address is `http://localhost:3000`. Set the `PORT` environment variable to change it. For development with automatic restart, use `npm run dev`. In Windows PowerShell, you can use `npm.cmd` in place of `npm`.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Show API information and the endpoint list. |
| GET | `/api/tasks` | List tasks. Use `?status=done` to filter by status. |
| GET | `/api/tasks/:id` | Get one task by ID. |
| POST | `/api/tasks` | Create a task and return `201` with a `Location` header. |
| PUT | `/api/tasks/:id` | Replace a task's editable fields. |
| PATCH | `/api/tasks/:id` | Update only the supplied fields. |
| DELETE | `/api/tasks/:id` | Delete a task and return `204` with an empty body. |

## Architecture

Each request passes through middleware that assigns a request ID, prepares a log entry, and parses JSON. The task router matches the HTTP method and path and runs validation before the controller on write requests that accept a body. The controller reads the request, calls the model, and sends the HTTP response. The model contains the task validation rules and reads and writes `data/tasks.json` through `fs/promises`. The final middleware handles unknown paths and unexpected errors.

## What Express replaced

- Manual checks of the request method and path became `express.Router()` routes.
- Manual extraction of the ID and query string became `req.params` and `req.query`.
- Reading the request stream and parsing JSON by hand became `express.json()`.
- Writing HTTP headers and serializing response bodies by hand became `res.status()`, `res.set()`, and `res.json()`.

## Postman

Import `postman/assignment2.postman_collection.json` and start the server. The collection uses `http://localhost:3000` by default. Run **Create task** first to populate `taskId`, then run **Get task by ID**, **Replace task**, and **Patch task**. Run **Delete task** last to remove the test record. The collection also includes a status filter and five error cases.

## AI usage

AI usage: Used OpenAI Codex for concept explanations, troubleshooting hints, and initial README wording. All MVC modules, Express 5 middleware, Git commits, and Postman verification checks were written, reviewed, and tested by me.