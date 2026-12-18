
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const requestedPath = location.state?.from?.pathname;

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!form.password) {
      setError('Please enter your password.');
      return;
    }

    try {
      setLoading(true);

      const loginResult = await login(form);

      if (!loginResult?.success || !loginResult.user) {
        throw new Error('Unable to log in. Please try again.');
      }

      const loggedInUser = loginResult.user;
      const isAdmin = loggedInUser.role === 'admin';

      const defaultPath = isAdmin ? '/admin' : '/customer';

      const allowedDestination = isAdmin
        ? requestedPath?.startsWith('/admin')
        : requestedPath === '/customer' ||
          requestedPath === '/booking';

      const destination = allowedDestination
        ? requestedPath
        : defaultPath;

      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to log in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-card">
      <p className="login-eyebrow">WELCOME BACK</p>

      <h2>Login to DriveEase</h2>

      <p className="login-subtitle">
        Your next drive starts here.
      </p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email Address</label>

        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          required
        />

        <label htmlFor="password">Password</label>

        <div className="login-password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="login-btn"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="register-text">
        Don't have an account?{' '}
        <Link
          to="/register"
          state={{
            from: requestedPath
              ? { pathname: requestedPath }
              : null,
          }}
        >
          Create Account
        </Link>
      </p>
    </div>
  );
}

export default Login;
