import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, User } from 'lucide-react';
import { Button } from './Button';
import { UserProfile } from '../types';
import { NovaService } from '../services/novaService';
import { MOCK_INTERESTS, AVATAR_BASE_URL } from '../constants';
import { NearService } from '../services/nearService';

interface CreateProfileProps {
  walletId: string;
  onProfileCreated: (profile: UserProfile) => void;
}

export const CreateProfile: React.FC<CreateProfileProps> = ({ walletId, onProfileCreated }) => {
  const [pseudoName, setPseudoName] = useState('');
  const [bio, setBio] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      if (selectedInterests.length < 5) {
        setSelectedInterests([...selectedInterests, interest]);
      }
    }
  };

  const handleGenerateBio = async () => {
    if (selectedInterests.length === 0) return;
    setIsGeneratingBio(true);
    const newBio = await NovaService.generateBio(selectedInterests);
    setBio(newBio);
    setIsGeneratingBio(false);
  };

  const handleSave = async () => {
    if (!pseudoName || !bio || selectedInterests.length === 0) return;
    
    setIsSaving(true);
    const newProfile: UserProfile = {
      id: walletId,
      walletId,
      pseudoName,
      bio,
      interests: selectedInterests,
      avatarSeed: walletId,
      isPremium: false
    };

    await NearService.saveProfile(newProfile);
    setIsSaving(false);
    onProfileCreated(newProfile);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] p-6 flex flex-col items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white rounded-[2.5rem] shadow-float p-8 overflow-hidden relative"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-200 via-pink-200 to-blue-200"></div>

        <div className="flex items-center space-x-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 p-1 overflow-hidden shadow-inner-soft">
            <img 
              src={`${AVATAR_BASE_URL}${walletId}`} 
              alt="Avatar" 
              className="w-full h-full rounded-xl"
            />
          </div>
          <div>
            <h2 className="text-xl font-bold text-ghost-text">Profile</h2>
            <p className="text-xs text-gray-400 font-mono bg-gray-100 px-2 py-1 rounded-md inline-block">{walletId}</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Name Input */}
          <div className="space-y-2 group">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Alias</label>
            <div className="relative">
                <input 
                type="text" 
                value={pseudoName}
                onChange={(e) => setPseudoName(e.target.value)}
                className="w-full bg-gray-50 border-none rounded-2xl p-4 text-ghost-text focus:ring-2 focus:ring-black/5 transition-all outline-none placeholder-gray-300 font-medium"
                placeholder="Choose a name..."
                />
            </div>
          </div>

          {/* Interests */}
          <div className="space-y-3">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider ml-1">Interests</label>
            <div className="flex flex-wrap gap-2">
              {MOCK_INTERESTS.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                    selectedInterests.includes(interest)
                      ? 'bg-black text-white shadow-lg scale-105'
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Bio Section */}
          <div className="space-y-2 relative">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Bio</label>
              <button 
                onClick={handleGenerateBio}
                disabled={isGeneratingBio || selectedInterests.length === 0}
                className="text-xs font-bold text-purple-600 hover:text-purple-700 flex items-center bg-purple-50 px-3 py-1 rounded-full transition-colors disabled:opacity-50"
              >
                <Sparkles size={12} className="mr-1" />
                {isGeneratingBio ? 'Magic...' : 'Auto-Generate'}
              </button>
            </div>
            <textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full h-28 bg-gray-50 border-none rounded-2xl p-4 text-ghost-text focus:ring-2 focus:ring-black/5 transition-all outline-none resize-none placeholder-gray-300 text-sm leading-relaxed"
              placeholder="What makes you, you?"
            />
          </div>

          <div className="pt-4">
            <Button 
                onClick={handleSave} 
                isLoading={isSaving}
                className="w-full h-14 rounded-2xl text-base"
                disabled={!pseudoName || !bio || selectedInterests.length === 0}
            >
                Complete Profile <ArrowRight className="ml-2" size={16} />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};