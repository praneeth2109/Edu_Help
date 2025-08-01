import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="main-content">
      <div className="card welcome-card">
        <div className="logo-icon" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          <div className="logo-book" style={{ background: 'linear-gradient(45deg, #667eea, #764ba2)' }}></div>
          <div className="logo-book" style={{ background: 'linear-gradient(45deg, #667eea, #764ba2)' }}></div>
        </div>
        <h1 className="welcome-title">Welcome to EduHelp</h1>
        <p className="welcome-description">
          EduHelp connects school students with volunteer tutors for free online support. 
          Students can ask doubts, access notes, and get help. Tutors can share knowledge 
          and upload notes to help students succeed.
        </p>
        <div className="welcome-buttons">
          <Link to="/register" className="welcome-btn student">
            I am a Student
          </Link>
          <Link to="/register" className="welcome-btn tutor">
            I am a Tutor
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home; 