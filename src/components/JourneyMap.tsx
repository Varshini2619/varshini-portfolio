import React from 'react';
import { STORY_CHAPTERS, AVATAR_IMAGES } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { User, Code2, Sparkles, Layers, Palette, Image as ImageIcon, MessageSquare, Compass, CheckCircle2 } from 'lucide-react';

interface JourneyMapProps {
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

export const JourneyMap: React.FC<JourneyMapProps> = ({
  activeChapterId,
  onSelectChapter,
}) => {
  const milestoneIcons = [
    User,
    Code2,
    Code2, // About
    Sparkles, // HaloPath AR
    Layers, // Full Stack
    Palette, // UI/UX
    ImageIcon, // Logo Designs
    MessageSquare, // Contact
  ];

  const handleMilestoneClick = (chapterId: string) => {
    soundFx.playChime();
    onSelectChapter(chapterId);
    const target = document.getElementById(chapterId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="journey" className="py-16 bg-slate-50/80 dark:bg-slate-900/50 border-y border-slate-200/80 dark:border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6C63FF]/10 text-[#6C63FF] text-xs font-mono font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" /> Interactive Storyline
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-poppins text-slate-900 dark:text-white">
            My Journey Roadmap 🗺️
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Click any milestone node to jump directly into that chapter of Varshini's story!
          </p>
        </div>

        {/* Roadmap Nodes Grid */}
        <div className="relative">
          {/* Connector Dotted Line */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 -translate-y-1/2 border-t-2 border-dashed border-[#6C63FF]/30 -z-0" />

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 relative z-10">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const Icon = milestoneIcons[idx % milestoneIcons.length] || Sparkles;
              const isActive = activeChapterId === chapter.id;

              return (
                <button
                  key={chapter.id}
                  onClick={() => handleMilestoneClick(chapter.id)}
                  className={`group relative flex flex-col items-center text-center p-4 rounded-2xl transition-all duration-300 focus:outline-none ${
                    isActive
                      ? 'bg-white dark:bg-slate-800 shadow-xl border-2 border-[#6C63FF] scale-105'
                      : 'glass-card hover:bg-white dark:hover:bg-slate-800/90 hover:scale-102 hover:shadow-md'
                  }`}
                >
                  {/* Step Badge */}
                  <span
                    className={`w-7 h-7 rounded-full text-xs font-mono font-bold flex items-center justify-center mb-2 transition-colors ${
                      isActive
                        ? 'bg-[#6C63FF] text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:bg-[#6C63FF]/20 group-hover:text-[#6C63FF]'
                    }`}
                  >
                    {chapter.number}
                  </span>

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:rotate-6 ${
                      isActive
                        ? 'bg-[#6C63FF]/15 text-[#6C63FF]'
                        : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="font-poppins font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                    {chapter.shortTitle}
                  </h3>

                  {/* Completion check */}
                  {isActive && (
                    <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-[#00C9A7]">
                      <CheckCircle2 className="w-3 h-3" /> Active Step
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Small avatar banner under map */}
        <div className="mt-8 p-4 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={AVATAR_IMAGES.sitting}
              alt="Varshini Avatar"
              className="w-12 h-12 rounded-xl object-cover border border-purple-200 dark:border-purple-800"
            />
            <div>
              <p className="text-xs font-bold font-poppins text-slate-900 dark:text-white">
                Exploring Chapter {STORY_CHAPTERS.find(c => c.id === activeChapterId)?.number || '01'}: {STORY_CHAPTERS.find(c => c.id === activeChapterId)?.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                "{STORY_CHAPTERS.find(c => c.id === activeChapterId)?.speechBubble}"
              </p>
            </div>
          </div>
          
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#6C63FF]/10 text-[#6C63FF] dark:bg-[#6C63FF]/20 dark:text-purple-300 shrink-0">
            Guided Storyteller Mode
          </span>
        </div>

      </div>
    </section>
  );
};
