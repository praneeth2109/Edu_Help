import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    return <div>Please login to access dashboard</div>;
  }

  const studentFeatures = [
    {
      title: 'Ask Doubts',
      description: 'Submit your questions and get help from experienced tutors',
      link: '/student/ask-doubt',
      icon: '❓'
    },
    {
      title: 'View Notes',
      description: 'Access study materials and notes uploaded by tutors',
      link: '/student/notes',
      icon: '📚'
    },
    {
      title: 'My Doubts',
      description: 'Track your submitted questions and their answers',
      link: '/student/my-doubts',
      icon: '📝'
    }
  ];

  const tutorFeatures = [
    {
      title: 'Upload Notes',
      description: 'Share your knowledge by uploading study materials',
      link: '/tutor/upload-notes',
      icon: '📤'
    },
    {
      title: 'Answer Doubts',
      description: 'Help students by answering their questions',
      link: '/tutor/view-doubts',
      icon: '💡'
    },
    {
      title: 'My Notes',
      description: 'Manage your uploaded study materials',
      link: '/tutor/my-notes',
      icon: '📋'
    }
  ];

  const features = user.role === 'student' ? studentFeatures : tutorFeatures;

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">
        Welcome back, {user.name}! 👋
      </h1>
      <p style={{ textAlign: 'center', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '2rem' }}>
        Ready to {user.role === 'student' ? 'learn' : 'teach'}? Choose an option below to get started.
      </p>

      <div className="dashboard-cards">
        {features.map((feature, index) => (
          <div key={index} className="dashboard-card">
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>
              {feature.icon}
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <Link to={feature.link} className="btn btn-primary">
              Get Started
            </Link>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)', marginBottom: '1rem' }}>
          Need help? Contact our support team
        </p>
        <a 
          href="mailto:support@eduhelp.com" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            fontWeight: '600',
            border: '2px solid white',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.background = 'white';
            e.target.style.color = '#667eea';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = 'white';
          }}
        >
          Contact Support
        </a>
      </div>
    </div>
  );
};

export default Dashboard; 