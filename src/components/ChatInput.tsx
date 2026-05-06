import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Mic, MicOff, Paperclip, ChevronRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [input, setInput] = React.useState('');
  const [isRecording, setIsRecording] = React.useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const toggleRecording = () => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      // @ts-ignore
      window.recognition?.stop();
    } else {
      setIsRecording(true);
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => prev + ' ' + transcript);
        setIsRecording(false);
      };

      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);

      recognition.start();
      (window as any).recognition = recognition;
    }
  };

  return (
    <div className="px-6 pb-4 pt-0">
      <div className="max-w-4xl mx-auto relative">
        <form onSubmit={handleSubmit} className="relative flex items-end">
          <div className="absolute left-4 bottom-3 flex gap-3 z-10">
            <button 
              type="button"
              className="p-1 text-white/40 hover:text-white transition-opacity"
            >
              <Paperclip size={20} />
            </button>
            <button
              type="button"
              onClick={toggleRecording}
              className={cn(
                "p-1 transition-all",
                isRecording ? "text-red-400 animate-pulse" : "text-white/40 hover:text-white"
              )}
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
          </div>

          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Ether AI..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-24 pr-16 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 backdrop-blur-xl transition-all resize-none max-h-[200px] leading-relaxed"
          />

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={cn(
              "absolute right-3 bottom-2.5 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg",
              input.trim() && !isLoading
                ? "bg-indigo-500 hover:bg-indigo-400 text-white shadow-indigo-500/20 active:scale-95"
                : "bg-white/5 text-white/20 cursor-not-allowed"
            )}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Send size={18} />
            )}
          </button>
        </form>
        <p className="text-center text-[10px] opacity-20 mt-2 font-medium tracking-tight">AI can make mistakes. Verify important info.</p>
      </div>
    </div>
  );
};
