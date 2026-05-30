import React, { useEffect, useState } from 'react';
import { MessageSquare, Users, TrendingUp, LogOut, PlusCircle, User as UserIcon, ShieldAlert } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [discussions, setDiscussions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
      fetchDiscussions(); 
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchDiscussions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/discussions');
      setDiscussions(response.data);
    } catch (error) {
      console.error("Error fetching discussions", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : 'U';

  return (
    <div className="flex h-screen p-4 gap-4">
      <aside className="w-64 glass-card p-6 flex flex-col justify-between hidden md:flex shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-r from-primary to-secondary p-2 rounded-lg">
              <Users size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide leading-tight">CommunityHub</h1>
              <p className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase mt-1">Forum + Real-Time Chat</p>
            </div>
          </div>
          
          <nav className="space-y-2">
            <Link to="/dashboard" className="flex items-center gap-3 text-white bg-white/10 p-3 rounded-xl transition-all shadow-lg border border-white/5">
              <TrendingUp size={20} className="text-primary" /> Dashboard
            </Link>
            <Link to="/create-discussion" className="flex items-center gap-3 text-gray-400 hover:text-white p-3 rounded-xl transition-all hover:bg-white/5">
              <PlusCircle size={20} /> Create Discussion
            </Link>
            <Link to="/chat" className="flex items-center gap-3 text-gray-400 hover:text-white p-3 rounded-xl transition-all hover:bg-white/5">
              <MessageSquare size={20} /> Real-Time Chat
            </Link>
            
            {/* 🟢 Profile Link */}
            <Link to="/profile" className="flex items-center gap-3 text-gray-400 hover:text-white p-3 rounded-xl transition-all hover:bg-white/5">
              <UserIcon size={20} /> Profile
            </Link>

            {/* 🔴 Admin Panel Link (Only visible if user role is admin) */}
            {user?.role === 'admin' && (
              <Link to="/admin" className="flex items-center gap-3 text-red-400 hover:text-red-300 p-3 rounded-xl transition-all hover:bg-red-500/10 border border-transparent hover:border-red-500/20">
                <ShieldAlert size={20} /> Admin Panel
              </Link>
            )}
          </nav>
        </div>

        <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 cursor-pointer hover:bg-white/10 transition-all" onClick={() => navigate('/profile')}>
          <div className="bg-gradient-to-br from-primary to-secondary text-white w-10 h-10 rounded-full flex justify-center items-center font-bold shadow-lg shrink-0">
            {getInitials(user?.name)}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">{user?.name || "Loading..."}</p>
            <button onClick={(e) => { e.stopPropagation(); handleLogout(); }} className="text-xs text-gray-400 flex items-center gap-1 mt-1 hover:text-pink-500 transition-colors">
              <LogOut size={12} /> Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col gap-4 overflow-hidden">
        <div className="glass-card p-8 relative overflow-hidden group shrink-0 border border-white/10">
          <div className="relative z-10 flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-extrabold mb-2 leading-tight">
                Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{user?.name}</span>!
              </h2>
              <p className="text-gray-300 font-medium">Ask questions, share ideas, and chat in real time.</p>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/10 w-32 text-center backdrop-blur-sm shadow-xl">
              <p className="text-3xl font-bold text-white mb-1">{discussions.length}</p>
              <p className="text-xs text-gray-300 font-semibold uppercase tracking-wider">Discussions</p>
            </div>
          </div>
        </div>

        <div className="glass-card flex-1 p-6 overflow-y-auto">
          <h3 className="text-xl font-bold mb-4 border-b border-white/10 pb-2 text-white">Latest Discussions</h3>
          <div className="space-y-4">
            {discussions.length === 0 ? (
              <p className="text-gray-400 text-center py-10">No discussions yet. Be the first to start one!</p>
            ) : (
              discussions.map((post) => (
                <Link to={`/discussion/${post._id}`} key={post._id} className="block bg-[#0d0e15]/60 border border-white/10 p-5 rounded-xl hover:bg-white/10 hover:border-primary/50 transition-all cursor-pointer shadow-md">
                  <div className="flex gap-2 mb-3">
                    <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-md font-semibold">{post.category}</span>
                    {post.tags.map((tag, i) => (
                      <span key={i} className="text-gray-400 text-xs px-2 py-1 bg-white/5 rounded-md border border-white/5">#{tag}</span>
                    ))}
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{post.title}</h4>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{post.content}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="bg-gradient-to-br from-primary to-secondary text-white w-6 h-6 rounded-full flex justify-center items-center font-bold">
                      {getInitials(post.author?.name)}
                    </div>
                    <span>Posted by <strong className="text-gray-300">{post.author?.name || "Unknown"}</strong></span>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;