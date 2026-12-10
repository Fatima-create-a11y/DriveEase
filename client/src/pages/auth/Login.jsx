
import React, { useState } from "react";
import "./Login.css";

function Login({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  function handleRoleChange(selectedRole) {
    setRole(selectedRole);
    setMessage("");
    setMessageType("");
  }

  function handleLogin(e) {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail && !password.trim()) {
      setMessage("Please enter your email and password.");
      setMessageType("error");
      return;
    }

    if (!trimmedEmail) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    if (!password.trim()) {
      setMessage("Please enter your password.");
      setMessageType("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      setMessageType("error");
      return;
    }

    if (role === "admin") {
      setMessage(
        "Admin access is restricted. Only authorized admin accounts can access the Admin Dashboard. Customer accounts cannot log in as Admin."
      );
      setMessageType("error");
      return;
    }

    setMessage(
      "Customer login form is ready! Account verification will be available after backend authentication is connected."
    );
    setMessageType("success");
  }

  return (
    <div className="login-card">
      <h2>Welcome Back</h2>

      <p className="login-subtitle">
        Login to your DriveEase account
      </p>

      <form onSubmit={handleLogin}>
        <label className="role-heading">
          Select Account Type
        </label>

        <div className="role-selection" role="group" aria-label="Account type">
          <button
            type="button"
            className={`role-option ${
              role === "customer" ? "active" : ""
            }`}
            onClick={() => handleRoleChange("customer")}
            aria-pressed={role === "customer"}
          >
            <span className="role-icon">👤</span>
            <span>Customer</span>
          </button>

          <button
            type="button"
            className={`role-option ${
              role === "admin" ? "active" : ""
            }`}
            onClick={() => handleRoleChange("admin")}
            aria-pressed={role === "admin"}
          >
            <span className="role-icon">🛡️</span>
            <span>Admin</span>
          </button>
        </div>

        {role === "admin" && (
          <p className="admin-notice">
            Admin login is restricted to authorized administrators.
            Customer accounts cannot access the Admin Dashboard.
          </p>
        )}

        <label htmlFor="login-email">Email Address</label>

        <input
          id="login-email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setMessage("");
          }}
          autoComplete="email"
        />

        <label htmlFor="login-password">Password</label>

        <div className="password-box">
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setMessage("");
            }}
            autoComplete="current-password"
          />

          <button
            type="button"
            className="show-btn"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="login-options">
          <label className="remember-label">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>

          <button
            type="button"
            className="forgot-btn"
            onClick={() => {
              setMessage("Password recovery is not connected yet.");
              setMessageType("info");
            }}
          >
            Forgot Password?
          </button>
        </div>

        <button type="submit" className="login-btn">
          Login as {role === "admin" ? "Admin" : "Customer"}
        </button>
      </form>

      {message && (
        <p
          className={`form-message ${messageType}`}
          role="alert"
        >
          {message}
        </p>
      )}

      <div className="or-divider">
        <span>Or continue with</span>
      </div>

      <div className="social-buttons">
        <button
          type="button"
          onClick={() => {
            setMessage("Google login is not connected yet.");
            setMessageType("info");
          }}
        >
          Google
        </button>

        <button
          type="button"
          onClick={() => {
            setMessage("Apple login is not connected yet.");
            setMessageType("info");
          }}
        >
          Apple
        </button>
      </div>

      <p className="register-text">
        Don't have an account?{" "}
        <button type="button" onClick={onRegister}>
          Register Now
        </button>
      </p>
    </div>
  );
}

export default Login;
