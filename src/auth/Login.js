import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

const handleLogin = (e) => {
  e.preventDefault();

  const role = localStorage.getItem("userRole"); // Read role from RoleSelection

  if (email === "patient@example.com" && password === "12345" && role === "patient") {
    alert("Welcome, Patient!");
    navigate("/home");
  } 
  else if (email === "doctor@example.com" && password === "12345" && role === "doctor") {
    alert("Welcome, Doctor!");
    navigate("/doctor-dashboard");
  } 
  else if (email === "admin@example.com" && password === "12345" && role === "admin") {
    alert("Welcome, Admin!");
    navigate("/admin-dashboard");
  } 
  else {
    alert("Invalid credentials or role mismatch!");
  }
};


  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Log in</h1>
        <p className="login-subtitle">
          Need an account?{" "}
          <a href="/signup" className="login-link">
            Create an account
          </a>
        </p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username or Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group password-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="show-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label>
              <input type="checkbox" /> Keep me logged in
            </label>
          </div>

          <button type="submit" className="login-btn">
            Log in
          </button>

          <div className="login-footer-links">
            <a href="#" className="login-link">
              Forgot username?
            </a>
            <a href="#" className="login-link">
              Forgot password?
            </a>
            <a href="#" className="login-link">
              Can't log in?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
