import React from 'react';
import { motion } from 'framer-motion';
import { Search, MessageCircle, LogOut, MoreHorizontal, Sparkles } from 'lucide-react';
import { UserProfile, AppView } from '../types';
import { AVATAR_BASE_URL, MOCK_MATCHES } from '../constants';
import { NearService } from '../services/nearService';

interface SidebarProps {
  userProfile: UserProfile;
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  userProfile, 
  currentView, 
  onChangeView, 
  onLogout 
}) => {
  return (
    <div className="h-full flex flex-col bg-gray-50/50 border-r border-white/50 relative">
      {/* Profile Header */}
      <div className="p-6 pb-2">
        <div className="flex items-center justify-between mb-6">
           <div className="flex items-center space-x-3 bg-white p-2 pr-4 rounded-full shadow-sm border border-gray-100">
             <img 
               src={`${AVATAR_BASE_URL}${userProfile.avatarSeed}`} 
               alt="Profile" 
               className="w-10 h-10 rounded-full bg-gray-100"
             />
             <div className="flex flex-col">
               <span className="text-sm font-bold text-gray-900">{userProfile.pseudoName}</span>
               <div className="flex items-center space-x-1">
                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                 <span className="text-[10px] text-gray-400 font-medium">Online</span>
               </div>
             </div>
           </div>
           
           <button 
             onClick={onLogout}
             className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors shadow-sm"
           >
             <LogOut size={18} />
           </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-gray-200/50 p-1 rounded-2xl">
          <button
            onClick={() => onChangeView(AppView.DISCOVER)}
            className={`flex items-center justify-center py-2.5 rounded-xl text-sm font-semibold transition-all ${
              currentView === AppView.DISCOVER 
                ? 'bg-white text-black shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Sparkles size={16} className="mr-2" />
            Discover
          </button>
          <button
            onClick={() => onChangeView(AppView.CHAT)}
            className={`flex items-center justify-center py-2.5 rounded-xl text-sm font-semibold transition-all ${
              currentView === AppView.CHAT 
                ? 'bg-white text-black shadow-sm' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <MessageCircle size={16} className="mr-2" />
            Chats
          </button>
        </div>
      </div>

      {/* Match List / Search */}
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
        <div className="px-2 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search matches..." 
              className="w-full bg-white border-none rounded-2xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-black/5 outline-none placeholder-gray-400 shadow-sm"
            />
          </div>
        </div>

        <div className="px-2 pt-2 pb-1 text-xs font-bold text-gray-400 uppercase tracking-wider">
          Recent Matches
        </div>

        {MOCK_MATCHES.map((match) => (
          <motion.button
            key={match.id}
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255, 0.8)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center p-3 rounded-2xl transition-colors text-left group"
          >
            <div className="relative mr-3">
              <img 
                src={`${AVATAR_BASE_URL}${match.avatarSeed}`} 
                className="w-12 h-12 rounded-full bg-white shadow-sm" 
                alt={match.pseudoName}
              />
              {match.isOnline && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-50 rounded-full"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-0.5">
                <span className="text-sm font-bold text-gray-900 truncate">{match.pseudoName}</span>
                <span className="text-[10px] text-gray-400">2m</span>
              </div>
              <p className="text-xs text-gray-500 truncate group-hover:text-gray-700">
                {match.lastMessage}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
      
      {/* Bottom fade for scroll */}
      <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none"></div>
    </div>
  );
};