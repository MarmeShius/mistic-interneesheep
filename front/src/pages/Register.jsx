import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import internshipImage from "../assets/reg.jpg";
function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "intern",
  });

  const navigate = useNavigate();

const register = async () => {
  try {
    const res = await axios.post("http://localhost:5000/register", form);

    // ✅ SAVE DATA (VERY IMPORTANT)
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    alert("Registered Successfully!");

    // ✅ Navigate based on role
    if (res.data.user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/intern");
    }

  } catch (error) {
    alert("Registration failed. Please try again.");
    console.error(error);
  }
};

  return (
    <div className="flex min-h-screen">
      {/* Left side - Image */}
      <div className="w-1/2 hidden md:flex">
        <img
          src={internshipImage}
          alt="Internship"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-gray-300 p-10">
        <div className="max-w-md w-full bg-white p-8 rounded shadow">
          <h1 className="text-2xl font-bold mb-2 text-center">
            Mistic.pk Internship System
          </h1>
          <p className="text-gray-600 mb-6 text-center">
            Join our platform to manage your internships efficiently. Register
            your account to get started!
          </p>

          <input
            className="w-full p-3 border mb-4 rounded"
            placeholder="Full Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full p-3 border mb-4 rounded"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            className="w-full p-3 border mb-4 rounded"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <select
            className="w-full p-3 border mb-4 rounded"
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="intern">Intern</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={register}
            className="w-full bg-blue-900 text-white p-3 rounded hover:bg-blue-800 transition"
          >
            Register
          </button>

          <p className="mt-4 text-center text-gray-500 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/")}
              className="text-blue-600 cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;