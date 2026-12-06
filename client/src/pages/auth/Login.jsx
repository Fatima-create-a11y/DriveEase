import React, { useState } from "react";
import "./Login.css";

function Login({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage(
      "Login form is working! Backend authentication is not connected yet."
    );
  }

  return (
    <div className="login-card">
      <h2>Welcome Back</h2>

      <p className="login-subtitle">
        Login to your DriveEase account
      </p>

      <form onSubmit={handleLogin}>
        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            onClick={() =>
              setMessage("Password recovery is not connected yet.")
            }
          >
            Forgot Password?
          </button>
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>

      {message && (
        <p className="form-message">{message}</p>
      )}

      <div className="or-divider">
        <span>Or continue with</span>
      </div>

      <div className="social-buttons">
        <button
          type="button"
          onClick={() =>
            setMessage("Google login is not connected yet.")
          }
        >
          Google
        </button>

        <button
          type="button"
          onClick={() =>
            setMessage("Apple login is not connected yet.")
          }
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