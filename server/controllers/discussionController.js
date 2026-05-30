const Discussion = require('../models/Discussion');
const Comment = require('../models/Comment');

// Create new discussion
const createDiscussion = async (req, res) => {
  try {
    const { title, category, tags, content } = req.body;
    
    const discussion = await Discussion.create({
      title,
      category,
      tags: tags.split(',').map(tag => tag.trim()), 
      content,
      author: req.user._id
    });

    res.status(201).json(discussion);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Get all discussions
const getDiscussions = async (req, res) => {
  try {
    const discussions = await Discussion.find().populate('author', 'name email').sort({ createdAt: -1 });
    res.json(discussions);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 🟢 Get a single discussion by ID with comments
const getDiscussionById = async (req, res) => {
  try {
    const discussion = await Discussion.findById(req.params.id).populate('author', 'name');
    if (!discussion) return res.status(404).json({ message: 'Discussion not found' });
    
    const comments = await Comment.find({ discussion: req.params.id }).populate('author', 'name').sort({ createdAt: 1 });
    
    res.json({ discussion, comments });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// 🟢 Add a comment to a discussion
const addComment = async (req, res) => {
  try {
    const { content } = req.body;
    const comment = await Comment.create({
      content,
      discussion: req.params.id,
      author: req.user._id
    });

    // কমেন্টের সাথে ইউজারের নাম পাঠানোর জন্য populate করা
    await comment.populate('author', 'name');
    
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

module.exports = { createDiscussion, getDiscussions, getDiscussionById, addComment };