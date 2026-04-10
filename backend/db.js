const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const crypto = require('crypto');

const db = new DatabaseSync(path.join(__dirname, 'tasks.sqlite'));

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    createdAt TEXT NOT NULL
  )
`);

function getAllTasks() {
  const stmt = db.prepare('SELECT * FROM tasks ORDER BY createdAt DESC');
  const rows = stmt.all();
  return rows.map(row => ({
    ...row,
    completed: row.completed === 1
  }));
}

function createTask(title) {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const stmt = db.prepare('INSERT INTO tasks (id, title, completed, createdAt) VALUES (?, ?, ?, ?)');
  stmt.run(id, title, 0, createdAt);
  return { id, title, completed: false, createdAt };
}

function updateTaskStatus(id, completed) {
  const stmt = db.prepare('UPDATE tasks SET completed = ? WHERE id = ?');
  const result = stmt.run(completed ? 1 : 0, id);
  if (result.changes === 0) return null;
  const getStmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
  const task = getStmt.get(id);
  return { ...task, completed: task.completed === 1 };
}

function updateTaskTitle(id, title) {
  const stmt = db.prepare('UPDATE tasks SET title = ? WHERE id = ?');
  const result = stmt.run(title, id);
  if (result.changes === 0) return null;
  const getStmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
  const task = getStmt.get(id);
  return { ...task, completed: task.completed === 1 };
}

function deleteTask(id) {
  const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}

module.exports = { getAllTasks, createTask, updateTaskStatus, updateTaskTitle, deleteTask };
