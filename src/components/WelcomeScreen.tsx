import React, { useState, useEffect } from 'react';
import { ViewMode } from '../types';
import { AVATAR_IMAGES } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { FileText, Compass, Sparkles, ArrowRight, Check, X, Shield, Code, UserCheck, Heart } from 'lucide-react';

interface WelcomeScreenProps {
  isOpen: boolean;
  onSelectMode: (mode: ViewMode) => void;
  onClose?: () => void;
  currentMode?: ViewMode;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  isOpen,
  onSelectMode,
  onClose,
  currentMode = 'guided',
}) => {
  const [loadingState, setLoadingState] = useState<'initial-loader' | 'welcome-card'>('initial-loader');
  const [hoveredCard, setHoveredCard] = useState<ViewMode | null>(null);

  useEffect(() => {
    if (isOpen) {
      setLoadingState('initial-loader');
      const timer = setTimeout(() => {
        setLoadingState('welcome-card');
      }, 1600);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChooseMode = (mode: ViewMode) => {
    soundFx.playModeSwitch();
    localStorage.setItem('portfolioMode', mode);
    onSelectMode(mode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-md p-4 sm:p-6 transition-all duration-500 animate-fade-in">
      
      {/* Background Soft Particles & Light Lavender Backdrop */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/30 via-slate-900/80 to-teal-900/20 pointer-events-none" />

      {/* Floating Ambient Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#6C63FF]/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00C9A7]/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '1s' }} />

      {/* Phase 1: Initial Page Load Animation (1.5 seconds) */}
      {loadingState === 'initial-loader' ? (
        <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-6 max-w-sm px-6 py-12 rounded-3xl bg-white/95 dark:bg-slate-900/95 border border-purple-100 dark:border-purple-900 shadow-2xl backdrop-blur-xl animate-scale-up">
          
          {/* Animated VB Monogram Mark */}
          <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#6C63FF] to-[#00C9A7] flex items-center justify-center shadow-xl shadow-[#6C63FF]/30">
            <span className="font-poppins font-black text-2xl text-white tracking-widest">
              VB
            </span>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 rounded-full animate-ping" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-bold font-poppins text-slate-900 dark:text-white">
              Varshini Babu
            </h2>
            <p className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
              Building ideas into digital experiences.
            </p>
          </div>

          {/* Elegant Loading Pulse Bar */}
          <div className="w-48 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden relative">
            <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] rounded-full animate-progress" />
          </div>

          <p className="text-[10px] font-mono text-[#6C63FF] uppercase tracking-wider animate-pulse">
            Initializing Portfolio OS...
          </p>
        </div>
      ) : (
        /* Phase 2: Full Glassmorphism Welcome Experience Card */
        <div className="relative z-10 w-full max-w-[720px] rounded-3xl bg-white/95 dark:bg-slate-900/95 border border-white/60 dark:border-slate-800 shadow-2xl backdrop-blur-2xl p-6 sm:p-8 md:p-10 space-y-8 animate-fade-in-up">
          
          {/* Top Bar with Optional Close */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6C63FF]/10 border border-[#6C63FF]/20 text-[#6C63FF] dark:text-purple-300 text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HELLO THERE 👋</span>
            </div>

            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                title="Skip to portfolio"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Main Title Header */}
          <div className="space-y-2 text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-poppins text-slate-900 dark:text-white leading-tight">
              Welcome to my digital world.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-inter">
              I'm <strong className="text-[#6C63FF] font-semibold">Varshini Babu</strong> — a developer and designer who loves turning ideas into meaningful digital experiences.
            </p>
            <p className="text-xs font-inter font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider pt-2">
              How would you like to explore?
            </p>
          </div>

          {/* Experience Selection Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            
            {/* Card 1: Standard Portfolio Mode */}
            <div
              onMouseEnter={() => setHoveredCard('standard')}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleChooseMode('standard')}
              className={`group relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between space-y-4 ${
                hoveredCard === 'standard' || currentMode === 'standard'
                  ? 'bg-slate-50 dark:bg-slate-800/80 border-[#6C63FF] shadow-xl -translate-y-1'
                  : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center transition-transform group-hover:scale-110 group-hover:bg-[#6C63FF]/10 group-hover:text-[#6C63FF]">
                  <FileText className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white group-hover:text-[#6C63FF] transition-colors">
                    Standard Portfolio
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                    Explore my work at your own pace with a clean and professional portfolio experience.
                  </p>
                </div>

                {/* Features List */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#00C9A7]" />
                    <span>Quick navigation & search</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#00C9A7]" />
                    <span>Project case studies & live demos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#00C9A7]" />
                    <span>Printable formal resume view</span>
                  </div>
                </div>
              </div>

              <button className="w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-slate-800 text-white font-poppins font-semibold text-xs flex items-center justify-center gap-2 group-hover:bg-[#6C63FF] transition-colors shadow-xs">
                <span>Enter Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Card 2: Guided Story Mode (RECOMMENDED) */}
            <div
              onMouseEnter={() => setHoveredCard('guided')}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleChooseMode('guided')}
              className={`group relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between space-y-4 ${
                hoveredCard === 'guided' || currentMode === 'guided'
                  ? 'bg-purple-50/80 dark:bg-purple-950/40 border-[#6C63FF] shadow-xl shadow-[#6C63FF]/20 -translate-y-1'
                  : 'bg-white dark:bg-slate-900/60 border-purple-200 dark:border-purple-900/60 hover:border-[#6C63FF]'
              }`}
            >
              {/* Recommended Badge */}
              <div className="absolute -top-3 right-4 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-md flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-300 animate-spin" />
                RECOMMENDED
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/50 text-[#6C63FF] dark:text-purple-300 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:bg-[#6C63FF] group-hover:text-white">
                  <Compass className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white group-hover:text-[#6C63FF] transition-colors">
                    Guided Story
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                    Let me personally guide you through my journey, projects, and creative work.
                  </p>
                </div>

                {/* Features List */}
                <div className="pt-2 border-t border-purple-100 dark:border-purple-900/50 space-y-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#6C63FF]" />
                    <span>Interactive Varshini mascot avatar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#6C63FF]" />
                    <span>Voice narration & story bubbles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#6C63FF]" />
                    <span>Interactive CLI playground & map</span>
                  </div>
                </div>
              </div>

              <button className="w-full py-2.5 px-4 rounded-xl bg-[#6C63FF] hover:bg-[#5b52e0] text-white font-poppins font-semibold text-xs flex items-center justify-center gap-2 shadow-md shadow-[#6C63FF]/30 transition-all">
                <span>Start the Journey</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

          {/* Footer Note */}
          <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 font-inter">
            <span>💡 You can switch modes anytime from the top navigation bar.</span>
            <span className="hidden sm:inline">Kingston IT • B.Tech</span>
          </div>

        </div>
      )}

    </div>
  );
};
