const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;
const db = new Database("tasks.db");

app.use(express.json());

db.prepare(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL
  )
`).run();

const taskCount = db.prepare("SELECT COUNT(*) AS count FROM tasks").get().count;

if (taskCount === 0) {
  const insertTask = db.prepare("INSERT INTO tasks (title, done) VALUES (?, ?)");

  insertTask.run("Learn Express.js", 0);
  insertTask.run("Connect API to SQLite", 0);
  insertTask.run("Test CRUD endpoints", 1);
}

function formatTask(task) {
  return {
    id: task.id,
    title: task.title,
    done: Boolean(task.done),
  };
}

function isValidId(id) {
  return Number.isInteger(id) && id > 0;
}

function isValidTitle(title) {
  return typeof title === "string" && title.trim() !== "";
}

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to my first API",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is running",
  });
});

app.get("/tasks", (req, res) => {
  const tasks = db.prepare("SELECT id, title, done FROM tasks").all();

  res.json(tasks.map(formatTask));
});

app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!isValidId(id)) {
    return res.status(400).json({
      message: "Invalid request",
    });
  }

  const task = db.prepare("SELECT id, title, done FROM tasks WHERE id = ?").get(id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  res.json(formatTask(task));
});

app.post("/tasks", (req, res) => {
  const { title, done = false } = req.body;

  if (!isValidTitle(title) || typeof done !== "boolean") {
    return res.status(400).json({
      message: "Invalid request",
    });
  }

  const result = db
    .prepare("INSERT INTO tasks (title, done) VALUES (?, ?)")
    .run(title.trim(), done ? 1 : 0);

  const task = db
    .prepare("SELECT id, title, done FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json(formatTask(task));
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body;

  if (!isValidId(id)) {
    return res.status(400).json({
      message: "Invalid request",
    });
  }

  const task = db.prepare("SELECT id, title, done FROM tasks WHERE id = ?").get(id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  const nextTitle = title === undefined ? task.title : title;
  const nextDone = done === undefined ? Boolean(task.done) : done;

  if (!isValidTitle(nextTitle) || typeof nextDone !== "boolean") {
    return res.status(400).json({
      message: "Invalid request",
    });
  }

  db.prepare("UPDATE tasks SET title = ?, done = ? WHERE id = ?").run(
    nextTitle.trim(),
    nextDone ? 1 : 0,
    id
  );

  const updatedTask = db
    .prepare("SELECT id, title, done FROM tasks WHERE id = ?")
    .get(id);

  res.json(formatTask(updatedTask));
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!isValidId(id)) {
    return res.status(400).json({
      message: "Invalid request",
    });
  }

  const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(id);

  if (result.changes === 0) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  res.json({
    message: "Task deleted successfully",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
