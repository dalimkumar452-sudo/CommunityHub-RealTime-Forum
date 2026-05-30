const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // 🟢 Role ফিল্ড যুক্ত করা হলো (ডিফল্টভাবে সবাই 'user' হবে)
  role: { type: String, enum: ['user', 'admin'], default: 'user' } 
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);