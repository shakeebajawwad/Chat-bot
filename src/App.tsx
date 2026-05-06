import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, User, Github, Maximize2, LogIn } from 'lucide-react';
import { useAuth } from './hooks/useAuth';
import { useChat } from './hooks/useChat';
import { Sidebar } from './components/Sidebar';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { SuggestedPrompts } from './components/SuggestedPrompts';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { ViewState } from './types';

export default function App() {
  const { user, loading: authLoading, loginWithGoogle, logout } = useAuth();
  const { 
    sessions, 
    currentSessionId, 
    setCurrentSessionId, 
    messages, 
    sendMessage, 
    createNewChat, 
    deleteSession,
    isLoading: chatLoading,
    isInitializing
  } = useChat(user?.uid);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [viewState, setViewState] = useState<ViewState>('landing');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // If user is already on chat session, ensure we are in chat view
  useEffect(() => {
    if (currentSessionId) {
      setViewState('chat');
    }
  }, [currentSessionId]);

  if (authLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#0a0c14]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin" />
          <span className="text-white/40 text-sm font-mono tracking-widest uppercase">Initializing Ether</span>
        </div>
      </div>
    );
  }

  if (viewState === 'landing') {
    return (
      <div className="min-h-screen w-full flex flex-col bg-[#0a0c14] overflow-x-hidden text-slate-100 font-sans relative">
        {/* Background Mesh */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px]" />
          <div className="absolute top-[40%] right-[10%] w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-[20%] w-[800px] h-[800px] bg-fuchsia-600/5 rounded-full blur-[180px]" />
        </div>

        <Navbar 
          onLogin={loginWithGoogle} 
          onEnterApp={() => setViewState('chat')}
          isLoggedIn={!!user}
          userEmail={user?.email || null}
        />
        
        <LandingPage onStart={() => {
          if (!user) {
            loginWithGoogle();
          } else {
            setViewState('chat');
          }
        }} />
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex bg-[#0a0c14] overflow-hidden text-slate-100 font-sans">
      <Sidebar 
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={setCurrentSessionId}
        onNewChat={createNewChat}
        onDeleteSession={deleteSession}
        onLogout={logout}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        userEmail={user?.email || null}
      />

      <main className="flex-1 flex flex-col relative h-full">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[160px]" />
          <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-cyan-500/20 rounded-full blur-[100px]" />
        </div>

        {/* Header */}
        <header className="h-16 flex items-center justify-between px-8 relative z-10 border-b border-white/5 backdrop-blur-md">
          <div className="flex flex-col">
            <h2 className="text-sm font-semibold text-white/90">
              {currentSessionId ? sessions.find(s => s.id === currentSessionId)?.title : 'New Conversation'}
            </h2>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
              <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider">Ether Omni Active</span>
            </div>
          </div>
          <div className="flex gap-4">
             <button className="p-2 hover:bg-white/5 rounded-lg border border-transparent hover:border-white/10 text-white/40 hover:text-white transition-all">
               <Maximize2 size={18} />
             </button>
             <button 
               onClick={() => setViewState('landing')}
               className="px-3 py-1.5 rounded-lg glass border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all"
             >
               Exit Workspace
             </button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto px-6 pt-8 pb-4 relative z-10 scrollbar-hide">
          <div className="max-w-4xl mx-auto">
            {messages.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col items-center justify-center pt-20"
              >
                <div className="w-24 h-24 rounded-[40px] bg-white/5 flex items-center justify-center mb-10 relative border border-white/10">
                  <div className="absolute inset-0 bg-indigo-500/10 blur-2xl rounded-full" />
                  <Sparkles size={48} className="text-cyan-400 relative" />
                </div>
                <h3 className="text-3xl font-bold mb-4 tracking-tight">How can I assist you?</h3>
                <p className="text-white/40 max-w-md text-center leading-relaxed">
                  Ether is your dedicated AI companion for reasoning, creativity, and deep insights.
                </p>
                <SuggestedPrompts onSelect={sendMessage} />
              </motion.div>
            ) : (
              <div className="space-y-4">
                {messages.map((m) => (
                  <ChatMessage key={m.id} message={m} />
                ))}
                {chatLoading && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-4 px-12 items-center"
                  >
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-cyan-400/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-cyan-400/70 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                    </div>
                    <span className="text-[11px] opacity-40 italic">Ether is thinking...</span>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="relative z-10">
          <ChatInput onSend={sendMessage} isLoading={chatLoading} />
        </div>
      </main>
    </div>
  );
}
