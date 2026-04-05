import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function InternDashboard() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(
      `http://localhost:5000/tasks/${user._id}`
    );
    setTasks(res.data);
  };

  useEffect(() => {
    if (user) fetchTasks();
  }, []);

  const submitTask = async (id) => {
    await axios.put(`http://localhost:5000/tasks/${id}`, {
      status: "submitted",
    });
    fetchTasks();
  };

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "approved").length;
  const pending = tasks.filter(t => t.status === "pending").length;

  return (
    <div>
      <Navbar />

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-1">
          Hello, {user?.name} 👋
        </h2>

        <div className="mb-5 bg-white p-3 rounded shadow">
          <p>Total Tasks: {total}</p>
          <p>Completed: {completed}</p>
          <p>Pending: {pending}</p>
        </div>

        <h3 className="text-xl font-semibold mb-3">Your Tasks</h3>

        {tasks.map((tasks) => (
          <div key={tasks._id} className="p-3 border mb-3 rounded bg-white shadow">

            <p className="font-semibold">{tasks.title}</p>

            <p>Status: {tasks.status}</p>

            {/* NEW 🔥 Deadline */}
            <p className="text-sm text-red-500">
              Deadline: {tasks.deadline ? new Date(task.deadline).toLocaleDateString() : "No deadline"}
            </p>

            {/* NEW 🔥 Feedback */}
            {tasks.feedback && (
              <p className="text-sm text-blue-600">
                Feedback: {tasks.feedback}
              </p>
            )}

            {tasks.status === "pending" && (
              <button
                onClick={() => submitTask(tasks._id)}
                className="bg-green-600 text-white px-3 py-1 mt-2 rounded"
              >
                Submit
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default InternDashboard;