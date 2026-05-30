import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });
      
      console.log("Login Success:", response.data);
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      
      alert("Welcome back! 🎉");
      navigate('/dashboard');
      
    } catch (error) {
      console.error("Login Error:", error);
      alert(error.response?.data?.message || "Invalid email or password!");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full"></div>
      
      <div className="glass-card p-10 w-full max-w-md relative z-10 border border-white/10 bg-[#16192b]/90">
        <div className="bg-gradient-to-r from-primary to-pink-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
          <MessageSquare className="text-white" size={24} />
        </div>
        
        <h2 className="text-3xl font-extrabold mb-2 text-white tracking-wide">Welcome Back</h2>
        <p className="text-gray-400 text-sm mb-8">Login to join discussions and chat live.</p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <input 
              type="email" 
              placeholder="Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              required
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              required
            />
          </div>
          
          <button type="submit" className="w-full bg-gradient-to-r from-secondary via-primary to-pink-500 py-3.5 rounded-xl font-bold text-white shadow-lg hover:opacity-90 transition-all mt-4">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-8">
          New here? <Link to="/register" className="text-secondary hover:text-white font-bold ml-1 transition-colors">Create account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;