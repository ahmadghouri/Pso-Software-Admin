import React, { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import { Auth } from "../context/AuthContext";

const Login = () => {
  const { setUser, fetchUser } = Auth();

  const [formData, setFormData] = useState({ phoneOrEmail: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // 🔹 Loading state

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true); // 🔹 Start loading
      setError("");

      const res = await axiosInstance.post("/v1/auth/login", formData);

      setUser(res.data);
      await fetchUser();

      if (res.data?.role === "admin") {
        navigate("/user");
      } else if (res.data?.role === "customer") {
        navigate("/");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false); // 🔹 Stop loading
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 flex-1">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <div className="mb-4">
          <label className="block mb-1">Email or Phone</label>
          <input
            type="text"
            name="phoneOrEmail"
            className="w-full border rounded px-3 py-2"
            value={formData.phoneOrEmail}
            onChange={handleChange}
            required
            disabled={loading} // 🔹 Disable while loading
          />
        </div>

        <div className="mb-6">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            name="password"
            className="w-full border rounded px-3 py-2"
            value={formData.password}
            onChange={handleChange}
            required
            disabled={loading} // 🔹 Disable while loading
          />
        </div>

        <button
          type="submit"
          onClick={handleSubmit}
          disabled={loading} // 🔹 Disable while loading
          className={`w-full flex items-center justify-center gap-2 ${
            loading ? "bg-blue-400" : "bg-blue-500 hover:bg-blue-600"
          } text-white py-2 rounded`}
        >
          {loading && (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          )}
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
};

export default Login;
