import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, MessageSquare, X, Loader2, Minimize2 } from 'lucide-react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! I am the NIELIT Assistant. Ask me about CCC or O Level courses.", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // Closed by default
  const endRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput("");
    setLoading(true);

    try {
      // Connect to Node Server on Port 3001
      const res = await axios.post('http://localhost:3001/api/chat', {
        message: userMsg,
        sender: "user-" + Date.now()
      });

      setLoading(false);
      const data = res.data;

      if (data && data.length > 0) {
        data.forEach(msg => {
          setMessages(prev => [...prev, { 
            text: msg.text, 
            image: msg.image, 
            isBot: true 
          }]);
        });
      } else {
        setMessages(prev => [...prev, { text: "I didn't understand that.", isBot: true }]);
      }
    } catch (err) {
      setLoading(false);
      setMessages(prev => [...prev, { text: "⚠️ Error connecting to server.", isBot: true }]);
    }
  };

  // 1. Minimized State (Launcher Button)
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)} 
        className="bg-blue-700 hover:bg-blue-800 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center group"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute right-full mr-3 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with us
        </span>
      </button>
    );
  }

  // 2. Expanded State (Chat Window)
  return (
    <div className="bg-white w-full sm:w-96 h-[550px] rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden chat-widget-enter">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 p-4 flex justify-between items-center text-white shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <MessageSquare size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm">NIELIT Assistant</h3>
            <span className="flex items-center text-xs text-blue-100">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
              Online
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition">
            <Minimize2 size={18} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
            {msg.isBot && (
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                <span className="text-xs font-bold text-blue-600">AI</span>
              </div>
            )}
            <div className={`p-3 max-w-[80%] text-sm shadow-sm ${
              msg.isBot 
                ? 'bg-white border border-gray-200 text-gray-800 rounded-2xl rounded-tl-none' 
                : 'bg-blue-600 text-white rounded-2xl rounded-tr-none'
            }`}>
              {msg.image && <img src={msg.image} alt="response" className="mb-2 rounded-lg border border-gray-200" />}
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start items-center space-x-2 pl-10">
            <div className="bg-gray-200 p-2 rounded-full animate-bounce delay-75"></div>
            <div className="bg-gray-200 p-2 rounded-full animate-bounce delay-150"></div>
            <div className="bg-gray-200 p-2 rounded-full animate-bounce delay-300"></div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-gray-100">
        <form onSubmit={sendMessage} className="flex items-center bg-gray-100 rounded-full px-2 py-1 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition-all">
          <input 
            value={input} 
            onChange={e => setInput(e.target.value)} 
            className="flex-1 bg-transparent border-none outline-none text-sm px-3 py-3 text-gray-700 placeholder-gray-400" 
            placeholder="Type your query..." 
            autoFocus
          />
          <button 
            type="submit" 
            disabled={!input.trim()}
            className={`p-2 rounded-full transition-colors ${
              input.trim() ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Send size={18} />
          </button>
        </form>
        <div className="text-center mt-2">
          <p className="text-[10px] text-gray-400">Powered by Rasa AI</p>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;