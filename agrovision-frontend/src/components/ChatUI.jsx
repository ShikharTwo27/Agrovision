import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';


function ChatUI() {
  const [messages, setMessages] = useState([
    { text: "Hello! I'm your AI agricultural assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (!user) {
      toast.error('You must be logged in to use the AI assistant.');
      return;
    }

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Send user query to backend AI assistant
      const response = await api.post('/assistant', { 
        message: input,
        context: {},
        language: 'english'
      });
      const aiResponse = { text: response.data.response, sender: 'bot' };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('AI Assistant error:', error);
      toast.error('Failed to get a response from the AI.');
      const errorMessage = { text: "Sorry, I'm having trouble connecting. Please try again later.", sender: 'bot' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-2 border-agro-200 dark:border-agro-800 overflow-hidden" style={{ height: '70vh', maxHeight: '70vh' }}>
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-agro-500 to-agro-600 text-white p-4 flex items-center gap-3">
        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
          <Bot size={24} />
        </div>
        <div>
          <h3 className="font-bold text-lg">AgroVision AI Assistant</h3>
          <p className="text-xs text-agro-100">Expert agricultural advice powered by AI</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto custom-scrollbar bg-agro-50/30">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
            <div className={`flex items-start max-w-[80%] md:max-w-[70%] lg:max-w-[60%] gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              {/* Avatar */}
              <div className={`flex-shrink-0 p-2 rounded-full ${msg.sender === 'user' ? 'bg-agro-500' : 'bg-blue-500'}`}>
                {msg.sender === 'user' ? (
                  <User size={18} className="text-white" />
                ) : (
                  <Bot size={18} className="text-white" />
                )}
              </div>
              
              {/* Message Bubble */}
              <div className={`p-4 rounded-2xl shadow-md ${
                msg.sender === 'user' 
                  ? 'bg-gradient-to-br from-agro-500 to-agro-600 text-white rounded-tr-none' 
                  : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 border border-gray-200 dark:border-gray-600 rounded-tl-none'
              }`}>
                <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {loading && (
          <div className="flex justify-start animate-fade-in-up">
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 p-2 bg-blue-500 rounded-full">
                <Bot size={18} className="text-white" />
              </div>
              <div className="flex items-center gap-2 p-4 bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none shadow-md border border-gray-200 dark:border-gray-600">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-agro-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-agro-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-agro-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 ml-2">AI is thinking...</p>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSendMessage} className="p-4 border-t-2 border-agro-200 dark:border-agro-800 bg-white dark:bg-gray-800">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-grow p-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-agro-500 focus:border-transparent transition-all text-sm"
            placeholder="Ask me about crops, diseases, fertilizers, weather..."
            disabled={loading}
          />
          <button
            type="submit"
            className="p-4 bg-gradient-to-r from-agro-500 to-agro-600 text-white rounded-xl hover:from-agro-600 hover:to-agro-700 transition-all shadow-lg hover:shadow-agro-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading || !input.trim()}
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
          💡 Tip: Ask specific questions about your crops for better assistance
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
          AI can make mistakes. Check important info. <a href="/cookie-preferences" className="text-agro-600 dark:text-agro-400 hover:underline">See Cookie Preferences</a>.
        </p>
      </form>
    </div>
  );
}

export default ChatUI;