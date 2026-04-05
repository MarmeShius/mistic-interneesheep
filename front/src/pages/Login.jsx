import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import portalImage from "../assets/intern.webp"; // Add an image in your src folder


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const login = async () => {
  try {
    const res = await axios.post("http://localhost:5000/login", {
      email,
      password,
    });

    // SAVE DATA
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    alert("Login Successful ✅");

    // Redirect
    if (res.data.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/intern");
    }

  } catch (err) {
    console.log(err.response?.data); // 🔥 SEE REAL ERROR

    alert(
      err.response?.data?.message || "Login Failed"
    );
  }
};

  return (
    <div className="flex min-h-screen">
      {/* Left side - Image & Info */}
      <div className="w-1/2 hidden md:flex flex-col justify-center bg-blue-900 text-white p-12">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to the Internship Portal
        </h1>
        <p className="mb-6 text-lg">
          Manage your internships efficiently, track tasks, and connect with your mentors. This portal helps interns and admins to collaborate seamlessly.
        </p>
        <ul className="list-disc ml-5 space-y-2 text-gray-100">
          <li>Track Internship Progress</li>
          <li>Submit Reports & Tasks</li>
          <li>Receive Feedback from Mentors</li>
          <li>Manage Roles & Permissions</li>
        </ul>
        <img
          src={portalImage}
          alt="Internship Portal"
          className="mt-auto w-full h-64 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Right side - Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-gray-300 p-10">
        <div className="max-w-md w-full bg-white p-8 rounded shadow">
          <h2 className="text-2xl font-bold mb-2 text-center">Login</h2>
          <p className="text-gray-600 mb-6 text-center">
            Enter your credentials to access your dashboard.
          </p>

          <input
            className="w-full p-3 border mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full p-3 border mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={login}
            className="w-full bg-blue-900 text-white p-3 rounded hover:bg-blue-800 transition"
          >
            Login
          </button>

          <p className="mt-4 text-center text-gray-500 text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;