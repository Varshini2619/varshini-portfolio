import React, { useState } from 'react';
import { PERSONAL_INFO, AVATAR_IMAGES } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { Sparkles, ArrowUp, Heart, Github, Linkedin, Mail, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  const [easterEggOpen, setEasterEggOpen] = useState(false);

  const scrollToTop = () => {
    soundFx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMascotClick = () => {
    soundFx.playChime();
    setEasterEggOpen(!easterEggOpen);
  };

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-100 border-t border-slate-800 py-12 relative overflow-hidden">
      
      {/* Visual Road Line Passing Through Footer */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800 items-center">
          
          {/* Logo & Tagline */}
          <div className="md:col-span-5 space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-1.5 font-poppins font-extrabold text-2xl text-white">
              Varshini<span className="text-indigo-400">.</span>
              <Sparkles className="w-4 h-4 text-pink-400" />
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              B.Tech Information Technology • Developer & UI/UX Designer.
              <br />
              {PERSONAL_INFO.coreMessage}
            </p>
          </div>

          {/* Quick Chapter Jump Links */}
          <div className="md:col-span-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-mono text-slate-400">
            <button onClick={() => scrollToSection('halopath')} className="hover:text-indigo-400 transition-colors">HaloPath AR</button>
            <button onClick={() => scrollToSection('fullstack')} className="hover:text-indigo-400 transition-colors">Full-Stack</button>
            <button onClick={() => scrollToSection('sweet-delight')} className="hover:text-indigo-400 transition-colors">Sweet Delight</button>
            <button onClick={() => scrollToSection('physiotherapy')} className="hover:text-indigo-400 transition-colors">Preetha Physio</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-indigo-400 transition-colors">Toolkit</button>
            <button onClick={() => scrollToSection('journey')} className="hover:text-indigo-400 transition-colors">Resume</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-indigo-400 transition-colors">Contact</button>
          </div>

          {/* Social Links & Mascot Easter Egg */}
          <div className="md:col-span-3 flex items-center justify-center md:justify-end gap-3 relative">
            
            {/* Mascot Avatar Easter Egg Trigger */}
            <div className="relative">
              <button
                onClick={handleMascotClick}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-400 shadow-md hover:scale-110 transition-transform bg-indigo-950"
                title="Click Varshini!"
              >
                <img src={AVATAR_IMAGES.mascotSmile} alt="Varshini Mascot" className="w-full h-full object-cover object-top" />
              </button>

              {/* Easter Egg Speech Bubble Popover */}
              {easterEggOpen && (
                <div className="absolute bottom-12 right-0 w-60 p-3.5 rounded-2xl bg-white text-slate-900 border border-indigo-200 shadow-2xl text-xs font-sans space-y-1 animate-fade-in z-50">
                  <p className="font-mono font-bold text-indigo-600">🎉 Easter Egg Unlocked!</p>
                  <p className="text-[11px] leading-snug">"You made it all the way down here! Thanks for exploring my little world. Let's build something together!"</p>
                </div>
              )}
            </div>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-indigo-600 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-indigo-600 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-indigo-600 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

          </div>

        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p className="flex items-center gap-1.5">
            © 2026 Varshini Babu. Built with curiosity, code & creativity. <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 inline" />
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 text-slate-200 font-bold hover:bg-indigo-600 hover:text-white transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
