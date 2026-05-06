import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Message, Role } from '../types';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';
import { Copy, Check, User, Sparkles } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const [copied, setCopied] = React.useState(false);
  const isAi = message.role === Role.AI;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        "flex w-full mb-6 gap-4",
        isAi ? "flex-row" : "flex-row-reverse"
      )}
    >
      {isAi && (
        <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
          <Sparkles size={16} className="text-cyan-400" />
        </div>
      )}

      <div className={cn(
        "max-w-[80%] flex flex-col gap-2",
        isAi ? "items-start" : "items-end"
      )}>
        <div className={cn(
          "p-5 rounded-2xl relative group backdrop-blur-md transition-all duration-300",
          isAi 
            ? "bg-white/5 border border-white/10 rounded-tl-none" 
            : "bg-indigo-500/20 border border-indigo-400/30 rounded-tr-none text-indigo-50"
        )}>
          <div className="prose prose-invert max-w-none text-sm leading-relaxed overflow-hidden">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
          
          <div className="mt-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={copyToClipboard}
              className={cn(
                "flex items-center gap-1.5 text-[10px] bg-white/5 px-2 py-1 rounded-md hover:bg-white/10 transition-colors border border-white/10",
                copied && "text-green-400 border-green-500/30"
              )}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
        
        <span className="text-[9px] opacity-40 font-medium px-1">
          {format(message.timestamp, 'HH:mm')}
        </span>
      </div>
    </motion.div>
  );
};
