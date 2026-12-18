
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import './Register.css';

function Register() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register } = useAuth();

  const requestedPath = location.state?.from?.pathname;

  const returnTo =
    requestedPath === '/customer' || requestedPath === '/booking'
      ? requestedPath
      : '/customer';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);

  function clearMessage() {
    setMessage('');
    setMessageType('');
  }

  async function handleRegister(e) {
    e.preventDefault();
    clearMessage();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();

    if (
      !trimmedName ||
      !trimmedEmail ||
      !trimmedPhone ||
      !password ||
      !confirmPassword
    ) {
      setMessage('Please fill in all fields.');
      setMessageType('error');
      return;
    }

    if (trimmedName.length < 3) {
      setMessage('Full name must contain at least 3 characters.');
      setMessageType('error');
      return;
    }

    if (!/^[\p{L}][\p{L}\s'-]*$/u.test(trimmedName)) {
      setMessage(
        'Name can only contain letters, spaces, hyphens and apostrophes.'
      );
      setMessageType('error');
      return;
    }

    const emailPattern =
      /^[^\s@]+@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setMessage('Please enter a valid email address.');
      setMessageType('error');
      return;
    }

    if (!/^3\d{9}$/.test(trimmedPhone)) {
      setMessage(
        'Enter a valid Pakistani mobile number (e.g. 3001234567).'
      );
      setMessageType('error');
      return;
    }

    const passwordPattern =
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=\[\]{};:'",.<>/?\\|~]).{8,}$/;

    if (!passwordPattern.test(password)) {
      setMessage(
        'Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one special character.'
      );
      setMessageType('error');
      return;
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match. Please try again.');
      setMessageType('error');
      return;
    }

    try {
      setLoading(true);

      const result = await register({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        password,
      });

      if (!result?.success) {
        throw new Error('Unable to create your account.');
      }

      navigate(returnTo, { replace: true });
    } catch (err) {
      setMessage(err.message || 'Unable to create your account.');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="register-card">
      <p className="login-eyebrow">START YOUR JOURNEY</p>

      <h2>Join DriveEase</h2>

      <p className="register-subtitle">
        Create your account and start your journey with comfort,
        luxury and convenience.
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
              setPhone(e.target.value.replace(/\D/g, ''));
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
          {loading ? 'Creating Account...' : 'Create Customer Account'}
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
        Already have an account?{' '}
        <button
          type="button"
          onClick={() =>
            navigate('/login', {
              state: {
                from: requestedPath
                  ? { pathname: requestedPath }
                  : null,
              },
            })
          }
        >
          Login Now
        </button>
      </p>
    </div>
  );
}

export default Register;
