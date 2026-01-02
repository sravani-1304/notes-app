import React, { useState } from "react";
import API from "../services/api";
import "../styles.css";

export default function Login() {
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    setError("");
    const data = new FormData(e.target);

    try {
      const res = await API.post("/auth/login", {
        email: data.get("email"),
        password: data.get("password")
      });

      localStorage.setItem("token", res.data.token);
      window.location = "/dashboard";
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={login}>
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-subtitle">Enter your credentials</p>

        <div className="input-group">
          <input name="email" placeholder="Email" />
        </div>

        <div className="input-group">
          <input type="password" name="password" placeholder="Password" />
        </div>

        {error && <p className="error">{error}</p>}

        <button className="btn-primary">Sign in</button>

        <div className="auth-footer">
          Don’t have an account? <a href="/signup">Sign up</a>
        </div>
      </form>
    </div>
  );
}
