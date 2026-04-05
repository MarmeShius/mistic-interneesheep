const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  status: String,
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  deadline: Date,      // ✅ NEW
  feedback: String     // ✅ NEW
});

module.exports = mongoose.model("Task", taskSchema);