import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiAward, FiCheckCircle, FiUserPlus, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { FormField } from '../../components/common/FormField';
import { validateSignup } from '../../utils/validation';

export function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const { success } = useToast();

  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus();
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
    const validationErrors = validateSignup(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = signup(values);
    if (!result.success) {
      setAuthError(result.error);
      return;
    }

    success('Account created! Please sign in with your credentials.', 'Registration Complete');
    navigate('/login', { replace: true, state: { email: result.user.email } });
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
          <span className="auth-hero-badge">Administrator Onboarding</span>
          <h1>Create your administrator profile in seconds.</h1>
          <p>
            Register an administrator account stored securely in your browser&apos;s
            LocalStorage to manage students and courses.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <FiCheckCircle />
              <span>Instant LocalStorage account registration & validation</span>
            </div>
            <div className="auth-feature-item">
              <FiCheckCircle />
              <span>Protected dashboard, student, and course routes</span>
            </div>
            <div className="auth-feature-item">
              <FiCheckCircle />
              <span>Clean responsive layout for desktop, tablet, and mobile</span>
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
            <h2 className="auth-card-title">Create an account</h2>
            <p className="auth-card-sub">Fill in your details to register as an administrator.</p>
          </div>

          {authError && (
            <div className="alert-banner alert-danger" role="alert">
              <FiAlertCircle style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{authError}</span>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <FormField label="Full Name" htmlFor="signup-name" required error={errors.name}>
              <input
                ref={nameInputRef}
                id="signup-name"
                name="name"
                type="text"
                className={`input ${errors.name ? 'has-error' : ''}`}
                value={values.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                autoComplete="name"
              />
            </FormField>

            <FormField label="Email Address" htmlFor="signup-email" required error={errors.email}>
              <input
                id="signup-email"
                name="email"
                type="email"
                className={`input ${errors.email ? 'has-error' : ''}`}
                value={values.email}
                onChange={handleChange}
                placeholder="jane@edupulse.edu"
                autoComplete="email"
              />
            </FormField>

            <FormField
              label="Password"
              htmlFor="signup-password"
              required
              error={errors.password}
              hint="Minimum 6 characters"
            >
              <input
                id="signup-password"
                name="password"
                type="password"
                className={`input ${errors.password ? 'has-error' : ''}`}
                value={values.password}
                onChange={handleChange}
                placeholder="Create a password"
                autoComplete="new-password"
              />
            </FormField>

            <FormField
              label="Confirm Password"
              htmlFor="signup-confirm"
              required
              error={errors.confirmPassword}
            >
              <input
                id="signup-confirm"
                name="confirmPassword"
                type="password"
                className={`input ${errors.confirmPassword ? 'has-error' : ''}`}
                value={values.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                autoComplete="new-password"
              />
            </FormField>

            <button type="submit" className="btn btn-primary btn-lg btn-block">
              <FiUserPlus />
              <span>Create Account</span>
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
