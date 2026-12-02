import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiAward, FiCheckCircle, FiLogIn, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { FormField } from '../../components/common/FormField';
import { validateLogin } from '../../utils/validation';
import { DEMO_ADMIN_CREDENTIALS } from '../../utils/seedData';

export function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const { success } = useToast();

  const prefilledEmail = location.state?.email || '';
  const [values, setValues] = useState({ email: prefilledEmail, password: '' });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const emailInputRef = useRef(null);

  useEffect(() => {
    emailInputRef.current?.focus();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setAuthError('');
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateLogin(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = login(values);
    if (!result.success) {
      setAuthError(result.error);
      return;
    }

    success(`Welcome back, ${result.user.name}!`, 'Signed In');
    const redirectTo = location.state?.from?.pathname || '/dashboard';
    navigate(redirectTo, { replace: true });
  };

  const handleFillDemo = () => {
    setValues({
      email: DEMO_ADMIN_CREDENTIALS.email,
      password: DEMO_ADMIN_CREDENTIALS.password,
    });
    setErrors({});
    setAuthError('');
  };

  return (
    <div className="auth-page">
      <section className="auth-hero">
        <div className="brand-link">
          <span className="brand-icon">
            <FiAward />
          </span>
          <span>
            <span className="brand-name">EduPulse</span>
            <span className="brand-sub">Student Management System</span>
          </span>
        </div>

        <div className="auth-hero-content">
          <span className="auth-hero-badge">Frontend Administration Portal</span>
          <h1>Manage students, courses, and enrollments in one workspace.</h1>
          <p>
            A responsive React admin interface backed by browser LocalStorage for managing
            admissions, active cohorts, and course catalogs effortlessly.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <FiCheckCircle />
              <span>Real-time student search, course filtering, sorting & pagination</span>
            </div>
            <div className="auth-feature-item">
              <FiCheckCircle />
              <span>Course catalog management with safe student reassignment</span>
            </div>
            <div className="auth-feature-item">
              <FiCheckCircle />
              <span>Persistent LocalStorage data across browser refreshes</span>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>
          EduPulse React Application &bull; Frontend-Only Edition
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-card">
          <div className="auth-card-header">
            <h2 className="auth-card-title">Sign in to your account</h2>
            <p className="auth-card-sub">
              Enter your administrator credentials to access the dashboard.
            </p>
          </div>

          {authError && (
            <div className="alert-banner alert-danger" role="alert">
              <FiAlertCircle style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{authError}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormField label="Email Address" htmlFor="login-email" required error={errors.email}>
              <input
                ref={emailInputRef}
                id="login-email"
                name="email"
                type="email"
                className={`input ${errors.email ? 'has-error' : ''}`}
                value={values.email}
                onChange={handleChange}
                placeholder="admin@edupulse.edu"
                autoComplete="email"
              />
            </FormField>

            <FormField label="Password" htmlFor="login-password" required error={errors.password}>
              <input
                id="login-password"
                name="password"
                type="password"
                className={`input ${errors.password ? 'has-error' : ''}`}
                value={values.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </FormField>

            <button type="submit" className="btn btn-primary btn-lg btn-block">
              <FiLogIn />
              <span>Sign In</span>
            </button>
          </form>

          <div className="auth-demo-box">
            <div>
              <strong>Demo Admin:</strong> {DEMO_ADMIN_CREDENTIALS.email}
              <br />
              <span>Password: {DEMO_ADMIN_CREDENTIALS.password}</span>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleFillDemo}>
              Auto-fill
            </button>
          </div>

          <p className="auth-switch">
            Don&apos;t have an account? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
