import React, { useState, useEffect } from 'react';
import axios from 'axios';

const MyNotes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyNotes();
  }, []);

  const fetchMyNotes = async () => {
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      
      if (!token || !user) {
        console.error('Authentication error: No token or user found');
        setLoading(false);
        return;
      }
      
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };
      
      const response = await axios.get('http://localhost:5001/api/notes/my-notes', config);
      setNotes(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching notes:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📚</div>
            <p>Loading your notes...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card" style={{ maxWidth: '800px' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          color: '#2c3e50', 
          marginBottom: '0.5rem',
          textAlign: 'center'
        }}>
          My Notes
        </h2>
        <p style={{ 
          color: '#7f8c8d', 
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Manage and view all your uploaded study materials.
        </p>

        {notes.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem',
            color: '#7f8c8d'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
            <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>No notes yet</h3>
            <p>You haven't uploaded any study notes yet. Start sharing your knowledge!</p>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map(note => (
              <div
                key={note._id}
                className="notes-card"
              >
                {/* Gradient strip at top */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #667eea, #764ba2)'
                }}></div>

                <h3 style={{ 
                  color: '#667eea', 
                  marginBottom: '0.5rem',
                  fontSize: '1.2rem',
                  fontWeight: '600'
                }}>
                  {note.title}
                </h3>
                
                <p style={{ 
                  color: '#2c3e50', 
                  marginBottom: '0.25rem',
                  fontSize: '0.9rem'
                }}>
                  Subject: {note.subject}
                </p>
                
                <p style={{ 
                  color: '#2c3e50', 
                  marginBottom: '0.75rem',
                  fontSize: '0.9rem'
                }}>
                  Grade: {note.grade}
                </p>
                
                <p style={{ 
                  color: '#7f8c8d', 
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  lineHeight: '1.4'
                }}>
                  {note.content.length > 100 
                    ? `${note.content.substring(0, 100)}...` 
                    : note.content
                  }
                </p>
                
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: '#95a5a6',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>Uploaded: {new Date(note.createdAt).toLocaleDateString()}</span>
                  <span style={{
                    padding: '0.25rem 0.5rem',
                    background: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: '600'
                  }}>
                    Your Note
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyNotes;