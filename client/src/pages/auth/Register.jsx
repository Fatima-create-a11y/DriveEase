
import React, { useState } from "react";
import "./Register.css";

function Register({ onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e) {
    e.preventDefault();

    if (!name || !email || !phone || !password || !confirmPassword) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!/^3\d{9}$/.test(phone)) {
      setMessage("Enter a valid Pakistani mobile number (e.g. 3001234567).");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      "Registration form is working! Backend is not connected yet."
    );
  }

  return (
    <div className="register-card">
      <h2>Join DriveEase</h2>

      <p className="register-subtitle">
        Create your account and start your journey with comfort, luxury and convenience.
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

        <label>Phone Number</label>

        <div className="phone-input-group">
          <span className="phone-code">+92</span>
          <input
            type="tel"
            placeholder="3001234567"
            value={phone}
            maxLength={10}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, ""))
            }
          />
        </div>

        <label>Password</label>

        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label>Confirm Password</label>

        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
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
