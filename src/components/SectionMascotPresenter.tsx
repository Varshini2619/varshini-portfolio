import React, { useState, useEffect } from 'react';
import { MASCOT_BIBLE, AVATAR_IMAGES } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { Volume2, VolumeX, Sparkles, MessageSquare, Play, Pause, ChevronRight, User, RefreshCw, Layers } from 'lucide-react';

interface SectionMascotPresenterProps {
  sectionId: 'hero' | 'about' | 'skills' | 'halopath' | 'fullstack' | 'uiux' | 'logos' | 'achievements' | 'contact';
  sectionTitle: string;
  defaultPose?: 'standing' | 'laptop' | 'pointing';
}

export const SectionMascotPresenter: React.FC<SectionMascotPresenterProps> = ({
  sectionId,
  sectionTitle,
  defaultPose = 'standing',
}) => {
  const [pose, setPose] = useState<'standing' | 'laptop' | 'pointing'>(defaultPose);
  const [expression, setExpression] = useState<'gentle' | 'talking' | 'excited' | 'thinking' | 'proud'>('gentle');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [customDialogue, setCustomDialogue] = useState<string | null>(null);

  const officialDialogue = MASCOT_BIBLE.characterDialogues[sectionId] || MASCOT_BIBLE.characterDialogues.hero;
  const currentText = customDialogue || officialDialogue;

  // Web Speech Synthesis handler
  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      alert("Web Speech API is not supported in this browser mode.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setExpression('gentle');
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentText);
    utterance.rate = speechRate;
    utterance.pitch = 1.1; // Friendly warm pitch

    // Try finding a natural female voice if available
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(
      (v) => v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('Natural'))
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setExpression('talking');
      soundFx.playChime();
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setExpression('gentle');
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setExpression('gentle');
    };

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const getMascotImage = () => {
    if (pose === 'laptop') return AVATAR_IMAGES.mascotLaptop;
    if (pose === 'pointing') return AVATAR_IMAGES.mascotPointing;
    return AVATAR_IMAGES.mascotStanding;
  };

  return (
    <div className="mb-8 p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-purple-500/10 via-teal-500/10 to-indigo-500/10 border-2 border-purple-200 dark:border-purple-900/60 shadow-lg relative overflow-hidden group">
      
      {/* Background Subtle Gradient Accents */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#6C63FF]/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        
        {/* Mascot Avatar Preview Box with Outfit & Pose Indicator */}
        <div className="relative shrink-0 text-center">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#6C63FF] shadow-md bg-white dark:bg-slate-900 relative group/avatar">
            <img
              src={getMascotImage()}
              alt="Varshini Mascot Guide"
              className={`w-full h-full object-cover transition-transform duration-300 ${isSpeaking ? 'scale-105' : 'group-hover/avatar:scale-105'}`}
            />

            {/* Speaking Wave Animation Overlay */}
            {isSpeaking && (
              <div className="absolute inset-0 bg-[#6C63FF]/20 flex items-center justify-center backdrop-blur-[1px]">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-6 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-8 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-5 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            {/* Pose Badge */}
            <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-slate-900/80 text-white font-mono text-[9px] uppercase font-bold">
              {pose}
            </span>
          </div>

          <p className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 mt-1.5">
            Varshini • Official Mascot Guide
          </p>
        </div>

        {/* Story Narrator Speech & Interactive Controls */}
        <div className="flex-1 space-y-3 text-left">
          
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00C9A7] animate-ping" />
              <span className="text-xs font-mono font-bold text-[#6C63FF] uppercase tracking-wider">
                PORTFOLIO STORYTELLER • {sectionTitle}
              </span>
            </div>

            {/* Pose & Expression Quick Switchers */}
            <div className="flex items-center gap-1 text-[10px] font-mono">
              <span className="text-slate-400">Pose:</span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  setPose('standing');
                }}
                className={`px-2 py-0.5 rounded ${pose === 'standing' ? 'bg-[#6C63FF] text-white font-bold' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
              >
                Standing
              </button>
              <button
                onClick={() => {
                  soundFx.playClick();
                  setPose('laptop');
                }}
                className={`px-2 py-0.5 rounded ${pose === 'laptop' ? 'bg-[#6C63FF] text-white font-bold' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
              >
                Desk
              </button>
              <button
                onClick={() => {
                  soundFx.playClick();
                  setPose('pointing');
                }}
                className={`px-2 py-0.5 rounded ${pose === 'pointing' ? 'bg-[#6C63FF] text-white font-bold' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
              >
                Point
              </button>
            </div>
          </div>

          {/* Character Speech Bubble */}
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800/80 shadow-xs relative">
            <p className="text-xs sm:text-sm font-medium font-inter text-slate-800 dark:text-slate-200 leading-relaxed italic">
              "{currentText}"
            </p>
          </div>

          {/* Voice Narration & Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                onClick={handleSpeak}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-poppins font-bold flex items-center gap-1.5 transition-all shadow-xs ${
                  isSpeaking
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'bg-[#6C63FF] hover:bg-[#5b52e0] text-white'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Stop Voice Narration
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" /> Hear Varshini Speak
                  </>
                )}
              </button>

              {customDialogue && (
                <button
                  onClick={() => setCustomDialogue(null)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono hover:text-[#6C63FF]"
                >
                  Reset Dialogue
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 dark:text-slate-400">
              <Sparkles className="w-3 h-3 text-[#00C9A7]" />
              <span>Outfit: Cream Kurta & Purple Dupatta</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
