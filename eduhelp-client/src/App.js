import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AskDoubt from './pages/student/AskDoubt';
import Notes from './pages/student/Notes';
import ViewDoubts from './pages/student/ViewDoubts';
import UploadNotes from './pages/tutor/UploadNotes';
import TutorViewDoubts from './pages/tutor/ViewDoubts';
import MyNotes from './pages/tutor/MyNotes';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRole }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to="/dashboard" />;
  }
  
  return children;
};

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          {/* Student Routes */}
          <Route path="/student/ask-doubt" element={
            <ProtectedRoute allowedRole="student">
              <AskDoubt />
            </ProtectedRoute>
          } />
          <Route path="/student/notes" element={
            <ProtectedRoute allowedRole="student">
              <Notes />
            </ProtectedRoute>
          } />
          <Route path="/student/my-doubts" element={
            <ProtectedRoute allowedRole="student">
              <ViewDoubts />
            </ProtectedRoute>
          } />
          
          {/* Tutor Routes */}
          <Route path="/tutor/upload-notes" element={
            <ProtectedRoute allowedRole="tutor">
              <UploadNotes />
            </ProtectedRoute>
          } />
          <Route path="/tutor/view-doubts" element={
            <ProtectedRoute allowedRole="tutor">
              <TutorViewDoubts />
            </ProtectedRoute>
          } />
          <Route path="/tutor/my-notes" element={
            <ProtectedRoute allowedRole="tutor">
              <MyNotes />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App; 