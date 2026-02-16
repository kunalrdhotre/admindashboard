'use client';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiCheckCircle } from "react-icons/fi";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  useEffect(() => {
    const shouldShow = localStorage.getItem("showLogoutPopup");
    if (shouldShow === "true") {
      setShowLogoutPopup(true);
      localStorage.removeItem("showLogoutPopup");

      setTimeout(() => {
        setShowLogoutPopup(false);
      }, 2000);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (!res.ok) return setError(data.error);

    localStorage.setItem("adminProfile", JSON.stringify(data.profile));
    router.push("/dashboard");
  };

  return (
    <>
      {/* ✅ Fixed Logout Popup at top center */}
      {showLogoutPopup && (
        <div
          style={{
            position: "fixed",
            top: "1rem",
            left: "50vw",
            transform: "translateX(-50%)",
            zIndex: 9999,
          }}
          className="flex items-center gap-3 bg-green-500 text-white px-5 py-3 rounded-lg shadow-lg"
        >
          <FiCheckCircle className="text-2xl" />
          <span className="font-medium">Successfully logged out</span>
        </div>
      )}

      {/* Login Page */}
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-500">
              Sign in to access your admin dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {error && (
              <p className="text-red-500 text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-xl shadow hover:from-blue-700 hover:to-indigo-700 transition"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Coding Savvy. All rights reserved.
          </div>
        </div>
      </div>
    </>
  );
}
