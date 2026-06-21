# Exam Management

Exam Management is a full-stack school administration project. It combines a Vue/Vite dashboard frontend with a Node.js/Express backend and MySQL database.

## Repository layout

| Directory | Purpose |
| --- | --- |
| `01 - OneUI Vue Edition Source/` | Vue 3 dashboard frontend |
| `backendapplication/` | Express API and MySQL connection |
| `appdetest.sql` | Local database export; keep out of public repositories unless it contains sanitized demo data only |

## Run locally

Start the backend:

```bash
cd backendapplication
npm install
copy middleware\mysqlConfig.example.js middleware\mysqlConfig.js
npm run watch
```

Then start the frontend in another terminal:

```bash
cd "01 - OneUI Vue Edition Source"
npm install
npm run dev
```

## Database configuration

The backend's `middleware/mysqlConfig.js` is local-only. Copy `mysqlConfig.example.js`, then set your MySQL host, user, password, database name, and port using environment variables. Never publish a real database password or production database export.

## Commands

| Area | Command | Description |
| --- | --- | --- |
| Backend | `npm run watch` | Start the API with Nodemon |
| Frontend | `npm run dev` | Start the Vite development server |
| Frontend | `npm run build` | Create a production build |
