import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Brain, Zap, Shield, Globe, Cpu, ArrowRight } from 'lucide-react';

const features = [
  {
    title: "Quantum Reasoning",
    description: "Multi-modal analysis powered by the latest Gemini architecture for deep logical insights.",
    icon: <Brain className="text-cyan-400" size={24} />,
    gradient: "from-cyan-500/20 to-blue-500/20"
  },
  {
    title: "Flash Intelligence",
    description: "Sub-second response times with Ether's optimized neural processing engine.",
    icon: <Zap className="text-amber-400" size={24} />,
    gradient: "from-amber-500/20 to-orange-500/20"
  },
  {
    title: "Secure Sanctuary",
    description: "Enterprise-grade encryption and isolated data environments for total privacy.",
    icon: <Shield className="text-emerald-400" size={24} />,
    gradient: "from-emerald-500/20 to-teal-500/20"
  }
];

export const LandingPage: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-hide pt-20">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-[10px] font-bold uppercase tracking-widest text-cyan-400 mb-8">
            <Sparkles size={12} />
            The Future of Intelligence is Here
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-8">
            Intuitive. Pure. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 animate-gradient">
              Intelligent.
            </span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed">
            Ether is a sophisticated AI companion designed for minds that seek clarity. Experience conversation stripped of noise, focused entirely on insight.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onStart}
              className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg transition-all duration-300 shadow-[0_0_40px_rgba(79,70,229,0.3)] hover:scale-105 active:scale-95 group flex items-center gap-2"
            >
              Enter Workspace
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-10 py-5 glass hover:bg-white/10 text-white rounded-2xl font-bold text-lg transition-all border border-white/10">
              View Features
            </button>
          </div>
        </motion.div>

        {/* Decorative Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-4xl opacity-50 blur-[100px] pointer-events-none">
          <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-600/30 rounded-full" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-fuchsia-600/20 rounded-full" />
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-6 py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className={`p-8 rounded-[32px] glass border border-white/10 relative overflow-hidden group hover:border-white/20 transition-all cursor-default`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center mb-6 border border-white/10">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/40 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 border-t border-white/5 opacity-30">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-12 grayscale">
          <div className="flex items-center gap-2 font-bold text-xl"><Globe size={24} /> NEXUS</div>
          <div className="flex items-center gap-2 font-bold text-xl"><Cpu size={24} /> CORE TECH</div>
          <div className="flex items-center gap-2 font-bold text-xl">VORTEX</div>
          <div className="flex items-center gap-2 font-bold text-xl">ELEMENT</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 pt-20 pb-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg">
                <span className="font-bold text-white text-xl">E</span>
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">Ether AI</span>
            </div>
            <p className="text-white/30 max-w-sm mb-8">
              Aura's most sophisticated companion. Built for individuals who never settle for generic.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Features</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Workspace</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">API</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Pricing</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors">Contact</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/20 font-mono uppercase tracking-widest">
          <span>&copy; 2026 ETHER AI LABORATORIES</span>
          <div className="flex gap-8">
            <span>UNMATCHED QUALITY</span>
            <span>SECURE BY DESIGN</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
