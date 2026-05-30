import React, { useEffect, useState } from 'react';
import { ArrowLeft, MessageSquare, User, Send } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function DiscussionDetail() {
  const { id } = useParams();
  const [discussion, setDiscussion] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/discussions/${id}`);
        setDiscussion(response.data.discussion);
        setComments(response.data.comments);
      } catch (error) {
        console.error("Error fetching discussion", error);
      }
    };
    fetchDetail();
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (!userInfo) {
      alert("Please login to comment!");
      return navigate('/login');
    }

    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const response = await axios.post(
        `http://localhost:5000/api/discussions/${id}/comments`,
        { content: newComment },
        config
      );
      
      // নতুন কমেন্টটি সাথে সাথে লিস্টে যোগ করা
      setComments([...comments, response.data]);
      setNewComment(''); // ইনপুট বক্স ক্লিয়ার করা
    } catch (error) {
      console.error(error);
      alert("Failed to post comment.");
    }
  };

  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : 'U';

  if (!discussion) return <div className="text-center mt-20 text-white">Loading...</div>;

  return (
    <div className="min-h-screen p-8 relative overflow-hidden flex justify-center">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full"></div>
      
      <div className="w-full max-w-4xl relative z-10 flex flex-col gap-6">
        <Link to="/dashboard" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors w-fit">
          <ArrowLeft size={20} /> Back to Dashboard
        </Link>

        {/* 🟢 Post Detail Card */}
        <div className="glass-card p-8 bg-[#16192b]/90 border border-white/10 shadow-xl shadow-primary/5">
          <div className="flex gap-2 mb-4">
            <span className="bg-primary/20 text-primary text-xs px-3 py-1 rounded-md font-semibold">{discussion.category}</span>
            {discussion.tags.map((tag, i) => (
              <span key={i} className="text-gray-400 text-xs px-3 py-1 bg-white/5 rounded-md">#{tag}</span>
            ))}
          </div>
          
          <h1 className="text-4xl font-extrabold text-white mb-6 leading-tight">{discussion.title}</h1>
          
          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-white/10 text-sm text-gray-400">
            <div className="bg-gradient-to-r from-primary to-secondary w-10 h-10 rounded-full flex justify-center items-center font-bold text-white shadow-lg">
              {getInitials(discussion.author?.name)}
            </div>
            <div>
              <p className="font-bold text-gray-200">{discussion.author?.name}</p>
              <p>{new Date(discussion.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">
            {discussion.content}
          </div>
        </div>

        {/* 🟢 Comments Section */}
        <div className="glass-card p-8 bg-[#16192b]/90 border border-white/10">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="text-primary" size={24} />
            <h2 className="text-2xl font-bold text-white">Comments ({comments.length})</h2>
          </div>

          {/* New Comment Form */}
          <form onSubmit={handleCommentSubmit} className="mb-8 relative">
            <input 
              type="text" 
              placeholder="Write a comment..." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full bg-[#0d0e15]/50 border border-white/10 rounded-xl px-5 py-4 pr-16 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-all"
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-primary to-secondary px-4 rounded-lg text-white hover:opacity-90 transition-all flex items-center justify-center">
              <Send size={18} />
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment._id} className="bg-[#0d0e15]/50 p-4 rounded-xl border border-white/5 flex gap-4">
                <div className="bg-secondary/20 text-secondary w-10 h-10 rounded-full flex justify-center items-center font-bold shrink-0">
                  {getInitials(comment.author?.name)}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-200 text-sm">{comment.author?.name}</span>
                    <span className="text-xs text-gray-500">{new Date(comment.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{comment.content}</p>
                </div>
              </div>
            ))}
            {comments.length === 0 && <p className="text-gray-500 text-center py-4">No comments yet. Be the first to share your thoughts!</p>}
          </div>
        </div>

      </div>
    </div>
  );
}

export default DiscussionDetail;