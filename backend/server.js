const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./models/Task"); // ✅ correct place
const User = require("./models/user");

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// connect MongoDB
mongoose.connect("mongodb+srv://engmaryamshah_db_user:mistic123@cluster0.g9qtmk3.mongodb.net/internDB?retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected")) 
.catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
    res.send("Maryum");
});
// server.js (or index.js)

app.get("/tasks/:userId", async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.params.userId });
  res.json(tasks);
});
app.get("/users", async (req, res) => {
  const users = await User.find({ role: "intern" });
  res.json(users);
});
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find().populate("assignedTo", "name");
  res.json(tasks);
});
app.post("/tasks", async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});
app.put("/tasks/:id", async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(task);
});

// start server
const authRoutes = require("./routes/auth");

// use routes
app.use("/", authRoutes);
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
