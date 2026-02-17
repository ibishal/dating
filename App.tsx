import React, { useState, useEffect } from 'react';
import { ConnectWallet } from './components/ConnectWallet';
import { CreateProfile } from './components/CreateProfile';
import { Discover } from './components/Discover';
import { Chat } from './components/Chat';
import { Sidebar } from './components/Sidebar';
import { NearService } from './services/nearService';
import { AppView, MatchCandidate, UserProfile } from './types';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.LANDING);
  const [walletId, setWalletId] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [currentMatch, setCurrentMatch] = useState<MatchCandidate | null>(null);

  // Check for existing session
  useEffect(() => {
    const profile = NearService.getProfile();
    if (profile) {
      setUserProfile(profile);
      setWalletId(profile.walletId);
      setView(AppView.DISCOVER);
    }
  }, []);

  const handleConnect = (id: string) => {
    setWalletId(id);
    const profile = NearService.getProfile();
    if (profile) {
      setUserProfile(profile);
      setView(AppView.DISCOVER);
    } else {
      setView(AppView.CREATE_PROFILE);
    }
  };

  const handleProfileCreated = (profile: UserProfile) => {
    setUserProfile(profile);
    setView(AppView.DISCOVER);
  };

  const handleMatch = (candidate: MatchCandidate) => {
    if (Math.random() > 0.5) { 
      setCurrentMatch(candidate);
      setView(AppView.CHAT);
    }
  };

  const handleLogout = () => {
    NearService.disconnect();
    setUserProfile(null);
    setWalletId(null);
    setView(AppView.LANDING);
  };

  // Render Main Content Area
  const renderMainContent = () => {
    return (
        <AnimatePresence mode="wait">
            {view === AppView.DISCOVER && userProfile && (
                <motion.div 
                    key="discover"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full w-full"
                >
                    <Discover currentUser={userProfile} onMatch={handleMatch} />
                </motion.div>
            )}
            {view === AppView.CHAT && userProfile && currentMatch && (
                <motion.div 
                    key="chat"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full w-full"
                >
                    <Chat 
                        match={currentMatch} 
                        user={userProfile} 
                        onBack={() => setView(AppView.DISCOVER)} 
                    />
                </motion.div>
            )}
             {/* Empty State for Chat if no match selected but view is Chat */}
             {view === AppView.CHAT && !currentMatch && (
                <div className="h-full flex items-center justify-center text-gray-400">
                    <p>Select a match to start chatting</p>
                </div>
            )}
        </AnimatePresence>
    );
  };

  if (view === AppView.LANDING) {
      return <ConnectWallet onConnect={handleConnect} />;
  }

  if (view === AppView.CREATE_PROFILE && walletId) {
      return <CreateProfile walletId={walletId} onProfileCreated={handleProfileCreated} />;
  }

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex items-center justify-center p-4 md:p-8 font-sans text-gray-900">
      {/* App Container - Floating Widget Style */}
      <div className="w-full max-w-[1200px] h-[85vh] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex border border-white/50 relative">
        
        {/* Left Sidebar - 350px fixed */}
        {userProfile && (
            <div className="w-[320px] md:w-[350px] shrink-0 h-full hidden md:block">
                <Sidebar 
                    userProfile={userProfile} 
                    currentView={view} 
                    onChangeView={setView}
                    onLogout={handleLogout}
                />
            </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 h-full bg-white relative">
            {/* Soft decorative blob in background of main area */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-gray-50 to-transparent rounded-bl-[500px] pointer-events-none opacity-50"></div>
            
            {renderMainContent()}
        </div>

      </div>
    </div>
  );
};

export default App;