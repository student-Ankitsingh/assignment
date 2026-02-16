import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = async () => {
    await API.post("/auth/register", form);
    alert("Registered successfully! Please login.");
    window.location = "/";
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-300">
      <div className="p-6 shadow w-80 bg-white">
        <h2 className="text-xl font-bold mb-3">Register</h2>

        <input
          placeholder="Name"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Email"
          className="border p-2 w-full mt-2"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Password"
          type="password"
          className="border p-2 w-full mt-2"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          onClick={submit}
          className="bg-green-500 text-white w-full mt-3"
        >
          Register
        </button>

        {/* 👇 Login link */}
        <p className="text-sm mt-3 text-center">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}