import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, Brain, Lightbulb } from 'lucide-react';

const prompts = [
  { text: "What's the philosophy behind glassmorphism?", icon: <Sparkles size={16} /> },
  { text: "Help me write an elegant poem about the stars.", icon: <Brain size={16} /> },
  { text: "How can I improve my productivity today?", icon: <Zap size={16} /> },
  { text: "Explain quantum entanglement like I'm five.", icon: <Lightbulb size={16} /> }
];

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

export const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ onSelect }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mt-8">
      {prompts.map((prompt, idx) => (
        <motion.button
          key={idx}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
          onClick={() => onSelect(prompt.text)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full glass border border-white/10 hover:border-white/30 text-xs font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all"
        >
          {prompt.icon}
          {prompt.text}
        </motion.button>
      ))}
    </div>
  );
};
