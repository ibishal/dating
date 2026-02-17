import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { X, Heart, Sparkles } from 'lucide-react';
import { MatchCandidate, UserProfile, AiAnalysisResult } from '../types';
import { MOCK_CANDIDATES, AVATAR_BASE_URL } from '../constants';
import { NovaService } from '../services/novaService';
import { Button } from './Button';

interface DiscoverProps {
  currentUser: UserProfile;
  onMatch: (candidate: MatchCandidate) => void;
}

export const Discover: React.FC<DiscoverProps> = ({ currentUser, onMatch }) => {
  const [candidates, setCandidates] = useState<MatchCandidate[]>(MOCK_CANDIDATES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [analysis, setAnalysis] = useState<AiAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const controls = useAnimation();

  const currentCandidate = candidates[currentIndex];

  useEffect(() => {
    setAnalysis(null); 
    controls.start({ opacity: 1, y: 0, scale: 1 });
  }, [currentIndex, controls]);

  const handleSwipe = async (direction: 'left' | 'right') => {
    await controls.start({
      x: direction === 'left' ? -300 : 300,
      opacity: 0,
      rotate: direction === 'left' ? -10 : 10,
      transition: { duration: 0.4, ease: [0.32, 0.72, 0, 1] }
    });

    if (direction === 'right') {
      onMatch(currentCandidate);
    }

    setTimeout(() => {
      controls.set({ x: 0, rotate: 0 });
      if (currentIndex < candidates.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setCurrentIndex(0);
      }
    }, 400);
  };

  const handleAnalyze = async () => {
    if (!currentCandidate) return;
    setIsAnalyzing(true);
    const result = await NovaService.analyzeCompatibility(currentUser, currentCandidate);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  if (!currentCandidate) return (
    <div className="flex-1 h-full flex flex-col items-center justify-center text-ghost-subtext">
        <div className="w-20 h-20 bg-gray-50 rounded-full shadow-soft flex items-center justify-center mb-6">
            <Sparkles className="text-gray-300 w-8 h-8" />
        </div>
        <p className="font-medium text-lg">All caught up</p>
        <p className="text-sm text-gray-400 mt-2">Check back later for more ghosts.</p>
    </div>
  );

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 w-full relative">
      <AnimatePresence>
        <motion.div
          key={currentCandidate.id}
          animate={controls}
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(e, { offset }) => {
            if (offset.x > 100) handleSwipe('right');
            else if (offset.x < -100) handleSwipe('left');
          }}
          className="w-full max-w-md bg-white rounded-[3rem] shadow-float relative flex flex-col h-[700px] overflow-hidden border border-gray-100"
        >
          {/* Avatar Area */}
          <div className="relative h-[50%] bg-gray-50 flex items-center justify-center overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5"></div>
             {/* Decorative Grid */}
             <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
             
             <img 
              src={`${AVATAR_BASE_URL}${currentCandidate.avatarSeed}`} 
              alt="Avatar" 
              className="w-64 h-64 drop-shadow-2xl transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Status Indicator */}
            <div className="absolute top-8 right-8 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-bold text-gray-800">Online</span>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-10 flex flex-col relative z-10 -mt-12 bg-white rounded-[3rem] shadow-[0_-20px_60px_-15px_rgba(0,0,0,0.1)]">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-4xl font-bold text-gray-900 tracking-tight mb-2">{currentCandidate.pseudoName}</h3>
                <div className="flex flex-wrap gap-2">
                    {currentCandidate.interests.slice(0, 3).map(int => (
                    <span key={int} className="text-xs font-semibold px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full">
                        {int}
                    </span>
                    ))}
                </div>
              </div>
            </div>
            
            <p className="text-gray-500 text-base leading-relaxed mt-6 font-medium line-clamp-3">
              {currentCandidate.bio}
            </p>

            {/* AI Analysis Pill */}
            <div className="mt-auto pt-6">
              {!analysis ? (
                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full py-5 rounded-2xl bg-gray-50 text-gray-500 text-sm font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2 group"
                >
                    {isAnalyzing ? <div className="animate-spin w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full"/> : <Sparkles size={18} className="group-hover:text-purple-500 transition-colors" />}
                    <span className="group-hover:text-gray-800 transition-colors">{isAnalyzing ? 'Nova is calculating...' : 'Ask Nova for Compatibility'}</span>
                </button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-purple-50 to-blue-50 p-5 rounded-2xl border border-purple-100"
                >
                  <div className="flex items-center justify-between mb-2">
                     <span className="text-xs font-bold text-purple-900 uppercase tracking-wider">Analysis Complete</span>
                     <span className="text-xl font-black text-purple-900">{analysis.score}%</span>
                  </div>
                  <p className="text-purple-800/80 text-sm leading-relaxed font-medium">"{analysis.icebreaker}"</p>
                </motion.div>
              )}
            </div>
          </div>

          {/* Floating Action Bar */}
          <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-8">
             <Button variant="icon" onClick={() => handleSwipe('left')} className="bg-white text-gray-400 hover:text-red-500 hover:border-red-100 w-16 h-16">
               <X size={28} />
             </Button>
             <Button variant="icon" onClick={() => handleSwipe('right')} className="bg-black text-white hover:bg-gray-900 border-transparent shadow-xl hover:shadow-2xl w-16 h-16">
               <Heart size={28} fill="currentColor" />
             </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};