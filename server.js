const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: 'Welcome to Task Manager', completed: false }
];
let nextId = 2;

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Task title is required.' });
  }
  const newTask = { id: nextId++, title: title.trim(), completed: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const countBefore = tasks.length;
  tasks = tasks.filter((task) => task.id !== id);
  if (tasks.length === countBefore) {
    return res.status(404).json({ error: 'Task not found.' });
  }
  res.status(204).send();
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((task) => task.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }
  const { completed, title } = req.body;
  if (typeof completed === 'boolean') task.completed = completed;
  if (typeof title === 'string') task.title = title.trim();
  res.json(task);
});

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
