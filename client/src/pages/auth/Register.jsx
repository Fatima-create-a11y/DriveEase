import React, { useState } from "react";
import "./Register.css";

function Register({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e) {
    e.preventDefault();

    if (!name || !email || !password) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setMessage(
      "Registration form is working! Backend is not connected yet."
    );
  }

  return (
    <div className="register-card">
      <h2>Create Account</h2>

      <p className="register-subtitle">
        Join DriveEase today
      </p>

      <form onSubmit={handleRegister}>
        <label>Full Name</label>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="register-btn">
          Create Account
        </button>
      </form>

      {message && (
        <p className="register-message">{message}</p>
      )}

      <p className="login-text">
        Already have an account?{" "}
        <button type="button" onClick={onLogin}>
          Login Now
        </button>
      </p>
    </div>
  );
}

export default Register;