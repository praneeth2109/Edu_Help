import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TutorViewDoubts = () => {
  const [doubts, setDoubts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoubt, setSelectedDoubt] = useState(null);
  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchDoubts();
  }, []);

  const fetchDoubts = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        console.error('Authentication error: No token found');
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      const response = await axios.get('http://localhost:5001/api/doubts', config);
      console.log('Fetched doubts:', response.data);
      setDoubts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching doubts:', error);
      setLoading(false);
    }
  };

  const handleAnswerSubmit = async (e) => {
    e.preventDefault();
    if (!answer.trim()) return;

    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      
      if (!token || !user) {
        console.error('Authentication error: No token or user found');
        setSubmitting(false);
        return;
      }

      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      };

      await axios.patch(
        `http://localhost:5001/api/doubts/${selectedDoubt._id}/answer`, 
        { answer },
        config
      );
      setAnswer('');
      setSelectedDoubt(null);
      fetchDoubts(); // Refresh the doubts list
    } catch (error) {
      console.error('Error submitting answer:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const unansweredDoubts = doubts.filter(doubt => !doubt.isAnswered);
  const answeredDoubts = doubts.filter(doubt => doubt.isAnswered);
  
  console.log('Doubts count:', doubts.length);
  console.log('Unanswered doubts count:', unansweredDoubts.length);
  console.log('Answered doubts count:', answeredDoubts.length);
  console.log('Unanswered doubts:', unansweredDoubts);
  console.log('Answered doubts:', answeredDoubts);

  if (loading) {
    return (
      <div className="main-content">
        <div className="card">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>❓</div>
            <p>Loading student doubts...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="card" style={{ maxWidth: '900px' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          color: '#2c3e50', 
          marginBottom: '0.5rem',
          textAlign: 'center'
        }}>
          Student Doubts
        </h2>
        <p style={{ 
          color: '#7f8c8d', 
          marginBottom: '2rem',
          textAlign: 'center'
        }}>
          Help students by answering their questions and providing guidance.
        </p>

        {/* Unanswered Doubts */}
        <div style={{ marginBottom: '3rem' }}>
          <h3 style={{ 
            color: '#e74c3c', 
            marginBottom: '1.5rem',
            fontSize: '1.3rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            ⏳ Pending Questions ({unansweredDoubts.length})
          </h3>

          {unansweredDoubts.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '2rem',
              color: '#7f8c8d',
              background: 'rgba(39, 174, 96, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(39, 174, 96, 0.2)'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🎉</div>
              <h4 style={{ color: '#27ae60', marginBottom: '0.5rem' }}>All caught up!</h4>
              <p>No pending questions. Great job helping students!</p>
            </div>
          ) : (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.5rem' 
            }}>
              {unansweredDoubts.map(doubt => (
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
                  {/* Gradient strip at top */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #e74c3c, #f39c12)'
                  }}></div>

                  <div style={{ paddingRight: '120px' }}>
                    <h4 style={{ 
                      color: '#2c3e50', 
                      marginBottom: '0.5rem',
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      {doubt.subject}
                    </h4>
                    
                    <p style={{ 
                      color: '#7f8c8d', 
                      marginBottom: '1rem',
                      fontSize: '0.9rem',
                      lineHeight: '1.5'
                    }}>
                      <strong>Question:</strong> {doubt.question}
                    </p>

                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#95a5a6',
                      marginBottom: '1rem'
                    }}>
                      <span>Asked by: {doubt.user?.name || 'Unknown'}</span>
                      <span style={{ marginLeft: '1rem' }}>
                        Date: {new Date(doubt.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedDoubt(doubt)}
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '0.5rem 1rem',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'translateY(-1px)'}
                      onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                      💡 Answer This Question
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Answered Doubts */}
        <div>
          <h3 style={{ 
            color: '#27ae60', 
            marginBottom: '1.5rem',
            fontSize: '1.3rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            ✓ Answered Questions ({answeredDoubts.length})
          </h3>

          {answeredDoubts.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '2rem',
              color: '#7f8c8d'
            }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📝</div>
              <p>No answered questions yet. Start helping students!</p>
            </div>
          ) : (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.5rem' 
            }}>
              {answeredDoubts.map(doubt => (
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
                  {/* Gradient strip at top */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: 'linear-gradient(90deg, #27ae60, #2ecc71)'
                  }}></div>

                  <div>
                    <h4 style={{ 
                      color: '#2c3e50', 
                      marginBottom: '0.5rem',
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      {doubt.subject}
                    </h4>
                    
                    <p style={{ 
                      color: '#7f8c8d', 
                      marginBottom: '1rem',
                      fontSize: '0.9rem',
                      lineHeight: '1.5'
                    }}>
                      <strong>Question:</strong> {doubt.question}
                    </p>

                    <div style={{
                      background: 'rgba(39, 174, 96, 0.1)',
                      border: '1px solid rgba(39, 174, 96, 0.2)',
                      borderRadius: '8px',
                      padding: '1rem',
                      marginBottom: '1rem'
                    }}>
                      <h5 style={{ 
                        color: '#27ae60', 
                        marginBottom: '0.5rem',
                        fontSize: '1rem',
                        fontWeight: '600'
                      }}>
                        💡 Your Answer:
                      </h5>
                      <p style={{ 
                        color: '#2c3e50',
                        fontSize: '0.9rem',
                        lineHeight: '1.5',
                        margin: 0
                      }}>
                        {doubt.answer}
                      </p>
                    </div>

                    <div style={{ 
                      fontSize: '0.8rem', 
                      color: '#95a5a6',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <span>Asked by: {doubt.user?.name || 'Unknown'}</span>
                      <span>Answered on: {new Date(doubt.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Answer Modal */}
      {selectedDoubt && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '12px',
            padding: '2rem',
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <h3 style={{ 
              color: '#2c3e50', 
              marginBottom: '1rem',
              fontSize: '1.3rem',
              fontWeight: '600'
            }}>
              Answer Question
            </h3>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ color: '#667eea', marginBottom: '0.5rem' }}>
                {selectedDoubt.subject}
              </h4>
              <p style={{ 
                color: '#7f8c8d',
                fontSize: '0.9rem',
                lineHeight: '1.5'
              }}>
                <strong>Question:</strong> {selectedDoubt.question}
              </p>
            </div>

            <form onSubmit={handleAnswerSubmit}>
              <div className="form-group">
                <label htmlFor="answer">Your Answer</label>
                <textarea
                  id="answer"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  required
                  placeholder="Provide a clear, helpful answer..."
                  rows="6"
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px solid #ecf0f1',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    resize: 'vertical'
                  }}
                />
              </div>

              <div style={{ 
                display: 'flex', 
                gap: '1rem',
                marginTop: '1.5rem'
              }}>
                <button
                  type="submit"
                  disabled={submitting || !answer.trim()}
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    border: 'none',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    flex: 1
                  }}
                >
                  {submitting ? 'Submitting...' : 'Submit Answer'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDoubt(null);
                    setAnswer('');
                  }}
                  style={{
                    background: 'white',
                    color: '#7f8c8d',
                    border: '2px solid #ecf0f1',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    flex: 1
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutorViewDoubts;