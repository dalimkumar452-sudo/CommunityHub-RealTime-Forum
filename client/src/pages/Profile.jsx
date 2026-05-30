import React, { useEffect, useState } from 'react';
import { ArrowLeft, User, Mail, Calendar, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : 'U';

  if (!user) return null;

  return (
    <div className="min-h-screen p-8 relative flex justify-center items-center">
      <div className="w-full max-w-2xl relative z-10">
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-300 hover:text-white mb-6 transition-colors w-fit">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>

        <div className="glass-card p-10 flex flex-col items-center text-center">
          <div className="bg-gradient-to-br from-primary to-secondary w-32 h-32 rounded-full flex justify-center items-center font-bold text-5xl text-white shadow-[0_0_40px_rgba(184,84,245,0.4)] mb-6 border-4 border-white/10">
            {getInitials(user.name)}
          </div>
          
          <h2 className="text-3xl font-extrabold text-white mb-2">{user.name}</h2>
          <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-8">Community Member</p>

          <div className="w-full bg-white/5 rounded-2xl p-6 border border-white/5 space-y-4 text-left">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <User className="text-gray-400" size={20} />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Full Name</p>
                <p className="text-white font-medium">{user.name}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <Mail className="text-gray-400" size={20} />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Email Address</p>
                <p className="text-white font-medium">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Calendar className="text-gray-400" size={20} />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Joined On</p>
                <p className="text-white font-medium">Recently Joined</p>
              </div>
            </div>
          </div>

          <button 
            onClick={handleLogout}
            className="mt-8 flex items-center justify-center gap-2 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white w-full py-4 rounded-xl font-bold transition-all border border-red-500/30"
          >
            <LogOut size={20} /> Sign Out from Community
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;