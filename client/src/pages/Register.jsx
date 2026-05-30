import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // For redirecting after success

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      // Sending data to Backend API
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password
      });
      
      console.log("Registration Success:", response.data);
      // Save user token to Local Storage
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      
      alert("Account created successfully! 🎉");
      // Redirect to Dashboard
      navigate('/dashboard');
      
    } catch (error) {
      console.error("Registration Error:", error);
      alert(error.response?.data?.message || "Registration failed!");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/20 blur-[120px] rounded-full"></div>
      
      <div className="glass-card p-10 w-full max-w-md relative z-10 border border-white/10 bg-[#16192b]/90">
        <div className="bg-gradient-to-r from-secondary to-primary w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-secondary/30">
          <Users className="text-white" size={24} />
        </div>
        
        <h2 className="text-3xl font-extrabold mb-2 text-white tracking-wide">Join Community</h2>
        <p className="text-gray-400 text-sm mb-8">Create an account to start sharing ideas.</p>

        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <input 
              type="text" 
              placeholder="Full Name" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
              required
            />
          </div>
          <div>
            <input 
              type="email" 
              placeholder="Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
              required
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
              required
            />
          </div>
          
          <button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary py-3.5 rounded-xl font-bold text-white shadow-lg hover:opacity-90 transition-all mt-4">
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-gray-400 mt-8">
          Already have an account? <Link to="/login" className="text-primary hover:text-white font-bold ml-1 transition-colors">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;