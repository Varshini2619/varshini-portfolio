import React, { useState, useEffect } from 'react';
import { ViewMode } from '../types';
import { soundFx } from '../utils/soundEffects';
import { Sparkles, Compass, Eye, Volume2, VolumeX, FileText, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isSoundEnabled: boolean;
  setIsSoundEnabled: (sound: boolean) => void;
  activeSection: string;
  onOpenResume: () => void;
  onOpenWelcomeScreen?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  setViewMode,
  isSoundEnabled,
  setIsSoundEnabled,
  activeSection,
  onOpenResume,
  onOpenWelcomeScreen,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    soundFx.playClick();
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleViewMode = (mode: ViewMode) => {
    soundFx.playModeSwitch();
    setViewMode(mode);
  };

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'journey', label: 'Journey' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 border-b border-slate-200/80 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('hero')}
            className="group flex items-center gap-2 text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00C9A7] flex items-center justify-center text-white font-poppins font-bold text-xl shadow-md group-hover:scale-105 transition-transform duration-200">
              V
            </div>
            <div>
              <div className="flex items-center gap-1 font-poppins font-bold text-xl text-slate-900 tracking-tight">
                Varshini<span className="text-[#6C63FF]">.</span>
                <Sparkles className="w-4 h-4 text-[#FF6B6B] animate-pulse" />
              </div>
              <p className="text-[10px] font-medium text-slate-500 font-mono tracking-wider">
                PORTFOLIO
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-[#6C63FF] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Controls: View Mode Switcher, Audio, Theme, Resume CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* View Mode Toggle Pill */}
            <div className="flex items-center p-1 bg-slate-100 rounded-2xl border border-slate-200">
              <button
                onClick={() => toggleViewMode('standard')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  viewMode === 'standard'
                    ? 'bg-white text-[#6C63FF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Standard Portfolio Mode (Fast browsing for recruiters)"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Standard</span>
              </button>
              <button
                onClick={() => toggleViewMode('guided')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  viewMode === 'guided'
                    ? 'bg-[#6C63FF] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Guided Story Mode (Character-led interactive journey)"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Guided Story</span>
                <span className="w-2 h-2 rounded-full bg-[#00C9A7] animate-ping" />
              </button>
            </div>

            {/* Welcome Screen Re-open Button */}
            {onOpenWelcomeScreen && (
              <button
                onClick={() => {
                  soundFx.playChime();
                  onOpenWelcomeScreen();
                }}
                className="px-2.5 py-1.5 rounded-xl bg-purple-50 text-[#6C63FF] font-mono text-xs font-bold border border-purple-200 hover:bg-[#6C63FF] hover:text-white transition-all flex items-center gap-1"
                title="Re-open Welcome Experience & Mode Selector"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Welcome</span>
              </button>
            )}

            {/* Sound Toggle */}
            <button
              onClick={() => {
                const next = !isSoundEnabled;
                setIsSoundEnabled(next);
                soundFx.enabled = next;
                if (next) soundFx.playClick();
              }}
              className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-[#6C63FF] transition-colors border border-slate-200"
              title={isSoundEnabled ? "Mute sound FX" : "Enable sound FX"}
            >
              {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Resume Button */}
            <button
              onClick={() => {
                soundFx.playChime();
                onOpenResume();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 font-semibold text-xs border border-slate-200 shadow-xs hover:border-[#6C63FF] transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[#6C63FF]" />
              <span>Resume</span>
            </button>

            {/* Contact CTA */}
            <button
              onClick={() => handleNavClick('contact')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#6C63FF] hover:bg-[#5b52e0] text-white font-semibold text-xs shadow-md shadow-[#6C63FF]/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Let's Connect</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden glass-nav border-b border-slate-200 px-4 pt-3 pb-6 mt-2 space-y-4">
          {/* Mode switch mobile */}
          <div className="p-1 bg-slate-100 rounded-2xl flex items-center justify-between">
            <button
              onClick={() => toggleViewMode('standard')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold ${
                viewMode === 'standard' ? 'bg-white text-[#6C63FF] shadow-xs' : 'text-slate-600'
              }`}
            >
              <Eye className="w-4 h-4" /> Standard Mode
            </button>
            <button
              onClick={() => toggleViewMode('guided')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold ${
                viewMode === 'guided' ? 'bg-[#6C63FF] text-white shadow-xs' : 'text-slate-600'
              }`}
            >
              <Compass className="w-4 h-4" /> Guided Story
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="px-4 py-2 rounded-xl text-left font-medium text-sm text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex gap-2 pt-2 border-t border-slate-200">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-800 font-semibold text-xs flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#6C63FF]" /> Resume
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="flex-1 py-2.5 rounded-xl bg-[#6C63FF] text-white font-semibold text-xs flex items-center justify-center gap-2"
            >
              Let's Connect <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
