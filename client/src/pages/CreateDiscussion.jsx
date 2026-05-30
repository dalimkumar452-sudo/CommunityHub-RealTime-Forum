import React, { useState } from 'react';
import { PenTool, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function CreateDiscussion() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('MERN');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    if (!userInfo) {
      alert("Please login first!");
      return navigate('/login');
    }

    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };

      await axios.post('http://localhost:5000/api/discussions', {
        title, category, tags, content
      }, config);

      alert('Discussion Published Successfully! 🚀');
      navigate('/dashboard'); 
    } catch (error) {
      console.error(error);
      alert('Failed to publish discussion.');
    }
  };

  return (
    <div className="min-h-screen p-8 relative overflow-hidden flex justify-center items-center">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full"></div>
      
      <div className="w-full max-w-3xl relative z-10">
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors w-fit">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>

        <div className="glass-card p-10 bg-[#16192b]/90 border border-white/10">
          <div className="bg-gradient-to-r from-primary to-pink-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
            <PenTool className="text-white" size={24} />
          </div>
          
          <h2 className="text-3xl font-extrabold mb-2 text-white">Create Discussion</h2>
          <p className="text-gray-400 text-sm mb-8">This is a real form. Your discussion will be saved in MongoDB and shown on the dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input 
                type="text" placeholder="Discussion title" required
                value={title} onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <select 
                value={category} onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-primary transition-all appearance-none"
              >
                <option value="MERN">MERN Stack</option>
                <option value="React">React.js</option>
                <option value="Backend">Backend / Node.js</option>
                <option value="General">General Programming</option>
              </select>
            </div>

            <div>
              <input 
                type="text" placeholder="Tags separated by comma: react, socketio, mongodb" required
                value={tags} onChange={(e) => setTags(e.target.value)}
                className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <textarea 
                placeholder="Explain your question, idea, or community topic..." required rows="6"
                value={content} onChange={(e) => setContent(e.target.value)}
                className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-all resize-none"
              ></textarea>
            </div>

            <button type="submit" className="bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-xl font-bold text-white shadow-lg hover:opacity-90 transition-all w-full">
              Publish Discussion
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateDiscussion;