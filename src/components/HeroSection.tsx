import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, AVATAR_IMAGES } from '../data/portfolioData';
import { ViewMode } from '../types';
import { soundFx } from '../utils/soundEffects';
import { ArrowRight, Download, Sparkles, Code, Heart, Coffee, Terminal, Smartphone, Palette, Layers, Camera, UserCheck, Play, Check, Send, Volume2, VolumeX, Compass, BookOpen, Laptop, Monitor, Lightbulb, ChevronRight } from 'lucide-react';

interface HeroSectionProps {
  viewMode: ViewMode;
  onBeginJourney: () => void;
  onOpenResume: () => void;
  onContactClick: () => void;
  onSwitchToStandard?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  viewMode,
  onBeginJourney,
  onOpenResume,
  onContactClick,
  onSwitchToStandard,
}) => {
  const [avatarStyle, setAvatarStyle] = useState<'real' | 'avatar3d' | 'vector'>('real');
  const [activeBadge, setActiveBadge] = useState<string | null>(null);
  const [coffeeSips, setCoffeeSips] = useState(0);

  // Guided Story Mode State
  const [storyStep, setStoryStep] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Interactive Terminal State
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<Array<{ type: 'cmd' | 'res'; text: string }>>([
    { type: 'res', text: '⚡ Varshini Babu Portfolio OS v2.5 initialized.' },
    { type: 'res', text: 'Type "help" or click a command preset below to test interactive functions!' },
  ]);
  const [commandInput, setCommandInput] = useState('');

  const storyDialogues = [
    { text: "Hi there! � I'm Varshini Babu.", title: "Welcome Friend" },
    { text: "I'm a Software Developer and UI/UX Designer who loves creating beautiful things.", title: "My Passion" },
    { text: "I love turning ideas into warm, meaningful digital experiences that make people smile.", title: "My Philosophy" },
    { text: "These are the lovely tools I enjoy working with every day to create magic!", title: "Tech Ecosystem" },
    { text: "Come with me... I'd be so happy to show you my journey through code and design! ✨", title: "Begin Journey" },
  ];

  useEffect(() => {
    if (viewMode === 'guided') {
      const timer = setInterval(() => {
        setStoryStep((prev) => (prev < storyDialogues.length - 1 ? prev + 1 : prev));
      }, 3500);
      return () => clearInterval(timer);
    }
  }, [viewMode]);

  const handleSpeakStory = (textToSpeak: string) => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const ut = new SpeechSynthesisUtterance(textToSpeak);
    ut.rate = 0.95;
    ut.pitch = 1.05;
    ut.onstart = () => setIsSpeaking(true);
    ut.onend = () => setIsSpeaking(false);
    ut.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(ut);
    soundFx.playChime();
  };

  const techStackBadges = [
    { name: 'React', icon: Code, color: 'text-cyan-500 bg-cyan-50 dark:bg-cyan-950/50 border-cyan-200 dark:border-cyan-800' },
    { name: 'Kotlin', icon: Smartphone, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800' },
    { name: 'Figma', icon: Palette, color: 'text-pink-500 bg-pink-50 dark:bg-pink-950/50 border-pink-200 dark:border-pink-800' },
    { name: 'TypeScript', icon: Terminal, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800' },
    { name: 'Node.js', icon: Layers, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800' },
  ];

  const handleCoffeeClick = () => {
    soundFx.playClick();
    setCoffeeSips((prev) => prev + 1);
  };

  const currentAvatarSrc =
    avatarStyle === 'real'
      ? AVATAR_IMAGES.real
      : avatarStyle === 'avatar3d'
      ? AVATAR_IMAGES.avatar3d
      : AVATAR_IMAGES.vector;

  const executeCommand = (cmdStr: string) => {
    soundFx.playClick();
    const cleanCmd = cmdStr.trim().toLowerCase();
    const newLogs = [...terminalLogs, { type: 'cmd' as const, text: `$ ${cmdStr}` }];

    if (cleanCmd === 'help') {
      newLogs.push({ type: 'res', text: 'Available commands: stack, halopath, bio, resume, coffee, clear' });
    } else if (cleanCmd === 'stack' || cleanCmd.includes('tech')) {
      newLogs.push({ type: 'res', text: '💻 Languages: Java, Kotlin, TypeScript, JS. Frameworks: React, Express, Node. AI/AR: TensorFlow Lite, YOLOv8, ARCore, OpenCV.' });
    } else if (cleanCmd.includes('halo') || cleanCmd.includes('ar')) {
      newLogs.push({ type: 'res', text: '🚀 HaloPath AR: On-device YOLOv8 30+ FPS obstacle detection with ARCore spatial raycasting for visually impaired navigation!' });
    } else if (cleanCmd.includes('bio') || cleanCmd.includes('about')) {
      newLogs.push({ type: 'res', text: `👩‍💻 ${PERSONAL_INFO.name} - B.Tech Information Technology student at Kingston Engineering College.` });
    } else if (cleanCmd.includes('coffee')) {
      setCoffeeSips((p) => p + 1);
      newLogs.push({ type: 'res', text: `☕ Coffee level boosted! Total cups enjoyed: ${coffeeSips + 1}` });
    } else if (cleanCmd === 'clear') {
      setTerminalLogs([]);
      setCommandInput('');
      return;
    } else {
      newLogs.push({ type: 'res', text: `Command not recognized: "${cmdStr}". Type "help" for a list of available actions.` });
    }

    setTerminalLogs(newLogs);
    setCommandInput('');
  };

  return (
    <section id="hero" className="pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden relative">
      {/* Background Decorative Soft Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#6C63FF]/15 via-[#00C9A7]/10 to-[#FF6B6B]/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* GUIDED STORY MODE WORKSPACE SCENE (When viewMode === 'guided') */}
        {viewMode === 'guided' && (
          <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900/10 via-teal-900/10 to-indigo-900/10 border-2 border-[#6C63FF]/30 shadow-xl relative overflow-hidden backdrop-blur-xl animate-fade-in-up">
            
            {/* Ambient Background Decorative Room Light */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#6C63FF]/20 to-[#00C9A7]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col lg:flex-row items-center gap-8 relative z-10">
              
              {/* Illustrated Workspace Scene & Mascot Avatar Box */}
              <div className="relative shrink-0 text-center space-y-3">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-3xl overflow-hidden border-4 border-[#6C63FF] shadow-2xl bg-slate-900 group">
                  
                  {/* Mascot Image */}
                  <img
                    src={AVATAR_IMAGES.mascotLaptop}
                    alt="Varshini at Developer Desk Workspace"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Room Decorative Overlay Items */}
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-mono text-white flex items-center gap-1 border border-white/20">
                    <Laptop className="w-3 h-3 text-[#00C9A7]" />
                    <span>Developer Studio</span>
                  </div>

                  {/* Live Speaking Indicator */}
                  {isSpeaking && (
                    <div className="absolute inset-0 bg-[#6C63FF]/30 backdrop-blur-[1px] flex items-center justify-center">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 text-white font-mono text-xs font-bold border border-purple-400 animate-pulse">
                        <Volume2 className="w-4 h-4 text-[#00C9A7]" /> Speaking...
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-[#00C9A7] animate-ping" />
                  <span>Varshini's Interactive World</span>
                </div>
              </div>

              {/* Story Narrative & Interactive Controls */}
              <div className="flex-1 space-y-4 text-left">
                
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6C63FF]/15 border border-[#6C63FF]/30 text-[#6C63FF] dark:text-purple-300 text-xs font-mono font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>CHAPTER 01 • {storyDialogues[storyStep].title}</span>
                  </div>

                  {/* Story Step Progress Dots */}
                  <div className="flex items-center gap-1.5">
                    {storyDialogues.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          soundFx.playClick();
                          setStoryStep(idx);
                        }}
                        className={`h-2 rounded-full transition-all ${
                          idx === storyStep ? 'w-6 bg-[#6C63FF]' : 'w-2 bg-slate-300 dark:bg-slate-700'
                        }`}
                        title={`Go to story step ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Speech Bubble */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-purple-200 dark:border-purple-800 shadow-lg relative space-y-2">
                  <p className="text-base sm:text-lg font-medium font-inter text-slate-900 dark:text-slate-100 leading-relaxed italic">
                    "{storyDialogues[storyStep].text}"
                  </p>
                </div>

                {/* Tech Orbit Icons (When step === 3) */}
                {storyStep === 3 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1 animate-fade-in">
                    {techStackBadges.map((badge) => {
                      const Icon = badge.icon;
                      return (
                        <div key={badge.name} className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${badge.color}`}>
                          <Icon className="w-3.5 h-3.5" />
                          <span>{badge.name}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Story Navigation Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSpeakStory(storyDialogues[storyStep].text)}
                      className={`px-4 py-2 rounded-xl text-xs font-poppins font-bold flex items-center gap-1.5 shadow-md transition-all ${
                        isSpeaking
                          ? 'bg-rose-500 text-white animate-pulse'
                          : 'bg-[#6C63FF] hover:bg-[#5b52e0] text-white'
                      }`}
                    >
                      {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      <span>{isSpeaking ? 'Stop Voice' : 'Hear Varshini Speak'}</span>
                    </button>

                    <button
                      onClick={() => {
                        soundFx.playClick();
                        setStoryStep((prev) => (prev < storyDialogues.length - 1 ? prev + 1 : 0));
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-bold hover:text-[#6C63FF] flex items-center gap-1"
                    >
                      <span>Next Speech</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        soundFx.playChime();
                        onBeginJourney();
                      }}
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] text-white font-poppins font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition-transform"
                    >
                      <span>Begin Journey →</span>
                    </button>

                    {onSwitchToStandard && (
                      <button
                        onClick={onSwitchToStandard}
                        className="px-3 py-2 rounded-xl text-xs font-mono text-slate-500 hover:text-slate-800 dark:hover:text-white"
                      >
                        Skip Guided Tour
                      </button>
                    )}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Greeting pill & Interactive Terminal Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#00C9A7] animate-ping" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono">
                  AVAILABLE FOR NEW OPPORTUNITIES
                </span>
              </div>

              <button
                onClick={() => {
                  soundFx.playChime();
                  setShowTerminal(!showTerminal);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#6C63FF]/10 text-[#6C63FF] border border-[#6C63FF]/30 text-xs font-mono font-bold hover:bg-[#6C63FF] hover:text-white transition-all"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>{showTerminal ? 'Hide CLI Playground' : 'Open CLI Playground'}</span>
              </button>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-poppins tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-[#6C63FF] via-[#7B73FF] to-[#00C9A7] bg-clip-text text-transparent">
                  Varshini Babu
                </span>{' '}
                <span className="inline-block animate-bounce">💜</span>
              </h1>
              
              {/* Roles badge list */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6C63FF]/10 text-[#6C63FF] dark:bg-[#6C63FF]/20 dark:text-purple-300 border border-[#6C63FF]/20">
                  Full-Stack Developer
                </span>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#00C9A7]/10 text-[#00C9A7] dark:bg-[#00C9A7]/20 dark:text-teal-300 border border-[#00C9A7]/20">
                  Android & AR Specialist
                </span>
                <span className="text-slate-300 dark:text-slate-600">•</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#FF6B6B]/10 text-[#FF6B6B] dark:bg-[#FF6B6B]/20 dark:text-rose-300 border border-[#FF6B6B]/20">
                  UI/UX Designer
                </span>
              </div>
            </div>

            {/* Core Message Statement */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-inter max-w-2xl">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Interactive CLI Terminal Window (Collapsible) */}
            {showTerminal && (
              <div className="p-4 rounded-2xl bg-slate-900 text-slate-100 font-inter text-xs border border-slate-800 shadow-2xl space-y-3 animate-fade-in">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="ml-2 font-bold text-[11px] text-slate-300">varshini-terminal.sh</span>
                  </div>
                  <span className="text-[10px] text-slate-500">Interactive Shell</span>
                </div>

                <div className="max-h-36 overflow-y-auto space-y-1.5 scrollbar-thin">
                  {terminalLogs.map((log, i) => (
                    <div key={i} className={log.type === 'cmd' ? 'text-teal-400 font-bold' : 'text-slate-300'}>
                      {log.text}
                    </div>
                  ))}
                </div>

                {/* Preset command quick buttons */}
                <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-800">
                  <button
                    onClick={() => executeCommand('stack')}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-[#6C63FF] text-slate-300 hover:text-white text-[10px] transition-colors"
                  >
                    $ stack
                  </button>
                  <button
                    onClick={() => executeCommand('halopath')}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-[#6C63FF] text-slate-300 hover:text-white text-[10px] transition-colors"
                  >
                    $ halopath
                  </button>
                  <button
                    onClick={() => executeCommand('bio')}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-[#6C63FF] text-slate-300 hover:text-white text-[10px] transition-colors"
                  >
                    $ bio
                  </button>
                  <button
                    onClick={() => executeCommand('coffee')}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-amber-600 text-slate-300 hover:text-white text-[10px] transition-colors"
                  >
                    $ coffee
                  </button>
                  <button
                    onClick={() => executeCommand('clear')}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-[10px] transition-colors"
                  >
                    $ clear
                  </button>
                </div>

                {/* Custom Command Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (commandInput) executeCommand(commandInput);
                  }}
                  className="flex items-center gap-2 pt-1"
                >
                  <span className="text-teal-400 font-bold">$</span>
                  <input
                    type="text"
                    value={commandInput}
                    onChange={(e) => setCommandInput(e.target.value)}
                    placeholder="Type command (e.g. stack, halopath, bio)..."
                    className="flex-1 bg-transparent text-white focus:outline-none text-xs font-mono"
                  />
                  <button type="submit" className="p-1 text-slate-400 hover:text-white">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}

            {/* Interactive Tech Floating Badges */}
            <div className="pt-2">
              <p className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2.5">
                Core Tech Stack & Tools
              </p>
              <div className="flex flex-wrap gap-2">
                {techStackBadges.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <button
                      key={badge.name}
                      onMouseEnter={() => {
                        soundFx.playClick();
                        setActiveBadge(badge.name);
                      }}
                      onMouseLeave={() => setActiveBadge(null)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all duration-200 hover:scale-105 ${badge.color}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{badge.name}</span>
                    </button>
                  );
                })}
              </div>
              {activeBadge && (
                <p className="text-xs text-[#6C63FF] font-mono mt-2 animate-fade-in">
                  ✨ Interactive experience built with {activeBadge}
                </p>
              )}
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  soundFx.playChime();
                  onBeginJourney();
                }}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#6C63FF] hover:bg-[#5b52e0] text-white font-poppins font-semibold text-sm shadow-lg shadow-[#6C63FF]/30 hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                <span>Begin Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  onOpenResume();
                }}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-poppins font-semibold text-sm border border-slate-200 dark:border-slate-700 shadow-sm hover:border-[#6C63FF] dark:hover:border-[#6C63FF] hover:bg-slate-50 dark:hover:bg-slate-750 transition-all"
              >
                <Download className="w-4 h-4 text-[#6C63FF]" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={() => {
                  soundFx.playClick();
                  onContactClick();
                }}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-poppins font-semibold text-sm hover:text-[#6C63FF] dark:hover:text-[#6C63FF] transition-all"
              >
                <span>Let's Connect</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Avatar Portrait Switcher Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative halo */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#6C63FF]/30 to-[#00C9A7]/30 rounded-3xl blur-xl transform rotate-3 scale-95" />

              {/* Main Illustration Card */}
              <div className="relative glass-card p-4 rounded-3xl shadow-2xl border border-white/60 dark:border-slate-700 overflow-hidden group space-y-3">
                
                {/* Avatar Style Switcher Controls (Real Photo vs 3D vs Vector) */}
                <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800/90 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-[11px] font-semibold">
                  <span className="text-slate-500 font-mono text-[10px] pl-2 uppercase">Face Style:</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        soundFx.playClick();
                        setAvatarStyle('real');
                      }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
                        avatarStyle === 'real'
                          ? 'bg-[#6C63FF] text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                      }`}
                    >
                      <Camera className="w-3 h-3" /> Real Photo
                    </button>

                    <button
                      onClick={() => {
                        soundFx.playClick();
                        setAvatarStyle('avatar3d');
                      }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
                        avatarStyle === 'avatar3d'
                          ? 'bg-[#6C63FF] text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                      }`}
                    >
                      <UserCheck className="w-3 h-3" /> 3D Avatar
                    </button>

                    <button
                      onClick={() => {
                        soundFx.playClick();
                        setAvatarStyle('vector');
                      }}
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-xl transition-all ${
                        avatarStyle === 'vector'
                          ? 'bg-[#6C63FF] text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                      }`}
                    >
                      <Palette className="w-3 h-3" /> Vector Art
                    </button>
                  </div>
                </div>

                {/* Character Image */}
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-purple-100 to-indigo-50 dark:from-slate-800 dark:to-slate-900 shadow-md">
                  <img
                    src={currentAvatarSrc}
                    alt="Varshini Babu Portrait Avatar"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Speech Bubble Overlay */}
                  <div className="absolute top-4 right-4 max-w-[210px] bg-white/95 dark:bg-slate-900/95 p-3 rounded-2xl rounded-tr-none shadow-lg border border-purple-100 dark:border-purple-900 text-xs font-medium text-slate-800 dark:text-slate-200 animate-float">
                    <div className="flex items-center gap-1 text-[10px] text-[#6C63FF] font-semibold mb-1">
                      <Sparkles className="w-3 h-3" /> Varshini says:
                    </div>
                    "Turning ideas into impactful solutions, one line of code at a time. ❤️"
                  </div>

                  {/* Coffee Mug Interactive Easter Egg */}
                  <button
                    onClick={handleCoffeeClick}
                    className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-amber-200 dark:border-amber-800 text-[11px] font-semibold text-amber-900 dark:text-amber-200 flex items-center gap-1.5 shadow-md hover:scale-110 active:scale-95 transition-transform"
                    title="Click for coffee energy!"
                  >
                    <Coffee className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                    <span>Code. Coffee. Create.</span>
                    {coffeeSips > 0 && (
                      <span className="ml-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[9px] font-mono">
                        +{coffeeSips}
                      </span>
                    )}
                  </button>

                  {/* Mode Badge Indicator */}
                  <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono text-white flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00C9A7]" />
                    {avatarStyle === 'real' ? 'Real Photo' : avatarStyle === 'avatar3d' ? '3D Render' : 'Vector Art'}
                  </div>
                </div>
              </div>

              {/* Decorative Floating Tech Badges around card */}
              <div className="absolute -top-4 -left-4 p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-2 animate-float" style={{ animationDelay: '1s' }}>
                <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-[#6C63FF] flex items-center justify-center font-bold text-xs">
                  AR
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-800 dark:text-white">HaloPath AR</p>
                  <p className="text-[9px] text-slate-500">AI Obstacle Detection</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 flex items-center gap-2 animate-float" style={{ animationDelay: '2s' }}>
                <div className="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-900/50 text-[#00C9A7] flex items-center justify-center font-bold text-xs">
                  <Heart className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-800 dark:text-white">Kingston IT</p>
                  <p className="text-[9px] text-slate-500">B.Tech Honors</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

