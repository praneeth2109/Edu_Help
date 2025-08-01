import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleSelect = (role) => {
    setFormData({
      ...formData,
      role
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('/api/auth/register', formData);
      setMessage('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Registration failed. Please try again.');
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
          Create Your Account
        </h2>
        <p style={{ color: '#7f8c8d', marginBottom: '2rem' }}>
          Join thousands of learners and educators.
        </p>

        {message && (
          <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <div className="input-wrapper">
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>
          </div>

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
                minLength="6"
              />
            </div>
          </div>

          <div className="role-selection">
            <label>I am a:</label>
            <div className="role-buttons">
              <div
                className={`role-btn ${formData.role === 'student' ? 'selected' : ''}`}
                onClick={() => handleRoleSelect('student')}
              >
                <span className="role-icon">📚</span>
                <span>Student</span>
              </div>
              <div
                className={`role-btn ${formData.role === 'tutor' ? 'selected' : ''}`}
                onClick={() => handleRoleSelect('tutor')}
              >
                <span className="role-icon">👥</span>
                <span>Tutor</span>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#7f8c8d' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600' }}>
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;