import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AskDoubt = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: '',
    question: ''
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
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      
      if (!token || !user) {
        setMessage('Authentication error. Please login again.');
        return;
      }

      // Validate form data
      if (!formData.subject || !formData.question) {
        setMessage('Please fill in all required fields.');
        return;
      }

      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      // Add userId to the form data
      const doubtData = {
        ...formData,
        userId: user._id
      };

      console.log('Submitting doubt with data:', doubtData);
      console.log('Request config:', config);

      const response = await axios.post('http://localhost:5001/api/doubts', doubtData, config);
      console.log('Response:', response.data);
      
      setMessage('Doubt submitted successfully! Redirecting to My Doubts...');
      setTimeout(() => {
        navigate('/student/my-doubts');
      }, 2000);
    } catch (error) {
      console.error('Error submitting doubt:', error);
      console.error('Error response:', error.response?.data);
      
      if (error.response?.status === 401) {
        setMessage('Authentication failed. Please login again.');
      } else if (error.response?.status === 400) {
        setMessage(error.response?.data?.message || 'Invalid request. Please check your input.');
      } else {
        setMessage('Failed to submit doubt. Please try again.');
      }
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
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          color: '#2c3e50', 
          marginBottom: '0.5rem',
          textAlign: 'center'
        }}>
          Ask Your Doubt
        </h2>
        <p style={{ 
          color: '#7f8c8d', 
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Get help from experienced tutors with your questions.
        </p>

        {message && (
          <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
                        <div className="input-wrapper">
              <select
                 id="subject"
                 name="subject"
                 className="form-control"
                 value={formData.subject}
                 onChange={handleChange}
                 required
               >
                <option value="">Select a subject</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="History">History</option>
                <option value="Geography">Geography</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="Literature">Literature</option>
                <option value="Economics">Economics</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="question">Your Question</label>
                        <div className="input-wrapper">
              <textarea
                 id="question"
                 name="question"
                 className="form-control"
                 value={formData.question}
                 onChange={handleChange}
                 required
                 placeholder="Describe your doubt in detail..."
                 rows="6"
                 style={{ 
                   resize: 'vertical',
                   minHeight: '120px'
                 }}
               />
            </div>
          </div>

                  <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Submitting Doubt...' : 'Submit Doubt'}
        </button>
      </form>
    </div>
  </div>
);
};

export default AskDoubt;