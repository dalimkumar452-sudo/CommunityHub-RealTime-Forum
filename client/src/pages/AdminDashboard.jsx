import React, { useEffect, useState } from 'react';
import { ArrowLeft, Trash2, Users, ShieldAlert } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [discussions, setDiscussions] = useState([]);
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    // যদি ইউজার অ্যাডমিন না হয়, তাকে ড্যাশবোর্ডে ফেরত পাঠাবে
    if (!userInfo || userInfo.role !== 'admin') {
      navigate('/dashboard');
      return;
    }
    fetchAdminData();
  }, [navigate]);

  const fetchAdminData = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      
      const usersRes = await axios.get('http://localhost:5000/api/admin/users', config);
      setUsers(usersRes.data);

      const discussionsRes = await axios.get('http://localhost:5000/api/discussions');
      setDiscussions(discussionsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        await axios.delete(`http://localhost:5000/api/admin/discussion/${id}`, config);
        setDiscussions(discussions.filter(post => post._id !== id));
        alert("Post deleted successfully!");
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="min-h-screen p-8 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-8">
          <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white">
            <ArrowLeft size={20} /> Back to Dashboard
          </Link>
          <div className="flex items-center gap-2 text-red-400 bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
            <ShieldAlert size={20} /> <span className="font-bold tracking-widest uppercase text-sm">Admin Access</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Users List */}
          <div className="glass-card p-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Users className="text-primary" /> All Registered Users ({users.length})
            </h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {users.map((u) => (
                <div key={u._id} className="bg-white/5 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-white font-bold">{u.name}</p>
                    <p className="text-xs text-gray-400">{u.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-md text-xs font-bold uppercase ${u.role === 'admin' ? 'bg-red-500/20 text-red-400' : 'bg-primary/20 text-primary'}`}>
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Posts List for Moderation */}
          <div className="glass-card p-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <ShieldAlert className="text-secondary" /> Manage Discussions
            </h2>
            <div className="space-y-3 max-h-[500px] overflow-y-auto">
              {discussions.map((post) => (
                <div key={post._id} className="bg-white/5 p-4 rounded-xl flex justify-between items-center">
                  <div className="flex-1 pr-4">
                    <p className="text-white font-bold truncate">{post.title}</p>
                    <p className="text-xs text-gray-400">By {post.author?.name || 'Unknown'}</p>
                  </div>
                  <button 
                    onClick={() => handleDeletePost(post._id)}
                    className="bg-red-500/20 text-red-400 p-2 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;