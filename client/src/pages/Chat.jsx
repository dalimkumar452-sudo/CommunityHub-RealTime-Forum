import React, { useEffect, useState } from 'react';
import { MessageSquare, Users, TrendingUp, LogOut, Send, Hash, PlusCircle, User as UserIcon } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io.connect("http://localhost:5000");

function Chat() {
  const [user, setUser] = useState(null);
  const [currentRoom, setCurrentRoom] = useState('general');
  const [currentMessage, setCurrentMessage] = useState('');
  const [messageList, setMessageList] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]); 
  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      const parsedUser = JSON.parse(userInfo);
      setUser(parsedUser);
      socket.emit("user_connected", parsedUser.name);
      socket.emit("join_room", "general");
    } else {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const receiveMessageHandler = (data) => setMessageList((list) => [...list, data]);
    const onlineUsersHandler = (users) => setOnlineUsers(users);

    socket.on("receive_message", receiveMessageHandler);
    socket.on("online_users", onlineUsersHandler);

    return () => {
      socket.off("receive_message", receiveMessageHandler);
      socket.off("online_users", onlineUsersHandler);
    };
  }, []);

  const joinRoom = (room) => {
    setCurrentRoom(room);
    socket.emit("join_room", room);
    setMessageList([]); 
  };

  const sendMessage = async () => {
    if (currentMessage !== "") {
      const messageData = {
        room: currentRoom,
        author: user.name,
        message: currentMessage,
        time: new Date(Date.now()).getHours() + ":" + new Date(Date.now()).getMinutes().toString().padStart(2, '0'),
      };
      await socket.emit("send_message", messageData);
      setMessageList((list) => [...list, messageData]); 
      setCurrentMessage(""); 
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
    window.location.reload(); 
  };

  const getInitials = (name) => name ? name.charAt(0).toUpperCase() : 'U';
  const channels = ['general', 'mern-help', 'frontend', 'backend', 'career', 'project-support'];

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
            <Link to="/dashboard" className="flex items-center gap-3 text-gray-400 hover:text-white p-3 rounded-xl transition-all hover:bg-white/5">
              <TrendingUp size={20} /> Dashboard
            </Link>
            <Link to="/create-discussion" className="flex items-center gap-3 text-gray-400 hover:text-white p-3 rounded-xl transition-all hover:bg-white/5">
              <PlusCircle size={20} /> Create Discussion
            </Link>
            <Link to="/chat" className="flex items-center gap-3 text-white bg-white/10 p-3 rounded-xl transition-all shadow-lg border border-white/5">
              <MessageSquare size={20} className="text-primary" /> Real-Time Chat
            </Link>
            
            {/* 🟢 Profile Link Fixed */}
            <Link to="/profile" className="flex items-center gap-3 text-gray-400 hover:text-white p-3 rounded-xl transition-all hover:bg-white/5">
              <UserIcon size={20} /> Profile
            </Link>
          </nav>
        </div>

        <div className="bg-white/5 p-4 rounded-xl flex items-center gap-3 border border-white/5 cursor-pointer hover:bg-white/10 transition-all" onClick={() => navigate('/profile')}>
          <div className="bg-gradient-to-br from-primary to-secondary text-white w-10 h-10 rounded-full flex justify-center items-center font-bold shadow-lg shrink-0">
            {getInitials(user?.name)}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
            <button onClick={(e) => { e.stopPropagation(); handleLogout(); }} className="text-xs text-gray-400 flex items-center gap-1 mt-1 hover:text-pink-500 transition-colors">
              <LogOut size={12} /> Logout
            </button>
          </div>
        </div>
      </aside>

      <aside className="w-56 glass-card p-4 hidden lg:flex flex-col shrink-0 overflow-y-auto">
        <h3 className="text-lg font-bold mb-4 text-white px-2">Channels</h3>
        <div className="space-y-1">
          {channels.map((channel) => (
            <button
              key={channel}
              onClick={() => joinRoom(channel)}
              className={`w-full flex items-center gap-2 px-4 py-3 rounded-xl transition-all text-sm font-semibold ${
                currentRoom === channel 
                  ? 'bg-primary/20 text-primary border border-primary/30 shadow-md' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Hash size={16} /> {channel}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 flex flex-col glass-card relative overflow-hidden">
        <div className="p-6 border-b border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-3 shrink-0">
          <div className="bg-primary/20 p-2 rounded-lg text-primary">
            <Hash size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">#{currentRoom}</h2>
            <p className="text-xs text-gray-400">Real-time Socket.IO channel</p>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
          {messageList.length === 0 ? (
            <div className="m-auto text-center text-gray-500">
              <MessageSquare size={48} className="mx-auto mb-3 opacity-20" />
              <p>No messages here yet. Start the conversation!</p>
            </div>
          ) : (
            messageList.map((msg, index) => {
              const isMe = msg.author === user?.name;
              return (
                <div key={index} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} w-full`}>
                  <span className="text-[10px] text-gray-400 mb-1 ml-1 font-semibold">{msg.author} • {msg.time}</span>
                  <div className={`px-5 py-3 rounded-2xl max-w-[75%] text-sm ${
                    isMe 
                      ? 'bg-gradient-to-r from-primary to-secondary text-white rounded-br-none shadow-lg' 
                      : 'bg-[#16192b] border border-white/10 text-gray-200 rounded-bl-none shadow-md'
                  }`}>
                    {msg.message}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 bg-[#0d0e15]/80 border-t border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={currentMessage}
              placeholder={`Message #${currentRoom}...`}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyPress={(e) => { e.key === "Enter" && sendMessage(); }}
              className="flex-1 bg-[#16192b] border border-white/10 rounded-xl px-5 py-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-all"
            />
            <button onClick={sendMessage} className="bg-gradient-to-r from-primary to-secondary p-4 rounded-xl text-white shadow-lg hover:opacity-90 transition-all flex items-center justify-center">
              <Send size={20} />
            </button>
          </div>
        </div>
      </main>

      <aside className="w-56 glass-card p-6 hidden xl:flex flex-col shrink-0 overflow-y-auto">
        <div className="flex items-center gap-2 mb-2">
          <Users className="text-secondary" size={20} />
          <h3 className="text-lg font-bold text-white">Online Users</h3>
        </div>
        <p className="text-xs text-gray-400 mb-6 leading-relaxed">Open in two browsers to test presence.</p>
        <div className="space-y-3">
          {onlineUsers.map((onlineUser, idx) => (
            <div key={idx} className="flex items-center gap-3 bg-white/5 p-2 rounded-lg border border-white/5">
              <div className="relative">
                <div className="bg-secondary/20 text-secondary w-8 h-8 rounded-full flex justify-center items-center font-bold text-xs">
                  {getInitials(onlineUser)}
                </div>
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#16192b]"></div>
              </div>
              <span className="text-sm font-semibold text-gray-200 truncate">{onlineUser}</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default Chat;