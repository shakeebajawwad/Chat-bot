import React from 'react';
import { motion } from 'motion/react';
import { LogIn, User } from 'lucide-react';

interface NavbarProps {
  onLogin: () => void;
  onEnterApp: () => void;
  isLoggedIn: boolean;
  userEmail: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({ onLogin, onEnterApp, isLoggedIn, userEmail }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-20 z-[100] border-b border-white/5 backdrop-blur-xl bg-black/20">
      <div className="container mx-auto h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg">
              <span className="font-bold text-white text-sm">E</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Ether AI</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/50">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">About</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
                <User size={16} className="text-white/40" />
                <span className="text-xs text-white/60">{userEmail?.split('@')[0]}</span>
              </div>
              <button
                onClick={onEnterApp}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20"
              >
                Go to App
              </button>
            </>
          ) : (
            <button
              onClick={onLogin}
              className="px-6 py-2.5 glass md:bg-white md:text-black hover:bg-white/90 text-white rounded-xl text-sm font-bold transition-all flex items-center gap-2"
            >
              <LogIn size={16} />
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
