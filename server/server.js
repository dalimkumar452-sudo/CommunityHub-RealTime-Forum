const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

// Connect to MongoDB
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

// 🟢 API Routes (Admin Route যুক্ত করা হয়েছে)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/discussions', require('./routes/discussionRoutes'));
app.use('/api/admin', require('./routes/adminRoutes')); // 🟢 Admin Route Added

// Socket.IO Setup for Real-time Chat
const io = new Server(server, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"]
  }
});

// Online Users ট্র্যাক করার জন্য Map
let onlineUsersMap = new Map();

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // নতুন ইউজার কানেক্ট হলে তাকে লিস্টে যোগ করা
  socket.on('user_connected', (userName) => {
    onlineUsersMap.set(socket.id, userName);
    // সবাইকে আপডেটেড অনলাইন ইউজারের লিস্ট পাঠানো
    io.emit('online_users', Array.from(new Set(onlineUsersMap.values())));
  });

  socket.on('join_room', (data) => {
    socket.join(data);
    console.log(`User ID: ${socket.id} joined room: ${data}`);
  });

  socket.on('send_message', (data) => {
    socket.to(data.room).emit('receive_message', data);
  });

  // ইউজার চলে গেলে তাকে লিস্ট থেকে রিমুভ করা
  socket.on('disconnect', () => {
    console.log('User Disconnected', socket.id);
    onlineUsersMap.delete(socket.id);
    io.emit('online_users', Array.from(new Set(onlineUsersMap.values())));
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`SERVER RUNNING ON PORT ${PORT} 🚀`);
});