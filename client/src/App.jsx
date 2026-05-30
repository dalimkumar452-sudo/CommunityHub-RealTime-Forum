import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateDiscussion from './pages/CreateDiscussion';
import Chat from './pages/Chat';
import DiscussionDetail from './pages/DiscussionDetail';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard'; // 🟢 এটি ইমপোর্ট থাকতে হবে

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-discussion" element={<CreateDiscussion />} />
        <Route path="/discussion/:id" element={<DiscussionDetail />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} /> {/* 🟢 এই রাউটটি থাকতে হবে */}
      </Routes>
    </Router>
  );
}

export default App;