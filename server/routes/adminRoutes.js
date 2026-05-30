const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Discussion = require('../models/Discussion');
const { protect, admin } = require('../middleware/authMiddleware');

// Get all users (Only Admin)
router.get('/users', protect, admin, async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Delete any discussion (Only Admin)
router.delete('/discussion/:id', protect, admin, async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id);
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    
    await discussion.deleteOne();
    res.json({ message: 'Discussion removed by Admin' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;