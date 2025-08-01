import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ViewDoubts = () => {
  const [doubts, setDoubts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoubts();
  }, []);

  const fetchDoubts = async () => {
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
        },
        params: {
          userId: user._id
        }
      };
      
      const response = await axios.get('http://localhost:5001/api/doubts/my-doubts', config);
      setDoubts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching doubts:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>❓</div>
            <p>Loading your doubts...</p>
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
          My Doubts
        </h2>
        <p style={{ 
          color: '#7f8c8d', 
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Track your questions and their answers from tutors.
        </p>

        {doubts.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem',
            color: '#7f8c8d'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
            <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>No doubts yet</h3>
            <p>You haven't asked any doubts yet. Start by asking your first question!</p>
          </div>
        ) : (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '1.5rem' 
          }}>
            {doubts.map(doubt => (
              <div
                key={doubt._id}
                style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #ecf0f1',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Status indicator */}
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  background: doubt.isAnswered ? '#d4edda' : '#fff3cd',
                  color: doubt.isAnswered ? '#155724' : '#856404',
                  border: `1px solid ${doubt.isAnswered ? '#c3e6cb' : '#ffeaa7'}`
                }}>
                  {doubt.isAnswered ? '✓ Answered' : '⏳ Pending'}
                </div>

                {/* Gradient strip at top */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: doubt.isAnswered 
                    ? 'linear-gradient(90deg, #27ae60, #2ecc71)' 
                    : 'linear-gradient(90deg, #f39c12, #e67e22)'
                }}></div>

                <div style={{ paddingRight: '100px' }}>
                  <h3 style={{ 
                    color: '#2c3e50', 
                    marginBottom: '0.5rem',
                    fontSize: '1.2rem',
                    fontWeight: '600'
                  }}>
                    {doubt.subject}
                  </h3>
                  
                  <p style={{ 
                    color: '#7f8c8d', 
                    marginBottom: '1rem',
                    fontSize: '0.9rem',
                    lineHeight: '1.5'
                  }}>
                    <strong>Question:</strong> {doubt.question}
                  </p>

                  {doubt.isAnswered && doubt.answer && (
                    <div style={{
                      background: 'rgba(39, 174, 96, 0.1)',
                      border: '1px solid rgba(39, 174, 96, 0.2)',
                      borderRadius: '8px',
                      padding: '1rem',
                      marginTop: '1rem'
                    }}>
                      <h4 style={{ 
                        color: '#27ae60', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '600'
                      }}>
                        💡 Answer:
                      </h4>
                      <p style={{ 
                        color: '#2c3e50',
                        fontSize: '0.9rem',
                        lineHeight: '1.5',
                        margin: 0
                      }}>
                        {doubt.answer}
                      </p>
                      {doubt.answeredBy && (
                        <p style={{ 
                          fontSize: '0.8rem', 
                          color: '#7f8c8d',
                          marginTop: '0.5rem',
                          marginBottom: 0
                        }}>
                          Answered by: {doubt.answeredBy.name}
                        </p>
                      )}
                    </div>
                  )}

                  <div style={{ 
                    fontSize: '0.8rem', 
                    color: '#95a5a6',
                    marginTop: '1rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span>Asked on: {new Date(doubt.createdAt).toLocaleDateString()}</span>
                    {doubt.isAnswered && (
                      <span>Answered on: {new Date(doubt.updatedAt).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewDoubts;