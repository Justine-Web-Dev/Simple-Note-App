import React from "react";
import { api } from "../api/api";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("api/user/login", {
        username,
        password,
      });

        localStorage.setItem("token", response.data.token || response.data.accessToken);
      alert(response.data.message);
      navigate("/notes");
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message || "Invalid credentials");
      } else {
        // Something happened in setting up the request (Network error)
        console.log("Error message:", error.message);
        alert("Network error. Is the server running?");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#130E0D] flex items-center justify-center p-6 font-sans">
      {/* Login Card */}
      <div className="w-full max-w-md bg-[#312624] rounded-3xl p-10 shadow-2xl border border-white/5">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome Back
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Sign in to access your notes
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* Username Field */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest ml-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. janesmith"
              className="w-full bg-[#130E0D] border border-[#4a3a37] text-white px-5 py-4 rounded-xl focus:outline-none focus:border-green-400 transition-colors placeholder:text-gray-600"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                Password
              </label>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#130E0D] border border-[#4a3a37] text-white px-5 py-4 rounded-xl focus:outline-none focus:border-green-400 transition-colors placeholder:text-gray-600"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-green-400 hover:bg-green-500 text-[#130E0D] font-bold py-4 rounded-xl shadow-lg shadow-green-400/10 transition-all active:scale-[0.98]"
            >
              Login
            </button>
          </div>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-8">
          New here?{" "}
          <Link
            to="/register-user"
            className="text-green-400 font-semibold hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
