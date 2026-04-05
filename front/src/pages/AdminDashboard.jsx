import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [deadline, setDeadline] = useState("");
  const [feedback, setFeedback] = useState("");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    }
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const createTask = async () => {
    await axios.post("http://localhost:5000/tasks", {
      title,
      assignedTo: selectedUser,
      deadline,
      status: "pending",
    });

    setTitle("");
    setSelectedUser("");
    setDeadline("");
    fetchTasks();
  };

  const approveTask = async (id) => {
    await axios.put(`http://localhost:5000/tasks/${id}`, {
      status: "approved",
      feedback,
    });
    setFeedback("");
    fetchTasks();
  };

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>

        {/* Assign Task */}
        <div className="mb-5 bg-white p-4 rounded shadow">
          <input
            className="border p-2 mr-2"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            className="border p-2 mr-2"
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            <option value="">Select Intern</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>

          {/* NEW 🔥 Deadline */}
          <input
            type="date"
            className="border p-2 mr-2"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />

          <button
            onClick={createTask}
            className="bg-blue-600 text-white p-2 rounded"
          >
            Add Task
          </button>
        </div>

        {/* Tasks */}
        {tasks.map((task) => (
          <div key={task._id} className="p-3 border mb-3 rounded bg-white shadow">

            <p>{task.title}</p>
            <p>Status: {task.status}</p>
            <p>Assigned: {task.assignedTo?.name}</p>

            <p className="text-red-500">
              Deadline: {task.deadline ? new Date(task.deadline).toLocaleDateString() : "No deadline"}
            </p>

            {/* Feedback input */}
            {task.status === "submitted" && (
              <>
                <input
                  placeholder="Give feedback"
                  className="border p-2 mr-2 mt-2"
                  onChange={(e) => setFeedback(e.target.value)}
                />

                <button
                  onClick={() => approveTask(task._id)}
                  className="bg-green-600 text-white px-3 py-1 mt-2 rounded"
                >
                  Approve
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;