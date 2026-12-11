
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authService";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const returnTo = location.state?.from || "/";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  function clearMessage() {
    setMessage("");
    setMessageType("");
  }

  async function handleRegister(e) {
    e.preventDefault();
    clearMessage();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();

    if (
      !trimmedName &&
      !trimmedEmail &&
      !trimmedPhone &&
      !password &&
      !confirmPassword
    ) {
      setMessage("Please fill in all fields.");
      setMessageType("error");
      return;
    }

    if (!trimmedName) {
      setMessage("Please enter your full name.");
      setMessageType("error");
      return;
    }

    if (trimmedName.length < 3) {
      setMessage("Full name must contain at least 3 characters.");
      setMessageType("error");
      return;
    }

    if (!/^[\p{L}][\p{L}\s'-]*$/u.test(trimmedName)) {
      setMessage(
        "Name can only contain letters, spaces, hyphens and apostrophes."
      );
      setMessageType("error");
      return;
    }

    if (!trimmedEmail) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    if (!trimmedEmail.includes("@")) {
      setMessage("Please include @ in your email address.");
      setMessageType("error");
      return;
    }

    const emailParts = trimmedEmail.split("@");

    if (emailParts.length > 2 || !emailParts[0]) {
      setMessage("Please enter a valid email address before @.");
      setMessageType("error");
      return;
    }

    const domain = emailParts[1];

    if (!domain) {
      setMessage("Please add the domain after @, such as gmail.com.");
      setMessageType("error");
      return;
    }

    if (!domain.includes(".")) {
      setMessage(
        "Please add the complete email domain, such as gmail.com."
      );
      setMessageType("error");
      
import { useState } from 'react';

import { Link, useNavigate } from 'react-router-dom';

import useAuth from '../../hooks/useAuth';

import './Register.css';

function Register() {

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();

  const navigate = useNavigate();

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError('');

    if (form.name.trim().length < 3) {
      setError('Name must contain at least 3 characters.');
      return;
    }

    if (
      domain.startsWith(".") ||
      domain.endsWith(".") ||
      !/^[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/.test(domain)
    ) {
      setMessage(
        "Your email domain is incomplete. Please enter it correctly, such as gmail.com."
      );
      setMessageType("error");
      return;
    }

    const emailPattern =
      /^[^\s@]+@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (!trimmedPhone) {
      setMessage("Please enter your phone number.");
      setMessageType("error");
      return;
    }

    if (!/^3\d{9}$/.test(trimmedPhone)) {
      setMessage(
        "Enter a valid Pakistani mobile number (e.g. 3001234567)."
      );
      setMessageType("error");
      return;
    }

    if (!password) {
      setMessage("Please create a password.");
      setMessageType("error");
      return;
    }

    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};:'",.<>/?\\|~]).{8,}$/;

    if (!passwordPattern.test(password)) {
      setMessage(
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character."
      );
      setMessageType("error");
      return;
    }

    if (!confirmPassword) {
      setMessage("Please confirm your password.");
      setMessageType("error");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please try again.");
      setMessageType("error");
      return;
    }

    try {

      setLoading(true);

      const result = await registerUser({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        password,
      });

      if (result.success) {
        navigate(returnTo, { replace: true });
      }
    } catch (err) {
      setMessage(err.message);
      setMessageType("error");
      await register({
        name: form.name,
        email: form.email,
        password: form.password
      });

      navigate('/');

    } catch (err) {

      setError(err.message);
    } finally {

      setLoading(false);

    }
  }

  return (
    <div className="register-card">
      <h2>Join DriveEase</h2>

      <p className="register-subtitle">
        Create your account and start your journey with comfort, luxury and convenience.
      </p>

      <form onSubmit={handleRegister} noValidate>
        <label htmlFor="register-name">Full Name</label>

        <input
          id="register-name"
          type="text"
          placeholder="Enter your full name"
          value={name}
          autoComplete="name"
          onChange={(e) => {
            setName(e.target.value);
            clearMessage();
          }}
        />

        <label htmlFor="register-email">Email Address</label>

        <input
          id="register-email"
          type="text"
          placeholder="Enter your email"
          value={email}
          autoComplete="email"
          onChange={(e) => {
            setEmail(e.target.value);
            clearMessage();
          }}
        />

        <label htmlFor="register-phone">Phone Number</label>

        <div className="phone-input-group">
          <span className="phone-code">+92</span>

          <input
            id="register-phone"
            type="tel"
            placeholder="3001234567"
            value={phone}
            maxLength={10}
            autoComplete="tel-national"
            inputMode="numeric"
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, ""));
              clearMessage();
            }}
          />
        </div>

        <label htmlFor="register-password">Password</label>

        <input
          id="register-password"
          type="password"
          placeholder="Create a password"
          value={password}
          autoComplete="new-password"
          onChange={(e) => {
            setPassword(e.target.value);
            clearMessage();
          }}
        />

        <p className="password-hint">
          Use at least 8 characters, including uppercase, lowercase,
          a number and a special character.
          <br />
          Accepted special characters: ! @ # $ % ^ & * ( ) _ + - = {"{"} {"}"} ; : ' " , . &lt; &gt; / ? \ | ~
        </p>

        <label htmlFor="register-confirm-password">
          Confirm Password
        </label>

        <input
          id="register-confirm-password"
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          autoComplete="new-password"
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            clearMessage();
          }}
        />

        <button
          type="submit"
          className="register-btn"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Customer Account"}
        </button>
      </form>

      {message && (
        <p
          className={`register-message ${messageType}`}
          role="alert"
        >
          {message}
        </p>
      )}

      <p className="login-text">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() =>
            navigate("/login", {
              state: { from: returnTo },
            })
          }
        >
          Login Now
        </button>
      </p>
    </div>
  };

  return (

    <main className="auth-page">

      <section className="auth-card">

        <p className="auth-eyebrow">
          DRIVEEASE ACCOUNT
        </p>

        <h1>Create Your Account</h1>

        <p className="auth-subtitle">
          Join DriveEase and drive beyond limits.
        </p>

        <form onSubmit={handleSubmit}>

          <label htmlFor="name">
            Full Name
          </label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="register-email">
            Email Address
          </label>

          <input
            type="email"
            id="register-email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="register-password">
            Password
          </label>

          <input
            type="password"
            id="register-password"
            name="password"
            placeholder="At least 6 characters"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label htmlFor="confirmPassword">
            Confirm Password
          </label>

          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?

          <Link to="/login">
            Login
          </Link>
        </p>

      </section>

    </main>
  );

}

export default Register;
