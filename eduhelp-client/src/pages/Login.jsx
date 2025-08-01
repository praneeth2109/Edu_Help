import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('/api/auth/login', formData);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      localStorage.setItem('token', response.data.token);
      setMessage('Login successful! Redirecting to dashboard...');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main-content">
      <div className="card">
        <div className="logo-icon" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          <div className="logo-book" style={{ background: 'linear-gradient(45deg, #667eea, #764ba2)' }}></div>
          <div className="logo-book" style={{ background: 'linear-gradient(45deg, #667eea, #764ba2)' }}></div>
        </div>
        <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '0.5rem' }}>
          Welcome Back
        </h2>
        <p style={{ color: '#7f8c8d', marginBottom: '2rem' }}>
          Sign in to continue your learning journey.
        </p>

        {message && (
          <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email address"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                className="form-control"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
              />
            </div>
          </div>

          <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
            <button 
              type="button" 
              onClick={() => alert('Password reset functionality will be implemented soon.')}
              style={{ 
                color: '#667eea', 
                textDecoration: 'none', 
                fontSize: '0.9rem',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer'
              }}
            >
              Forgot your password?
            </button>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In →'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#7f8c8d' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600' }}>
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;