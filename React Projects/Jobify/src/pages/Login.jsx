import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login, loginDemoUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.');
      return;
    }

    const result = login({ email, password });
    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate(redirectPath, { replace: true });
  };

  const handleDemoLogin = () => {
    loginDemoUser();
    navigate(redirectPath, { replace: true });
  };

  return (
    <section className="auth-page container">
      <div className="auth-card card">
        <h1>Sign In to Jobify</h1>
        <p className="muted">
          Frontend demonstration login. Do not use real passwords or sensitive data.
        </p>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Login
          </button>
        </form>

        {/* <div className="auth-divider">
          <span>or</span>
        </div>

        <button type="button" className="btn btn-outline btn-full" onClick={handleDemoLogin}>
          Continue as Demo Applicant
        </button> */}

        <p className="auth-footer">
          New to Jobify? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
