import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { HiStatusOnline } from "react-icons/hi";
import { CovidContext } from "../context/CovidContext";

export default function Login() {
  const navigate = useNavigate();
  const { setIsLoggedIn } = useContext(CovidContext);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Username dan password tidak boleh kosong.");
      return;
    }
    // Simpan token dummy ke localStorage
    localStorage.setItem("access_token", "dummy_token_" + form.email);
    // Update context state
    setIsLoggedIn(true);
    navigate("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-xl">
        {/* Logo */}
        <div className="flex items-center justify-center mb-6 gap-2">
          <HiStatusOnline className="h-8 w-8 text-red-500" />
          <span className="text-white font-bold text-2xl">
            Info<span className="text-red-500">COVID</span>
          </span>
        </div>

        <h2 className="text-gray-300 text-center text-sm mb-6">
          Masuk untuk mengakses semua fitur dashboard
        </h2>

        {error && (
          <div className="bg-red-900/40 border border-red-500 text-red-300 text-sm rounded-lg px-4 py-2 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Masukkan email"
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition"
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Masukkan password"
              className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 rounded-lg transition text-sm mt-2"
          >
            Masuk
          </button>
        </form>

        <p className="text-gray-600 text-xs text-center mt-6">
          Dashboard COVID-19 Amerika Serikat · Data arsip Maret 2021
        </p>
      </div>
    </div>
  );
}
