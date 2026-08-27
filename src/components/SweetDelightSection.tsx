import React, { useState } from 'react';
import { SWEET_DELIGHT_DATA } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { soundFx } from '../utils/soundEffects';
import {
  Sparkles,
  Smartphone,
  Laptop,
  Tablet,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Github,
  Code2,
  Palette,
  Layers,
  Layout,
  Clock,
  BarChart3,
  Volume2,
  ShieldCheck,
  Zap,
  ArrowRight,
  Copy,
  Check,
  Sliders,
  Eye,
  BookOpen,
  Heart,
  ShoppingCart,
  Plus,
  Minus,
  RotateCcw,
  Maximize2,
  Server,
  Database,
  Atom,
  HelpCircle,
  Award
} from 'lucide-react';

export const SweetDelightSection: React.FC = () => {
  // Mode & Story State
  const [viewMode, setViewMode] = useState<'standard' | 'guided'>('standard');
  const [activeStoryStep, setActiveStoryStep] = useState(0);

  // User Journey Step
  const [activeUserJourneyStep, setActiveUserJourneyStep] = useState(0);

  // Dessert Gallery Category Filter
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Interactive Cake Builder States
  const [cakeFlavor, setCakeFlavor] = useState<'strawberry' | 'chocolate' | 'vanilla' | 'matcha' | 'redvelvet'>('strawberry');
  const [cakeFrosting, setCakeFrosting] = useState<'cream' | 'chocolate' | 'creamcheese' | 'buttercream'>('cream');
  const [cakeToppings, setCakeToppings] = useState<string[]>(['berries', 'sprinkles']);
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday!');
  const [addedToCartNotification, setAddedToCartNotification] = useState(false);

  // Code vs Design Split Toggle
  const [codeDesignView, setCodeDesignView] = useState<'design' | 'code' | 'split'>('split');

  // Lightbox State
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Copied Hex State
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Interactive Dessert Sandbox State
  const [bouncedDessertId, setBouncedDessertId] = useState<string | null>(null);

  // Filtered Desserts
  const filteredDesserts = SWEET_DELIGHT_DATA.desserts.filter(
    (d) => selectedCategory === 'All' || d.category === selectedCategory
  );

  // Cake Price Calculator
  const baseCakePrice = 25.00;
  const toppingsPrice = cakeToppings.length * 2.50;
  const totalCakePrice = (baseCakePrice + toppingsPrice).toFixed(2);

  // Copy HEX Helper
  const handleCopyHex = (hex: string) => {
    soundFx.playChime();
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  // Dessert Bounce Animation Trigger
  const handleDessertTap = (id: string) => {
    soundFx.playChime();
    setBouncedDessertId(id);
    setTimeout(() => setBouncedDessertId(null), 1000);
  };

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sweet-delight" className="py-20 bg-amber-50/60 dark:bg-[#1A0F1A] border-y border-rose-200/60 dark:border-rose-900/30 relative overflow-hidden transition-colors duration-300">
      
      {/* Pastel Dessert Canvas Background Elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-rose-400/10 dark:bg-rose-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-400/10 dark:bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating SVG Desserts Background Decorations */}
      <div className="absolute top-20 right-12 text-3xl animate-bounce pointer-events-none opacity-40 dark:opacity-20 hidden lg:block">
        🧁
      </div>
      <div className="absolute bottom-24 left-16 text-3xl animate-pulse pointer-events-none opacity-40 dark:opacity-20 hidden lg:block">
        🍩
      </div>
      <div className="absolute top-1/2 left-8 text-3xl animate-bounce pointer-events-none opacity-30 dark:opacity-20 hidden lg:block">
        🎂
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="sweet-delight"
          sectionTitle="Chapter 06: Sweet Delight Bakery Experience"
          defaultPose="pointing"
        />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-rose-200/80 dark:border-rose-900/40">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-[#FF6B6B] text-white font-mono font-extrabold text-xs tracking-wider shadow-sm">
                CHAPTER 06
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B6B] font-mono flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> CREATIVE WEB & PLAYFUL PRODUCT DESIGN
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-rose-100 flex items-center gap-3">
              Sweet Delight <span className="text-[#FF6B6B] font-normal text-2xl sm:text-3xl">🍰</span>
            </h2>

            <p className="text-base sm:text-lg font-bold text-rose-600 dark:text-rose-300">
              "{SWEET_DELIGHT_DATA.subtitle}"
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-rose-200/80 max-w-3xl leading-relaxed">
              Not every project needs to feel serious. Sometimes, building something playful is the best way to explore creativity, interactive animation, and user-delightful micro-interactions while maintaining robust full-stack architecture.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/60 shadow-sm self-start lg:self-auto">
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('standard');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'standard'
                  ? 'bg-[#FF6B6B] text-white shadow-md'
                  : 'text-slate-600 dark:text-rose-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Project Case Study
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('guided');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'guided'
                  ? 'bg-[#E056FD] text-white shadow-md'
                  : 'text-slate-600 dark:text-rose-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Guided Story Mode
            </button>
          </div>
        </div>

        {/* Guided Story Mode Dialogue Banner */}
        {viewMode === 'guided' && (
          <div className="mb-12 p-6 rounded-3xl bg-white dark:bg-rose-950/80 border border-rose-200 dark:border-rose-900/60 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-5 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FF6B6B] to-[#E056FD] p-1 shrink-0 shadow-lg flex items-center justify-center text-white text-2xl">
              🧁
            </div>

            <div className="space-y-1 flex-1">
              <span className="text-[10px] font-mono text-[#FF6B6B] uppercase tracking-wider font-bold">
                Story Chapter 06 — Step {SWEET_DELIGHT_DATA.storyDialogue[activeStoryStep].step}
              </span>
              <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-rose-100 italic leading-relaxed">
                "{SWEET_DELIGHT_DATA.storyDialogue[activeStoryStep].speech}"
              </p>
              <p className="text-[11px] text-slate-500 dark:text-rose-300/70 font-mono">
                {SWEET_DELIGHT_DATA.storyDialogue[activeStoryStep].caption}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeStoryStep === 0}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.max(0, p - 1));
                }}
                className="p-2 rounded-xl bg-rose-50 dark:bg-rose-900/40 text-slate-700 dark:text-rose-200 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500 dark:text-rose-300">
                {activeStoryStep + 1}/{SWEET_DELIGHT_DATA.storyDialogue.length}
              </span>
              <button
                disabled={activeStoryStep === SWEET_DELIGHT_DATA.storyDialogue.length - 1}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.min(SWEET_DELIGHT_DATA.storyDialogue.length - 1, p + 1));
                }}
                className="p-2 rounded-xl bg-rose-50 dark:bg-rose-900/40 text-slate-700 dark:text-rose-200 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            TRANSITION BANNER FROM UI/UX TO PLAYFUL CREATIVITY
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-rose-900 via-purple-950 to-slate-900 text-white border border-rose-800 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-mono text-xs border border-rose-500/30 font-bold">
                  CHAPTER TRANSITION
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white">
                  DESIGN → CREATIVITY → PLAYFUL EXPERIENCE
                </h3>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 text-rose-200 text-xs font-mono border border-white/20 self-start">
                Bakery Full-Stack System
              </span>
            </div>

            <p className="text-xs sm:text-sm text-rose-100/90 max-w-3xl leading-relaxed">
              Varshini closes her design sketchbook and steps into the Sweet Delight bakery workspace. This project demonstrates how user-centered design, interactive web code, and playful aesthetics merge to create a memorable product experience.
            </p>

          </div>
        </div>

        {/* ============================================================
            HERO PROJECT PREVIEW (DEVICE MOCKUP)
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-10 rounded-3xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-2xl space-y-8 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Device Mockup */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-slate-900 p-3 sm:p-4 border-4 border-slate-800 shadow-2xl relative space-y-3">
                
                {/* Browser Header Bar */}
                <div className="flex items-center justify-between px-2 text-slate-400 text-xs font-mono border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="bg-slate-800 px-4 py-1 rounded-full text-[11px] text-slate-300">
                    https://sweetdelight.bakery
                  </span>
                  <Sparkles className="w-4 h-4 text-[#FF6B6B]" />
                </div>

                {/* Simulated Bakery Interface Viewport */}
                <div className="bg-gradient-to-br from-[#FFF8F0] to-rose-50 text-slate-900 rounded-xl p-4 sm:p-6 space-y-4 font-sans min-h-[300px]">
                  
                  {/* Storefront Nav Bar */}
                  <div className="flex justify-between items-center pb-3 border-b border-rose-200">
                    <span className="font-extrabold text-base text-[#FF6B6B] flex items-center gap-1">
                      Sweet Delight 🍰
                    </span>
                    <div className="flex items-center gap-2 text-xs font-bold font-mono text-slate-700">
                      <span>Menu</span>
                      <span>Customizer</span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FF6B6B] text-white flex items-center gap-1">
                        <ShoppingCart className="w-3 h-3" /> Box (1)
                      </span>
                    </div>
                  </div>

                  {/* Hero Bakery Special */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#E056FD] text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                    <div className="space-y-1">
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-mono uppercase font-bold">
                        Fresh Daily Special
                      </span>
                      <h4 className="font-extrabold text-base sm:text-lg">Strawberry Velvet Dream Cake</h4>
                      <p className="text-xs text-rose-100">Triple-layer berry compote • $28.50</p>
                    </div>
                    <button className="px-4 py-2 rounded-xl bg-white text-[#FF6B6B] font-bold text-xs shadow-sm hover:scale-105 transition-all shrink-0">
                      Order Special →
                    </button>
                  </div>

                  {/* Quick Category Chips */}
                  <div className="flex gap-2 overflow-x-auto text-xs font-bold font-mono scrollbar-none">
                    <span className="px-3 py-1 rounded-full bg-[#FF6B6B] text-white shadow-sm">🎂 Custom Cakes</span>
                    <span className="px-3 py-1 rounded-full bg-white text-slate-700 border border-rose-200">🧁 Cupcakes</span>
                    <span className="px-3 py-1 rounded-full bg-white text-slate-700 border border-rose-200">🍩 Donuts</span>
                    <span className="px-3 py-1 rounded-full bg-white text-slate-700 border border-rose-200">🍪 Cookies</span>
                  </div>

                </div>

              </div>
            </div>

            {/* Right: Project Highlights & Actions */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-rose-500/20 text-[#FF6B6B] text-xs font-mono font-bold">
                  {SWEET_DELIGHT_DATA.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-slate-900 dark:text-rose-100 mt-2">
                  {SWEET_DELIGHT_DATA.title}
                </h3>
                <p className="text-xs font-bold text-[#FF6B6B] font-mono mt-0.5">
                  Role: {SWEET_DELIGHT_DATA.role}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-rose-200/80 leading-relaxed">
                {SWEET_DELIGHT_DATA.description}
              </p>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2">
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-900/50">
                  <span className="text-slate-500 dark:text-rose-300 text-[10px] block">PLATFORM</span>
                  <strong className="text-slate-900 dark:text-rose-100">{SWEET_DELIGHT_DATA.targetPlatform}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-900/50">
                  <span className="text-slate-500 dark:text-rose-300 text-[10px] block">EXPERIENCE</span>
                  <strong className="text-slate-900 dark:text-rose-100">Playful & Interactive</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToSection('cake-customizer')}
                  className="px-5 py-2.5 rounded-2xl bg-[#FF6B6B] hover:bg-[#e05858] text-white font-poppins font-bold text-xs flex items-center gap-2 shadow-md transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Try Cake Customizer Sandbox</span>
                </button>

                <button
                  onClick={() => scrollToSection('dessert-menu')}
                  className="px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-poppins font-bold text-xs flex items-center gap-2 shadow-md hover:bg-slate-800 transition-all"
                >
                  <BookOpen className="w-4 h-4 text-[#00C9A7]" />
                  <span>Explore Dessert Gallery</span>
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* ============================================================
            THE IDEA ("WHERE IT STARTED" VISUAL STEPS)
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#E056FD]/20 text-[#E056FD] dark:text-rose-300 font-mono text-xs border border-[#E056FD]/30 font-bold">
              ORIGIN & CONCEPT
            </span>
            <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-rose-100">
              Where It Started: The Concept Flow
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-rose-200/80">
              {SWEET_DELIGHT_DATA.ideaStory}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
            {[
              { num: '01', title: 'Creative Idea', desc: 'Concept of a delightful online bakery storefront with live cake customization.', icon: Sparkles, color: 'text-amber-500' },
              { num: '02', title: 'Figma Sketch', desc: 'Wireframing user flows, pastel color tokens, and cake builder layers.', icon: Layout, color: 'text-rose-500' },
              { num: '03', title: 'React Interface', desc: 'Translating designs into responsive React components & state managers.', icon: Atom, color: 'text-purple-500' },
              { num: '04', title: 'Full Stack App', desc: 'Connecting Express REST APIs and MongoDB collections for order state.', icon: Server, color: 'text-emerald-500' },
            ].map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.num} className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-900/50 space-y-2 text-center">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-rose-950/80 shadow-sm mx-auto flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${st.color}`} />
                  </div>
                  <span className="font-mono text-[10px] font-extrabold text-[#FF6B6B]">STEP {st.num}</span>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-rose-100">{st.title}</h4>
                  <p className="text-[11px] text-slate-600 dark:text-rose-200/80 leading-relaxed">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            INTERACTIVE USER JOURNEY TIMELINE
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#00C9A7]/20 text-[#00C9A7] font-mono text-xs border border-[#00C9A7]/30 font-bold">
                USER EXPERIENCE JOURNEY
              </span>
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-rose-100 mt-1">
                Interactive Bakery Order Journey
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-rose-300">
              Click steps to inspect the workflow
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {SWEET_DELIGHT_DATA.userFlow.map((flow, idx) => (
              <button
                key={idx}
                onClick={() => {
                  soundFx.playClick();
                  setActiveUserJourneyStep(idx);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  activeUserJourneyStep === idx
                    ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-md scale-102'
                    : 'bg-rose-50/50 dark:bg-rose-900/30 text-slate-700 dark:text-rose-200 border-rose-200 dark:border-rose-900/50 hover:border-rose-300'
                }`}
              >
                <span className={`text-[10px] font-mono font-bold block ${activeUserJourneyStep === idx ? 'text-white' : 'text-[#FF6B6B]'}`}>
                  Step {flow.step}
                </span>
                <p className="font-bold text-xs mt-0.5 truncate">{flow.label}</p>
              </button>
            ))}
          </div>

          {/* Active Step Preview Card */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-[#FF6B6B]">
              <span>Screen: {SWEET_DELIGHT_DATA.userFlow[activeUserJourneyStep].screenName}</span>
              <span>Phase {activeUserJourneyStep + 1} of 5</span>
            </div>
            <p className="text-sm text-slate-200">
              {SWEET_DELIGHT_DATA.userFlow[activeUserJourneyStep].desc}
            </p>
          </div>
        </div>

        {/* ============================================================
            INTERACTIVE CAKE BUILDER SANDBOX
        ============================================================ */}
        <div id="cake-customizer" className="mb-16 p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-white via-rose-50/40 to-amber-50/40 dark:from-rose-950/90 dark:via-purple-950/60 dark:to-slate-900 border-2 border-[#FF6B6B]/40 shadow-2xl space-y-8 relative overflow-hidden">
          
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-[#FF6B6B] text-white font-mono text-xs font-bold shadow-sm">
              LIVE INTERACTIVE SANDBOX
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-slate-900 dark:text-rose-100">
              Custom 3-Layer Cake Builder 🎂
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-rose-200/80">
              Pick your cake flavor, frosting style, toppings, and custom piped message to calculate live price and layer preview!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Dynamic Layered Cake Visualizer */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 rounded-3xl bg-white dark:bg-rose-900/40 border border-rose-200 dark:border-rose-900/60 shadow-inner space-y-6">
              
              {/* Cake Visual Stack Container */}
              <div className="w-56 h-64 flex flex-col items-center justify-end relative">
                
                {/* Custom Piped Message Plaque */}
                <div className="absolute -top-2 z-20 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-mono text-[11px] font-bold shadow-md border border-amber-300">
                  ✨ "{cakeMessage || 'Happy Birthday!'}"
                </div>

                {/* Toppings Layer */}
                <div className="flex gap-3 mb-1 z-10 animate-bounce">
                  {cakeToppings.includes('berries') && <span className="text-xl">🍓</span>}
                  {cakeToppings.includes('sprinkles') && <span className="text-xl">✨</span>}
                  {cakeToppings.includes('macarons') && <span className="text-xl">🍡</span>}
                  {cakeToppings.includes('gold') && <span className="text-xl">🌟</span>}
                </div>

                {/* Layer 3: Top Layer */}
                <div
                  className={`w-36 h-10 rounded-t-2xl shadow-md border-b-2 border-white/40 flex items-center justify-center text-xs font-bold text-white transition-all ${
                    cakeFlavor === 'strawberry' && 'bg-rose-400'
                  } ${cakeFlavor === 'chocolate' && 'bg-amber-900'} ${
                    cakeFlavor === 'vanilla' && 'bg-amber-200 text-slate-800'
                  } ${cakeFlavor === 'matcha' && 'bg-emerald-500'} ${
                    cakeFlavor === 'redvelvet' && 'bg-rose-700'
                  }`}
                >
                  <span className="text-[10px] opacity-80">{cakeFrosting} frosting</span>
                </div>

                {/* Middle Frosting Filling Line */}
                <div className="w-40 h-2 bg-white rounded-full shadow-inner" />

                {/* Layer 2: Middle Layer */}
                <div
                  className={`w-44 h-12 shadow-md border-b-2 border-white/40 flex items-center justify-center text-xs font-bold text-white transition-all ${
                    cakeFlavor === 'strawberry' && 'bg-rose-500'
                  } ${cakeFlavor === 'chocolate' && 'bg-amber-950'} ${
                    cakeFlavor === 'vanilla' && 'bg-amber-300 text-slate-800'
                  } ${cakeFlavor === 'matcha' && 'bg-emerald-600'} ${
                    cakeFlavor === 'redvelvet' && 'bg-rose-800'
                  }`}
                >
                  <span className="text-[10px] opacity-80">{cakeFlavor} sponge</span>
                </div>

                {/* Bottom Frosting Filling Line */}
                <div className="w-48 h-2 bg-white rounded-full shadow-inner" />

                {/* Layer 1: Base Layer */}
                <div
                  className={`w-52 h-14 rounded-b-2xl shadow-lg flex items-center justify-center text-xs font-bold text-white transition-all ${
                    cakeFlavor === 'strawberry' && 'bg-rose-600'
                  } ${cakeFlavor === 'chocolate' && 'bg-stone-900'} ${
                    cakeFlavor === 'vanilla' && 'bg-amber-400 text-slate-800'
                  } ${cakeFlavor === 'matcha' && 'bg-emerald-700'} ${
                    cakeFlavor === 'redvelvet' && 'bg-rose-900'
                  }`}
                >
                  <span className="text-[10px] opacity-80">Base Layer</span>
                </div>

                {/* Cake Pedestal Stand */}
                <div className="w-60 h-4 bg-slate-300 dark:bg-slate-700 rounded-full mt-1 shadow-md" />
                <div className="w-20 h-6 bg-slate-400 dark:bg-slate-600 rounded-b-xl" />

              </div>

              {/* Price & Add to Box Button */}
              <div className="w-full space-y-2 pt-2 border-t border-rose-100 dark:border-rose-900/60">
                <div className="flex justify-between items-center text-sm font-bold font-mono">
                  <span className="text-slate-600 dark:text-rose-200">Custom Cake Subtotal:</span>
                  <span className="text-xl text-[#FF6B6B]">${totalCakePrice}</span>
                </div>

                <button
                  onClick={() => {
                    soundFx.playChime();
                    setAddedToCartNotification(true);
                    setTimeout(() => setAddedToCartNotification(false), 3000);
                  }}
                  className="w-full py-3 rounded-2xl bg-[#FF6B6B] hover:bg-[#e05858] text-white font-poppins font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add Custom Cake to Bakery Box</span>
                </button>

                {addedToCartNotification && (
                  <p className="text-center text-xs font-bold font-mono text-[#00C9A7] animate-fade-in">
                    ✨ Added your custom cake to simulated Bakery Box!
                  </p>
                )}
              </div>

            </div>

            {/* Right: Customizer Control Panel */}
            <div className="lg:col-span-6 space-y-4 text-xs font-sans">
              
              {/* Flavor Selector */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-900 dark:text-rose-100 uppercase font-mono block">
                  01 Select Sponge Flavor:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'strawberry', name: '🍓 Strawberry' },
                    { id: 'chocolate', name: '🍫 Chocolate' },
                    { id: 'vanilla', name: '🍦 Vanilla' },
                    { id: 'matcha', name: '🍵 Uji Matcha' },
                    { id: 'redvelvet', name: '❤️ Red Velvet' },
                  ].map((flv) => (
                    <button
                      key={flv.id}
                      onClick={() => {
                        soundFx.playClick();
                        setCakeFlavor(flv.id as any);
                      }}
                      className={`p-2.5 rounded-xl border font-bold text-left transition-all ${
                        cakeFlavor === flv.id
                          ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-sm'
                          : 'bg-white dark:bg-rose-950/60 text-slate-700 dark:text-rose-200 border-rose-200 dark:border-rose-900/60'
                      }`}
                    >
                      {flv.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Frosting Selector */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-900 dark:text-rose-100 uppercase font-mono block">
                  02 Select Frosting Style:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'cream', name: 'Whipped Cream' },
                    { id: 'chocolate', name: 'Belgian Ganache' },
                    { id: 'creamcheese', name: 'Cream Cheese' },
                    { id: 'buttercream', name: 'Vanilla Buttercream' },
                  ].map((fst) => (
                    <button
                      key={fst.id}
                      onClick={() => {
                        soundFx.playClick();
                        setCakeFrosting(fst.id as any);
                      }}
                      className={`p-2.5 rounded-xl border font-bold text-left transition-all ${
                        cakeFrosting === fst.id
                          ? 'bg-[#E056FD] text-white border-[#E056FD] shadow-sm'
                          : 'bg-white dark:bg-rose-950/60 text-slate-700 dark:text-rose-200 border-rose-200 dark:border-rose-900/60'
                      }`}
                    >
                      {fst.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Topping Multi-Select Checkboxes */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-900 dark:text-rose-100 uppercase font-mono block">
                  03 Add Toppings (+$2.50 each):
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'berries', name: '🍓 Fresh Berries' },
                    { id: 'sprinkles', name: '✨ Rainbow Sprinkles' },
                    { id: 'macarons', name: '🍡 Macaron Set' },
                    { id: 'gold', name: '🌟 Edible Gold Leaf' },
                  ].map((top) => {
                    const isSelected = cakeToppings.includes(top.id);
                    return (
                      <button
                        key={top.id}
                        onClick={() => {
                          soundFx.playClick();
                          if (isSelected) {
                            setCakeToppings(cakeToppings.filter((t) => t !== top.id));
                          } else {
                            setCakeToppings([...cakeToppings, top.id]);
                          }
                        }}
                        className={`p-2.5 rounded-xl border font-bold text-left flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7] shadow-sm'
                            : 'bg-white dark:bg-rose-950/60 text-slate-700 dark:text-rose-200 border-rose-200 dark:border-rose-900/60'
                        }`}
                      >
                        <span>{top.name}</span>
                        {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message Input Field */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-900 dark:text-rose-100 uppercase font-mono block">
                  04 Custom Piped Cake Text Message:
                </label>
                <input
                  type="text"
                  maxLength={25}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday!"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-rose-950/80 border border-rose-200 dark:border-rose-900/60 text-xs text-slate-900 dark:text-rose-100 focus:outline-none focus:border-[#FF6B6B]"
                />
              </div>

            </div>

          </div>

        </div>

        {/* ============================================================
            DESSERT EXPLORATION (INTERACTIVE GALLERY)
        ============================================================ */}
        <div id="dessert-menu" className="mb-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-[#FF6B6B]/20 text-[#FF6B6B] font-mono text-xs font-bold">
                STOREFRONT DESSERT CATALOG
              </span>
              <h3 className="text-2xl font-extrabold font-poppins text-slate-900 dark:text-rose-100 mt-1">
                Explore The Dessert Gallery 🍰
              </h3>
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {['All', 'Cakes', 'Cupcakes', 'Cookies', 'Donuts', 'Ice Cream'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-sm'
                      : 'bg-white dark:bg-rose-950/60 text-slate-700 dark:text-rose-200 border-rose-200 dark:border-rose-900/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDesserts.map((item) => (
              <div
                key={item.id}
                onClick={() => handleDessertTap(item.id)}
                className={`p-5 rounded-3xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-xl space-y-3 cursor-pointer hover:border-[#FF6B6B] transition-all duration-300 group ${
                  bouncedDessertId === item.id ? 'animate-bounce' : ''
                }`}
              >
                {/* Image Placeholder Banner */}
                <div className={`w-full h-32 rounded-2xl bg-gradient-to-tr ${item.imageColor} p-4 flex flex-col justify-between text-white relative shadow-inner`}>
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="px-2 py-0.5 rounded-full bg-black/20 font-bold backdrop-blur-sm">
                      {item.category}
                    </span>
                    <span className="font-bold flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded-full backdrop-blur-sm">
                      ★ {item.rating}
                    </span>
                  </div>
                  <div className="text-4xl text-center font-emoji drop-shadow-md">
                    {item.icon}
                  </div>
                </div>

                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-rose-100 group-hover:text-[#FF6B6B] transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-rose-300/70 font-mono mt-0.5">
                    {item.calories}
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-rose-200/80 leading-relaxed line-clamp-2">
                  {item.desc}
                </p>

                <div className="pt-3 border-t border-rose-100 dark:border-rose-900/60 flex justify-between items-center">
                  <span className="text-base font-extrabold font-mono text-[#FF6B6B]">
                    ${item.price.toFixed(2)}
                  </span>
                  <button className="px-3.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-900/40 text-[#FF6B6B] dark:text-rose-200 font-bold text-xs group-hover:bg-[#FF6B6B] group-hover:text-white transition-all">
                    + Add to Box
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            MINIATURE DESIGN SYSTEM SHOWCASE
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-xl space-y-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 font-mono text-xs font-bold">
              DESIGN SYSTEM SPECIFICATIONS
            </span>
            <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-rose-100">
              Sweet Delight UI Tokens & Palette
            </h3>
          </div>

          {/* Color Tokens Grid */}
          <div className="space-y-2">
            <p className="text-xs font-mono font-bold text-slate-500 dark:text-rose-300 uppercase">
              Brand Color Tokens (Click to copy HEX):
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {SWEET_DELIGHT_DATA.designSystem.colorPalette.map((col) => (
                <button
                  key={col.hex}
                  onClick={() => handleCopyHex(col.hex)}
                  className="p-3 rounded-2xl bg-rose-50/50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-900/50 text-left space-y-2 hover:border-[#FF6B6B] transition-all"
                >
                  <div className="w-full h-8 rounded-xl shadow-inner border border-white/40" style={{ backgroundColor: col.hex }} />
                  <div className="text-[11px]">
                    <p className="font-bold text-slate-900 dark:text-rose-100 truncate">{col.name}</p>
                    <p className="font-mono text-[10px] text-slate-500 dark:text-rose-300/80 flex items-center justify-between">
                      <span>{col.hex}</span>
                      {copiedHex === col.hex ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Typography Spec */}
          <div className="p-4 rounded-2xl bg-rose-50/50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-900/50 space-y-2">
            <p className="text-xs font-mono font-bold text-slate-500 dark:text-rose-300 uppercase">
              Typography Pairings:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {SWEET_DELIGHT_DATA.designSystem.typography.map((ty, i) => (
                <div key={i} className="space-y-1">
                  <p className="font-bold text-slate-900 dark:text-rose-100">{ty.name} ({ty.size})</p>
                  <p className="text-[#FF6B6B] font-mono text-[10px]">{ty.weight} — {ty.usage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================
            CODE VS DESIGN CONNECTION & TECHNICAL ARCHITECTURE
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-mono text-xs border border-rose-500/30 font-bold">
                FULL STACK ENGINEERING
              </span>
              <h3 className="text-2xl font-bold font-poppins text-white mt-1">
                From Figma Token to Express REST Route
              </h3>
            </div>

            {/* View Mode Switcher */}
            <div className="flex gap-1.5 p-1 rounded-xl bg-slate-800 text-xs font-mono border border-slate-700">
              <button
                onClick={() => setCodeDesignView('design')}
                className={`px-3 py-1 rounded-lg ${codeDesignView === 'design' ? 'bg-[#FF6B6B] text-white' : 'text-slate-400'}`}
              >
                Design Spec
              </button>
              <button
                onClick={() => setCodeDesignView('split')}
                className={`px-3 py-1 rounded-lg ${codeDesignView === 'split' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
              >
                Split
              </button>
              <button
                onClick={() => setCodeDesignView('code')}
                className={`px-3 py-1 rounded-lg ${codeDesignView === 'code' ? 'bg-[#00C9A7] text-slate-950' : 'text-slate-400'}`}
              >
                React Code
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Design Token Spec */}
            {(codeDesignView === 'design' || codeDesignView === 'split') && (
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3 font-mono text-xs">
                <p className="text-rose-400 font-bold flex items-center gap-2">
                  <Palette className="w-4 h-4" /> Figma Design Token Spec
                </p>
                <div className="p-3 rounded-xl bg-slate-950 text-slate-300 space-y-1 font-mono text-[11px] overflow-x-auto">
                  <p className="text-slate-500">// Bakery Theme Tokens</p>
                  <p><span className="text-purple-400">const</span> brandRose = <span className="text-rose-400">"#FF6B6B"</span>;</p>
                  <p><span className="text-purple-400">const</span> vanillaCream = <span className="text-amber-200">"#FFF8F0"</span>;</p>
                  <p><span className="text-purple-400">const</span> cocoaDark = <span className="text-pink-300">"#2D1B2D"</span>;</p>
                  <p className="text-slate-500 mt-2">// Cake Customizer State</p>
                  <p>3-Layer Cake Stack: [Sponge, Frosting, Toppings]</p>
                </div>
              </div>
            )}

            {/* Right: React Implementation */}
            {(codeDesignView === 'code' || codeDesignView === 'split') && (
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3 font-mono text-xs">
                <p className="text-[#00C9A7] font-bold flex items-center gap-2">
                  <Code2 className="w-4 h-4" /> React & Express Implementation
                </p>
                <div className="p-3 rounded-xl bg-slate-950 text-slate-300 space-y-1 font-mono text-[11px] overflow-x-auto">
                  <p className="text-slate-500">// Express API Order Route</p>
                  <p><span className="text-cyan-400">app.post</span>(<span className="text-emerald-300">"/api/orders"</span>, <span className="text-purple-400">async</span> (req, res) {"=>"} &#123;</p>
                  <p className="pl-4"><span className="text-purple-400">const</span> &#123; items, total &#125; = req.body;</p>
                  <p className="pl-4"><span className="text-purple-400">const</span> order = <span className="text-purple-400">await</span> Order.<span className="text-cyan-400">create</span>(&#123; items, total, status: <span className="text-emerald-300">"Baking"</span> &#125;);</p>
                  <p className="pl-4">res.<span className="text-cyan-400">json</span>(&#123; success: <span className="text-amber-400">true</span>, orderId: order._id &#125;);</p>
                  <p>&#125;);</p>
                </div>
              </div>
            )}

          </div>

          {/* Architecture Pipeline */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <p className="text-xs font-mono font-bold text-slate-400 uppercase">
              Full Stack Architecture Pipeline:
            </p>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-rose-300">
                React Vite Client
              </span>
              <span className="text-slate-600">→</span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-purple-300">
                Express.js REST API
              </span>
              <span className="text-slate-600">→</span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-emerald-300">
                MongoDB ODM (Mongoose)
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================
            FEATURE SHOWCASE & SWEET CHALLENGES
        ============================================================ */}
        <div className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Feature Grid (8 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-extrabold font-poppins text-slate-900 dark:text-rose-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FF6B6B]" /> Key Product Features
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SWEET_DELIGHT_DATA.features.map((feat, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-md space-y-1">
                  <p className="font-bold text-xs text-slate-900 dark:text-rose-100 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                    {feat.title}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-rose-200/80 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sweet Challenges (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-extrabold font-poppins text-slate-900 dark:text-rose-100 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#E056FD]" /> Sweet Technical Challenges
            </h3>

            <div className="space-y-3">
              {SWEET_DELIGHT_DATA.challenges.map((ch, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-md space-y-2">
                  <p className="text-xs font-bold text-[#FF6B6B]">Challenge #{i + 1}: {ch.challenge}</p>
                  <p className="text-xs text-slate-600 dark:text-rose-200/80 leading-relaxed">
                    <strong className="text-slate-900 dark:text-rose-100">Solution:</strong> {ch.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ============================================================
            PROJECT SCREEN GALLERY & LIGHTBOX
        ============================================================ */}
        <div className="mb-16 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="px-3 py-1 rounded-full bg-rose-500/20 text-[#FF6B6B] font-mono text-xs font-bold">
                APPLICATION SCREENSHOT GALLERY
              </span>
              <h3 className="text-2xl font-extrabold font-poppins text-slate-900 dark:text-rose-100 mt-1">
                Explore Screen Views
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-rose-300">
              Click screen to expand full-screen
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {SWEET_DELIGHT_DATA.screens.map((screen, idx) => (
              <button
                key={screen.id}
                onClick={() => {
                  soundFx.playChime();
                  setActiveLightboxIndex(idx);
                }}
                className="p-3.5 rounded-2xl bg-white dark:bg-rose-950/70 border border-rose-200 dark:border-rose-900/60 shadow-md text-left space-y-2 hover:border-[#FF6B6B] transition-all group"
              >
                <div className="w-full h-20 rounded-xl bg-gradient-to-tr from-rose-200 to-amber-100 dark:from-rose-900 dark:to-purple-900 p-2 flex items-center justify-center text-rose-500 dark:text-rose-200">
                  <Maximize2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#FF6B6B] uppercase">{screen.category}</span>
                  <p className="font-bold text-xs truncate text-slate-900 dark:text-rose-100">{screen.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* LIGHTBOX MODAL */}
        {activeLightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
            <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative space-y-4">
              
              <button
                onClick={() => setActiveLightboxIndex(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-[#FF6B6B]/20 text-[#FF6B6B] text-xs font-mono font-bold">
                  {SWEET_DELIGHT_DATA.screens[activeLightboxIndex].category}
                </span>
                <h3 className="text-2xl font-extrabold font-poppins">
                  {SWEET_DELIGHT_DATA.screens[activeLightboxIndex].title}
                </h3>
              </div>

              {/* Simulated Screen View */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-rose-900 via-purple-950 to-slate-950 text-white min-h-[220px] flex flex-col justify-between border border-slate-800 space-y-4">
                <div className="flex justify-between items-center text-xs font-mono text-rose-300">
                  <span>Sweet Delight Bakery App</span>
                  <span>Screen {activeLightboxIndex + 1} of 6</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {SWEET_DELIGHT_DATA.screens[activeLightboxIndex].desc}
                </p>
                <div className="flex justify-between items-center pt-2 text-xs font-mono text-slate-400">
                  <span>Responsive Web & Mobile Layout</span>
                  <span className="text-[#00C9A7]">Figma System Spec</span>
                </div>
              </div>

              {/* Lightbox Controls */}
              <div className="flex justify-between items-center pt-2">
                <button
                  disabled={activeLightboxIndex === 0}
                  onClick={() => setActiveLightboxIndex((p) => Math.max(0, (p || 0) - 1))}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold disabled:opacity-40"
                >
                  ← Previous Screen
                </button>
                <button
                  disabled={activeLightboxIndex === SWEET_DELIGHT_DATA.screens.length - 1}
                  onClick={() => setActiveLightboxIndex((p) => Math.min(SWEET_DELIGHT_DATA.screens.length - 1, (p || 0) + 1))}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold disabled:opacity-40"
                >
                  Next Screen →
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ============================================================
            GUIDED STORY & STANDARD MODE ENDING / TRANSITION TO CHAPTER 07
        ============================================================ */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 border border-slate-800 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs border border-emerald-500/30 font-bold">
              CHAPTER 07 TRANSITION
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-white">
              Next Up: Physiotherapy Patient Portal 🏥
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              "That was fun! Now, let's look at something built around a practical healthcare experience — patient charts, clinical appointments, and joint mobility tracking."
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => scrollToSection('physiotherapy')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#6C63FF] text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:brightness-110 transition-all"
            >
              <span>Explore Chapter 07: Physiotherapy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </section>
  );
};
