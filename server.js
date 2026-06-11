import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// A local array acting as our temporary network-free database
let tasks = [];

// 1. CREATE: Add a new task (POST)
app.post('/tasks', (req, res) => {
  const newTask = {
    _id: Math.random().toString(36).substr(2, 9), // Generates a random ID
    title: req.body.title,
    completed: false,
    createdAt: new Date()
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 2. READ: Get all tasks (GET)
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// 3. UPDATE: Change a task (PUT)
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  let task = tasks.find(t => t._id === id);
  if (task) {
    if (req.body.title !== undefined) task.title = req.body.title;
    if (req.body.completed !== undefined) task.completed = req.body.completed;
    res.json(task);
  } else {
    res.status(404).json({ message: "Task not found" });
  }
});

// 4. DELETE: Remove a task (DELETE)
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  tasks = tasks.filter(t => t._id !== id);
  res.json({ message: 'Task successfully deleted!' });
});

app.listen(PORT, () => {
  console.log(`Server running smoothly on http://localhost:${PORT} (Array Mode)`);
});