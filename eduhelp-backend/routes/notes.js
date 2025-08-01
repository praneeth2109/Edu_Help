const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all notes (for students)
router.get('/', auth, async (req, res) => {
  try {
    const notes = await Note.find()
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get notes by tutor (for tutors to see their own notes)
router.get('/my-notes', auth, async (req, res) => {
  try {
    const tutorId = req.user.id; // Get user ID from auth token

    const notes = await Note.find({ user: tutorId })
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (error) {
    console.error('Error fetching tutor notes:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new note (for tutors)
router.post('/', auth, async (req, res) => {
  try {
    const { title, content, subject, grade } = req.body;
    const tutorId = req.user.id; // Get user ID from auth token

    if (!title || !content || !subject || !grade) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const note = new Note({
      user: tutorId,
      title,
      content,
      subject,
      grade
    });

    await note.save();

    const populatedNote = await Note.findById(note._id)
      .populate('user', 'name');

    res.status(201).json({
      message: 'Note uploaded successfully',
      note: populatedNote
    });

  } catch (error) {
    console.error('Error creating note:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get notes by subject
router.get('/subject/:subject', auth, async (req, res) => {
  try {
    const { subject } = req.params;
    
    const notes = await Note.find({ subject: { $regex: subject, $options: 'i' } })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (error) {
    console.error('Error fetching notes by subject:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get notes by grade
router.get('/grade/:grade', auth, async (req, res) => {
  try {
    const { grade } = req.params;
    
    const notes = await Note.find({ grade: { $regex: grade, $options: 'i' } })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (error) {
    console.error('Error fetching notes by grade:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;