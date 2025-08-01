import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };
      const response = await axios.get('http://localhost:5001/api/notes', config);
      setNotes(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching notes:', error);
      setLoading(false);
    }
  };

  const filteredNotes = notes.filter(note => {
    if (!note || !note.title || !note.content || !note.subject) return false;
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All Subjects' || note.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const subjects = ['All Subjects', ...new Set(notes.filter(note => note && note.subject && typeof note.subject === 'string').map(note => note.subject))];

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📚</div>
            <p>Loading study notes...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card" style={{ maxWidth: '800px', textAlign: 'left' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          color: '#2c3e50', 
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Study Notes
        </h2>

        {/* Search and Filter Section */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              color: '#2c3e50', 
              fontWeight: '600' 
            }}>
              Search Notes:
            </label>
            <input
              type="text"
              placeholder="Search by title or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #ecf0f1',
                borderRadius: '8px',
                fontSize: '1rem',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          <div>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.5rem', 
              color: '#2c3e50', 
              fontWeight: '600' 
            }}>
              Filter by Subject:
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #ecf0f1',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: 'white',
                cursor: 'pointer'
              }}
            >
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes Grid */}
        <div className="notes-grid">
          {filteredNotes.length === 0 ? (
            <div style={{ 
              gridColumn: '1 / -1', 
              textAlign: 'center', 
              padding: '3rem',
              color: '#7f8c8d'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
              <p>No notes found. Try adjusting your search or filters.</p>
            </div>
          ) : (
            filteredNotes.map(note => (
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
                  {note.title || 'Untitled'}
                </h3>
                
                <p style={{ 
                  color: '#2c3e50', 
                  marginBottom: '0.25rem',
                  fontSize: '0.9rem'
                }}>
                  Subject: {note.subject || 'Unknown'}
                </p>
                
                <p style={{ 
                  color: '#2c3e50', 
                  marginBottom: '0.75rem',
                  fontSize: '0.9rem'
                }}>
                  Grade: {note.grade || 'Not specified'}
                </p>
                
                <p style={{ 
                  color: '#7f8c8d', 
                  marginBottom: '1rem',
                  fontSize: '0.9rem',
                  lineHeight: '1.4'
                }}>
                  {note.content && note.content.length > 100 
                    ? `${note.content.substring(0, 100)}...` 
                    : (note.content || 'No content available')
                  }
                </p>
                
                <div style={{ 
                  fontSize: '0.8rem', 
                  color: '#95a5a6',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span>By: {note.user?.name || 'Unknown'}</span>
                  <span>Date: {new Date(note.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Notes; 