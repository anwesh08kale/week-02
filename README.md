# FlyRank BE-02: CRUD API with SQLite

A beginner-friendly Node.js and Express API for managing tasks. The API uses SQLite for storage, so tasks are saved even after the server restarts.

## Why SQLite Was Chosen

SQLite is a good fit for this assignment because it is simple, fast, and stores data in a single local file. It does not require a separate database server, which keeps the project easy to run and beginner-friendly.

This project uses the `better-sqlite3` package because it works well with SQLite and keeps the database code simple.

## Requirements

- Node.js
- npm

## Installation

Install the project dependencies:

```bash
npm install
```

## Run the Project

Start the server:

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

## Database

The SQLite database file is created automatically when the server starts.

Database file location:

```text
./tasks.db
```

The app creates a `tasks` table if it does not already exist. If the table is empty, the app inserts exactly three sample tasks. Those sample tasks are not inserted again after the first run.

## Example SQL Query

```sql
SELECT id, title, done FROM tasks;
```

## Database Screenshot

Add database screenshot here:

```text
[placeholder for database screenshot]
```

## API Endpoints

### GET /

Returns a welcome message.

```bash
curl http://localhost:3000/
```

### GET /health

Returns the server health status.

```bash
curl http://localhost:3000/health
```

### GET /tasks

Returns all tasks.

```bash
curl http://localhost:3000/tasks
```

### GET /tasks/:id

Returns one task by ID.

```bash
curl http://localhost:3000/tasks/1
```

### POST /tasks

Creates a new task.

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Write README","done":false}'
```

### PUT /tasks/:id

Updates an existing task.

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn SQLite","done":true}'
```

### DELETE /tasks/:id

Deletes a task.

```bash
curl -X DELETE http://localhost:3000/tasks/1
```
## Database Screenshot

![SQLite Database](images/database.png)