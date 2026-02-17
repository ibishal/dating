import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Sparkles, Lock, Zap } from 'lucide-react';
import { Button } from './Button';
import { NearService } from '../services/nearService';

interface ConnectWalletProps {
  onConnect: (walletId: string) => void;
}

export const ConnectWallet: React.FC<ConnectWalletProps> = ({ onConnect }) => {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const walletId = await NearService.connectWallet();
      onConnect(walletId);
    } catch (e) {
      console.error(e);
      setIsConnecting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-[#F8F9FA] relative overflow-hidden font-sans">
      {/* Abstract Background Shapes */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-200/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center p-8"
      >
        {/* Left Column: Text */}
        <div className="text-left space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                <Sparkles size={16} className="text-purple-600" />
                <span className="text-sm font-semibold text-gray-600">The Future of Connection</span>
            </div>
            
            <h1 className="text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
                Connect <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Anonymously.</span>
            </h1>
            
            <p className="text-xl text-gray-500 leading-relaxed max-w-md">
                Experience dating powered by Zero-Knowledge proofs and the Gemini Nova AI engine. Your data never leaves your wallet.
            </p>

            <div className="flex space-x-4 pt-4">
                <Button 
                    variant="primary" 
                    onClick={handleConnect} 
                    isLoading={isConnecting}
                    className="h-16 px-10 text-lg rounded-2xl"
                >
                    <Wallet className="mr-2" /> Connect Wallet
                </Button>
                <Button 
                    variant="secondary"
                    className="h-16 px-10 text-lg rounded-2xl"
                >
                    Learn More
                </Button>
            </div>

            <div className="flex items-center space-x-8 text-sm font-medium text-gray-400 pt-8">
                <div className="flex items-center space-x-2">
                    <Lock size={16} /> <span>ZK-Private</span>
                </div>
                <div className="flex items-center space-x-2">
                    <Zap size={16} /> <span>NEAR Protocol</span>
                </div>
            </div>
        </div>

        {/* Right Column: Visual Widget */}
        <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-100 to-blue-50 rounded-[3rem] transform rotate-3 scale-105 opacity-50"></div>
            <div className="bg-white rounded-[3rem] p-8 shadow-float border border-white/50 relative overflow-hidden aspect-square flex flex-col items-center justify-center">
                <div className="w-32 h-32 bg-gray-50 rounded-full mb-6 shadow-inner-soft flex items-center justify-center text-6xl">
                    👻
                </div>
                <div className="w-48 h-4 bg-gray-100 rounded-full mb-3"></div>
                <div className="w-32 h-4 bg-gray-100 rounded-full mb-8"></div>
                
                <div className="grid grid-cols-2 gap-4 w-full px-8">
                    <div className="h-24 bg-purple-50 rounded-2xl"></div>
                    <div className="h-24 bg-blue-50 rounded-2xl"></div>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
};