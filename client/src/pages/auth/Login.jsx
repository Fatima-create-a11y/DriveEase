
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginUser } from '../../services/authService';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

import { Link, useNavigate } from 'react-router-dom';

import useAuth from '../../hooks/useAuth';

import './Login.css';

function Login() {

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const returnTo = location.state?.from || '/';
  const { login } = useAuth();

  const navigate = useNavigate();

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!form.password) {
      setError('Please enter your password');
      return;
    }

    try {

      setLoading(true);

      const result = await loginUser(form);

      if (result.success) {
        setSuccess(result.message);

        navigate(returnTo, { replace: true });
      const result = await login(form);

      if (result.success) {
        navigate('/');
      }

    } catch (err) {

      setError(err.message);

    } finally {
      setLoading(false);
    }

  };

  return (

    <main className="auth-page">

      <section className="auth-card">
        <p className="auth-eyebrow">WELCOME BACK</p>

        <p className="auth-eyebrow">
          WELCOME BACK
        </p>

        <h1>Login to DriveEase</h1>

        <p className="auth-subtitle">
          Your next drive starts here.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email Address</label>

          <label htmlFor="email">
            Email Address
          </label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="password">Password</label>
          <label htmlFor="password">
            Password
          </label>

          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="auth-error">{error}</p>
          )}

          {success && (
            <p className="auth-success">{success}</p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link
            to="/register"
            state={{ from: returnTo }}
          >
            Create Account
          </Link>
        </p>

      </section>

    </main>

  );

}

export default Login;
