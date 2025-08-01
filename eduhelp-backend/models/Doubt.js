const mongoose = require('mongoose');

const doubtSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  question: {
    type: String,
    required: [true, 'Question is required'],
    trim: true
  },
  answer: {
    type: String,
    trim: true,
    default: ''
  },
  answeredBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  isAnswered: {
    type: Boolean,
    default: false
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Doubt', doubtSchema); 