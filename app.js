//Basic set up
const express = require("express");
const methodOverride = require("method-override");
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method")); // allows PUT & DELETE from forms
app.set("view engine", "ejs");

// In-memory data
let tasks = [];
let currentId = 1;

// Home page - list all tasks
app.get("/tasks", (req, res) => {
  res.render("index", { tasks });
});

// Show form to create new task
app.get("/tasks/new", (req, res) => {
  res.render("new");
});

// Add a new task
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).send("Title and description are required!");
  }

  const newTask = { id: currentId++, title, description };
  tasks.push(newTask);
  res.redirect("/tasks");
});

// Show form to edit a task
app.get("/tasks/:id/edit", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).send("Task not found");
  res.render("edit", { task });
});

// Update a task
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, description } = req.body;

  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).send("Task not found");

  task.title = title;
  task.description = description;
  res.redirect("/tasks");
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter((t) => t.id !== id);
  res.redirect("/tasks");
});

app.use((req,res) => {
  res.send("Page not found")
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
