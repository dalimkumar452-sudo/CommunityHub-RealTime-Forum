const express = require('express');
const router = express.Router();
const { 
  createDiscussion, 
  getDiscussions, 
  getDiscussionById, 
  addComment 
} = require('../controllers/discussionController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getDiscussions)
  .post(protect, createDiscussion);

// 🟢 New routes for single post and comments
router.route('/:id')
  .get(getDiscussionById);

router.route('/:id/comments')
  .post(protect, addComment);

module.exports = router;