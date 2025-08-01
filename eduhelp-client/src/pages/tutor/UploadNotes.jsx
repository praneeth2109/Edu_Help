import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UploadNotes = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    subject: '',
    grade: ''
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
      // Get user from localStorage
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      
      if (!token || !user) {
        setMessage('Authentication error. Please login again.');
        setLoading(false);
        return;
      }

      // Use formData directly since tutorId is now extracted from the token

      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      await axios.post('http://localhost:5001/api/notes', formData, config);
      setMessage('Note uploaded successfully! Redirecting to My Notes...');
      setTimeout(() => {
        navigate('/tutor/my-notes');
      }, 2000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to upload note. Please try again.');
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
          Upload Study Notes
        </h2>
        <p style={{ 
          color: '#7f8c8d', 
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Share your knowledge and help students learn better.
        </p>

        {message && (
          <div className={`alert ${message.includes('successfully') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Note Title</label>
            <div className="input-wrapper">
              <span className="input-icon">📝</span>
              <input
                type="text"
                id="title"
                name="title"
                className="form-control"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Enter a clear, descriptive title"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <div className="input-wrapper">
              <span className="input-icon">📚</span>
              <select
                id="subject"
                name="subject"
                className="form-control"
                value={formData.subject}
                onChange={handleChange}
                required
                style={{ paddingLeft: '45px' }}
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
            <label htmlFor="grade">Grade Level</label>
            <div className="input-wrapper">
              <span className="input-icon">🎓</span>
              <select
                id="grade"
                name="grade"
                className="form-control"
                value={formData.grade}
                onChange={handleChange}
                required
                style={{ paddingLeft: '45px' }}
              >
                <option value="">Select grade level</option>
                <option value="Grade 1">Grade 1</option>
                <option value="Grade 2">Grade 2</option>
                <option value="Grade 3">Grade 3</option>
                <option value="Grade 4">Grade 4</option>
                <option value="Grade 5">Grade 5</option>
                <option value="Grade 6">Grade 6</option>
                <option value="Grade 7">Grade 7</option>
                <option value="Grade 8">Grade 8</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11">Grade 11</option>
                <option value="Grade 12">Grade 12</option>
                <option value="College">College</option>
                <option value="University">University</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="content">Note Content</label>
            <div className="input-wrapper">
              <span className="input-icon">📖</span>
              <textarea
                id="content"
                name="content"
                className="form-control"
                value={formData.content}
                onChange={handleChange}
                required
                placeholder="Write your study notes here. Be clear, organized, and helpful..."
                rows="8"
                style={{ 
                  paddingLeft: '45px',
                  resize: 'vertical',
                  minHeight: '200px'
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Uploading Note...' : 'Upload Note'}
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(102, 126, 234, 0.1)',
          borderRadius: '8px',
          border: '1px solid rgba(102, 126, 234, 0.2)'
        }}>
          <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>💡 Tips for Great Notes</h4>
          <ul style={{ 
            textAlign: 'left', 
            color: '#7f8c8d',
            fontSize: '0.9rem',
            lineHeight: '1.5'
          }}>
            <li>Use clear headings and subheadings</li>
            <li>Include examples and explanations</li>
            <li>Break down complex concepts into simple steps</li>
            <li>Add relevant diagrams or formulas if needed</li>
            <li>Make it easy for students to understand</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UploadNotes;