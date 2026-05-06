import React from 'react';
import { motion } from 'motion/react';
import { Plus, MessageSquare, Trash2, LogOut, ChevronLeft, ChevronRight, Settings } from 'lucide-react';
import { ChatSession } from '../types';
import { format } from 'date-fns';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
  onLogout: () => void;
  isCollapsed: boolean;
  setIsCollapsed: (coll: boolean) => void;
  userEmail: string | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onLogout,
  isCollapsed,
  setIsCollapsed,
  userEmail
}) => {
  return (
    <motion.div
      initial={false}
      animate={{ width: isCollapsed ? 80 : 288 }}
      className="h-full backdrop-blur-2xl bg-white/5 border-r border-white/10 flex flex-col relative z-50 p-6"
    >
      <div className="flex items-center gap-3 mb-10 px-2 overflow-hidden">
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="font-bold text-white leading-none">E</span>
            </div>
            <span className="font-bold text-xl tracking-tight">Ether AI</span>
          </motion.div>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            "p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-colors",
            isCollapsed && "mx-auto"
          )}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="mb-8">
        <button
          onClick={onNewChat}
          className={cn(
            "w-full flex items-center gap-3 p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300 shadow-sm",
            isCollapsed && "justify-center"
          )}
        >
          <Plus size={20} className="opacity-70" />
          {!isCollapsed && <span className="text-sm font-medium">New Conversation</span>}
        </button>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto scrollbar-hide">
        {!isCollapsed && (
          <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-4 px-2">
            Recent Chats
          </p>
        )}
        {sessions.map((session) => (
          <div
            key={session.id}
            className={cn(
              "group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 cursor-pointer",
              currentSessionId === session.id 
                ? "bg-white/10 border border-white/20" 
                : "hover:bg-white/5 text-white/60 border border-transparent",
              isCollapsed && "justify-center"
            )}
            onClick={() => onSelectSession(session.id)}
          >
            {currentSessionId === session.id ? (
              <div className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
            ) : (
              <div className="w-2 h-2 rounded-full bg-white/20 shrink-0" />
            )}
            
            {!isCollapsed && (
              <>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate opacity-90">{session.title}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(session.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/20 hover:text-red-400 rounded-md transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10 space-y-4">
        <div className={cn(
          "flex items-center gap-3 px-2",
          isCollapsed ? "justify-center" : ""
        )}>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[10px] border border-white/10 shrink-0">
            {userEmail?.substring(0, 2).toUpperCase()}
          </div>
          {!isCollapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium truncate">{userEmail?.split('@')[0]}</p>
              <p className="text-[10px] opacity-40 uppercase tracking-tighter">Ether AI Tier 1</p>
            </div>
          )}
          {!isCollapsed && (
             <div className="flex gap-1">
               <button className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors">
                 <Settings size={16} />
               </button>
               <button
                 onClick={onLogout}
                 className="p-1.5 hover:bg-red-500/20 rounded-lg text-white/40 hover:text-red-400 transition-colors"
               >
                 <LogOut size={16} />
               </button>
             </div>
           )}
        </div>
        {isCollapsed && (
          <button
            onClick={onLogout}
            className="w-full flex justify-center p-2 hover:bg-red-500/20 rounded-lg text-white/40 hover:text-red-400 transition-colors"
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </motion.div>
  );
};
