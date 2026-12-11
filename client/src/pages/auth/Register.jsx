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

    // Pakistani phone validation
    if (!trimmedPhone) {
      setMessage("Please enter your phone number.");
      setMessageType("error");
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    // Password validation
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

    try {

      setLoading(true);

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
