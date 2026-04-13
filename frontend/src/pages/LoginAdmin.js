import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginAdmin() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const version = localStorage.getItem('version') || 'vulnerable';
  const baseURL = version === 'vulnerable' ? 'http://localhost:3001' : 'http://localhost:3002';

  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const response = await fetch(`${baseURL}/login/admin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors({ submit: data.message || 'Login failed' });
        return;
      }

      localStorage.setItem('user', JSON.stringify(data));
      navigate('/dashboard');

    } catch (error) {
      console.error('Login error:', error);
      setErrors({ submit: `Connection error. Make sure the backend is running on port ${baseURL.split(':')[2]}.` });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-icon">👑</div>
          <h1>Administrator Login</h1>
          <p>Access the administrative dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {/* Username */}
          <div className="form-group">
            <label htmlFor="username" className="form-label">Administrator Username</label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className={errors.username ? 'error' : ''}
                placeholder="Enter admin username"
                required
                autoComplete="username"
              />
            </div>
            {errors.username && <span className="error-message">{errors.username}</span>}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className={errors.password ? 'error' : ''}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password && <span className="error-message">{errors.password}</span>}
          </div>

          {/* Submit Error */}
          {errors.submit && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              {errors.submit}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="auth-submit-btn admin"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="loading-spinner"></span>
                Signing In...
              </>
            ) : (
              <>
                <span className="btn-icon">🔑</span>
                Sign In as Admin
              </>
            )}
          </button>
        </form>

        <div className="auth-footer">
          <div className="auth-links">
            <Link to="/login/staff" className="auth-link">Staff Login</Link>
            <span className="divider">•</span>
            <Link to="/register" state={{ role: 'admin' }} className="auth-link">Register Admin</Link>
          </div>
          <Link to="/" className="back-link">
            <span className="back-icon">←</span>
            Back to Home
          </Link>
        </div>

        {/* Security Notice */}
        <div className="security-notice">
          <div className="notice-icon">🛡️</div>
          <div className="notice-content">
            <h4>Security Notice</h4>
            <p>
              {version === 'secure'
                ? 'This system uses secure authentication with bcrypt hashing and IDS monitoring.'
                : 'WARNING: This version is intentionally vulnerable for educational purposes.'
              }
            </p>
          </div>
        </div>

        {/* Version Indicator */}
        <div className="version-indicator">
          <span className={`version-badge ${version}`}>
            {version === 'secure' ? '🔐 Secure Mode' : '⚠️ Vulnerable Mode'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default LoginAdmin;