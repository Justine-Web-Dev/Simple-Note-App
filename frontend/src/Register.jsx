import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/api";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("api/user/register", {
        name: formData.name,
        username: formData.username,
        password: formData.password,
      });

      alert(response.data.message);
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
   <div className="min-h-screen flex items-center justify-center bg-[#130E0D] px-4">
  <div className="w-full max-w-sm bg-[#312624] rounded-2xl p-8 shadow-sm">
    <div className="mb-7">
      <h1 className="text-2xl font-semibold text-white tracking-tight">
        Create account
      </h1>
      <p className="text-sm text-white mt-1">
        Join us — it only takes a moment.
      </p>
    </div>

    <form onSubmit={handleRegister} className="space-y-4">
      <div>
        <label
          htmlFor="name"
          className="block text-xs font-medium text-white uppercase tracking-widest mb-1.5"
        >
          Name
        </label>
        <input
          name="name"
          onChange={handleChange}
          type="text"
          placeholder="Your full name"
          className="w-full h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 focus:bg-white transition placeholder:text-gray-300"
        />
      </div>

      <div>
        <label
          htmlFor="username"
          className="block text-xs font-medium text-white uppercase tracking-widest mb-1.5"
        >
          Username
        </label>
        <input
          id="username"
          name="username"
          onChange={handleChange}
          type="text"
          placeholder="Choose a username"
          className="w-full h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 focus:bg-white transition placeholder:text-gray-300"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-xs font-medium text-white uppercase tracking-widest mb-1.5"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          onChange={handleChange}
          type="password"
          placeholder="Create a password"
          className="w-full h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 focus:bg-white transition placeholder:text-gray-300"
        />
      </div>

      <button
        type="submit"
        className="w-full mt-6 h-11 bg-green-500 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition active:scale-95"
      >
        Register
      </button>
    </form>

    <p className="text-center text-sm text-white mt-5">
      Already have an account?{" "}
      <Link
        to="/"
        className="text-green-400 font-medium underline underline-offset-2"
      >
        Sign in
      </Link>
    </p>
  </div>
</div>
  );
}

export default Register;
