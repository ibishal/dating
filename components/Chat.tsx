import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUp, MoreHorizontal } from 'lucide-react';
import { MatchCandidate, ChatMessage, UserProfile } from '../types';
import { AVATAR_BASE_URL } from '../constants';
import { NovaService } from '../services/novaService';

interface ChatProps {
  match: MatchCandidate;
  user: UserProfile;
  onBack: () => void;
}

export const Chat: React.FC<ChatProps> = ({ match, user, onBack }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset messages when match changes
    setMessages([]);
    
    const initChat = async () => {
        setTimeout(() => {
          setMessages([{
            id: 'init',
            senderId: match.id,
            text: `Matched! I see you like ${match.interests[0]} too.`,
            timestamp: Date.now()
          }]);
        }, 600);
    };
    initChat();
  }, [match]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: user.id,
      text: inputText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    const history = messages.map(m => `${m.senderId === user.id ? 'Me' : 'Them'}: ${m.text}`);
    const replyText = await NovaService.simulateChatReply(history, newMsg.text);

    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        senderId: match.id,
        text: replyText,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, replyMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="h-24 px-8 flex items-center justify-between border-b border-gray-50 bg-white z-20">
        <div className="flex items-center">
            {/* Show Back button only on small screens (handled by parent logic typically, but here we can hide via CSS if needed, or keeping it for functionality flow) */}
            <button onClick={onBack} className="md:hidden mr-4 w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-700">
                <ArrowLeft size={18} />
            </button>
            
            <div className="flex items-center space-x-4">
                <div className="relative">
                    <img 
                    src={`${AVATAR_BASE_URL}${match.avatarSeed}`} 
                    alt="Avatar" 
                    className="w-12 h-12 rounded-full bg-gray-100 border-2 border-white shadow-soft" 
                    />
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 text-lg leading-none mb-1">{match.pseudoName}</h3>
                    <div className="flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Nova Connected</span>
                    </div>
                </div>
            </div>
        </div>
        <button className="text-gray-300 hover:text-gray-600 transition-colors p-2 hover:bg-gray-50 rounded-full">
            <MoreHorizontal size={24} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-gray-50/30">
        {messages.map((msg, i) => {
          const isMe = msg.senderId === user.id;
          return (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[70%] px-6 py-4 text-[15px] leading-relaxed shadow-sm font-medium ${
                  isMe 
                    ? 'bg-black text-white rounded-[2rem] rounded-tr-sm' 
                    : 'bg-white text-gray-800 rounded-[2rem] rounded-tl-sm'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          );
        })}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-white px-6 py-4 rounded-[2rem] rounded-tl-sm shadow-sm flex space-x-1.5 items-center">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-8 bg-white">
        <div className="bg-gray-50 rounded-[2rem] p-2 shadow-inner-soft flex items-end transition-shadow focus-within:ring-2 focus-within:ring-black/5">
          <textarea 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                }
            }}
            placeholder="Type your message..."
            className="flex-1 bg-transparent border-none outline-none text-gray-800 placeholder-gray-400 px-6 py-4 min-h-[60px] max-h-[140px] resize-none text-base font-medium"
            rows={1}
          />
          <button 
            onClick={handleSend}
            disabled={!inputText.trim()}
            className="w-14 h-14 rounded-full bg-white hover:bg-black hover:text-white text-black shadow-soft flex items-center justify-center transition-all disabled:opacity-50 disabled:hover:bg-white disabled:hover:text-black mb-1 mr-1"
          >
            <ArrowUp size={24} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
};