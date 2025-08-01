const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Debug environment variables
console.log('Environment variables:');
console.log('PORT:', process.env.PORT);
console.log('MONGODB_URI:', process.env.MONGODB_URI);

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection - using the user's MongoDB URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://Praneeth_30:%40Ramyareddy@cluster0.jc6y8g7.mongodb.net/eduhelp?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
})
.catch((error) => {
  console.error('MongoDB connection error:', error);
  console.log('Server will continue without database connection for now...');
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/doubts', require('./routes/doubts'));
app.use('/api/notes', require('./routes/notes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to EduHelp API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5001;

// Create HTTP server with error handling for port conflicts
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    // If the port is in use, try the next port
    const newPort = PORT + 1;
    console.log(`Port ${PORT} is in use, trying port ${newPort}`);
    app.listen(newPort, () => {
      console.log(`Server is running on port ${newPort}`);
    });
  } else {
    console.error('Server error:', err);
  }
});