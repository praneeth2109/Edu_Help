const express = require('express');
const router = express.Router();
const Doubt = require('../models/Doubt');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all doubts (for tutors)
router.get('/', auth, async (req, res) => {
  try {
    const doubts = await Doubt.find()
      .populate('user', 'name email')
      .populate('answeredBy', 'name')
      .sort({ createdAt: -1 });

    console.log('Fetching all doubts for tutors:');
    console.log('Total doubts found:', doubts.length);
    console.log('Doubts with isAnswered=true:', doubts.filter(d => d.isAnswered).length);
    console.log('Doubts with isAnswered=false:', doubts.filter(d => !d.isAnswered).length);
    
    res.json(doubts);
  } catch (error) {
    console.error('Error fetching doubts:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get doubts by user (for students)
router.get('/my-doubts', auth, async (req, res) => {
  try {
    const { userId } = req.query;
    
    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    const doubts = await Doubt.find({ user: userId })
      .populate('answeredBy', 'name')
      .sort({ createdAt: -1 });

    res.json(doubts);
  } catch (error) {
    console.error('Error fetching user doubts:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new doubt (for students)
router.post('/', auth, async (req, res) => {
  try {
    const { userId, question, subject } = req.body;

    if (!userId || !question || !subject) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const doubt = new Doubt({
      user: userId,
      question,
      subject
    });

    await doubt.save();

    const populatedDoubt = await Doubt.findById(doubt._id)
      .populate('user', 'name email');

    res.status(201).json({
      message: 'Doubt posted successfully',
      doubt: populatedDoubt
    });

  } catch (error) {
    console.error('Error creating doubt:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Answer doubt (for tutors)
router.patch('/:doubtId/answer', auth, async (req, res) => {
  try {
    const { doubtId } = req.params;
    const { answer } = req.body;
    const tutorId = req.user.id; // Get tutor ID from auth token
    
    console.log('Answering doubt:', { doubtId, answer, tutorId });

    if (!answer) {
      return res.status(400).json({ message: 'Answer is required' });
    }

    const doubt = await Doubt.findById(doubtId);
    if (!doubt) {
      return res.status(404).json({ message: 'Doubt not found' });
    }

    doubt.answer = answer;
    doubt.answeredBy = tutorId;
    doubt.isAnswered = true;

    await doubt.save();

    const populatedDoubt = await Doubt.findById(doubtId)
      .populate('user', 'name email')
      .populate('answeredBy', 'name');

    res.json({
      message: 'Doubt answered successfully',
      doubt: populatedDoubt
    });

  } catch (error) {
    console.error('Error answering doubt:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;