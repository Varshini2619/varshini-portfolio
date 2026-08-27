import React, { useState, useMemo } from 'react';
import { UIUX_PROJECTS } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { Project } from '../types';
import { soundFx } from '../utils/soundEffects';
import {
  Palette,
  Smartphone,
  Eye,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Sparkles,
  Search,
  Filter,
  Layers,
  Layout,
  MousePointer,
  Figma,
  Sliders,
  Check,
  Copy,
  ArrowRight,
  BookOpen,
  Zap,
  ShieldCheck,
  Compass,
  Laptop,
  Maximize2,
  Component,
  Lightbulb,
  Heart,
  Grid,
  Monitor,
  PenTool,
  Boxes,
  Maximize
} from 'lucide-react';

export const UIUXSection: React.FC = () => {
  // Navigation & Mode States
  const [viewMode, setViewMode] = useState<'standard' | 'guided'>('standard');
  const [activeStoryStep, setActiveStoryStep] = useState(0);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedToolFilter, setSelectedToolFilter] = useState<string | null>(null);

  // Active Modals & Selected Project States
  const [activeCaseStudyProject, setActiveCaseStudyProject] = useState<Project | null>(null);
  const [activePrototypeProject, setActivePrototypeProject] = useState<Project | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ title: string; desc: string; category: string } | null>(null);

  // Interactive Case Study Modal States
  const [caseStudyTab, setCaseStudyTab] = useState<'overview' | 'flow' | 'wireframe' | 'system' | 'decisions'>('overview');
  const [activeFlowStep, setActiveFlowStep] = useState(0);
  const [wireframeSliderPos, setWireframeSliderPos] = useState(50); // 0 to 100 for before/after slider
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeComponentState, setActiveComponentState] = useState<'default' | 'hover' | 'active' | 'disabled' | 'error'>('default');

  // Interactive Prototype Simulator States
  const [prototypeScreenIndex, setPrototypeScreenIndex] = useState(0);
  const [isWireframeMode, setIsWireframeMode] = useState(false);
  const [simulatedDietFilter, setSimulatedDietFilter] = useState<string>('All');
  const [simulatedCartCount, setSimulatedCartCount] = useState<number>(1);
  const [simulatedAddedAlert, setSimulatedAddedAlert] = useState<boolean>(false);

  // Categories list
  const categories = ['All', 'Mobile Apps', 'Web Design', 'E-Commerce', 'Food & Delivery', 'Product Design'];

  // Tool list
  const designTools = ['Figma', 'FigJam', 'Framer', 'Adobe XD', 'Penpot'];

  // Guided Story Dialogue Steps
  const storySteps = [
    {
      step: '01',
      dialogue: 'Building full-stack web apps is powerful! But before I write a single line of code, I ask: How should this experience feel?',
      caption: 'Varshini steps toward a large digital canvas with wireframe sketches and color swatches.',
    },
    {
      step: '02',
      dialogue: 'In Figma, I map user flows, construct modular design systems, and ensure 4.5:1 WCAG contrast compliance for effortless usability.',
      caption: 'Connecting interactive screen nodes and organizing design system tokens.',
    },
    {
      step: '03',
      dialogue: 'Let’s explore my mobile case studies, interactive wireframes, and high-fidelity prototypes!',
      caption: 'Interactive UI/UX design studio environment ready for exploration.',
    },
  ];

  // 6-Step Design Process
  const designProcessSteps = [
    { num: '01', title: 'Understand', desc: 'Empathize with users, map core goals, and analyze task friction.' },
    { num: '02', title: 'Structure', desc: 'Architect information flows, navigation maps, and user journeys.' },
    { num: '03', title: 'Wireframe', desc: 'Draft low-fidelity layouts to test content hierarchy and screen flow.' },
    { num: '04', title: 'Design', desc: 'Craft high-contrast visual tokens, color palettes, and typography.' },
    { num: '05', title: 'Prototype', desc: 'Connect screens with fluid spring physics and micro-animations.' },
    { num: '06', title: 'Refine', desc: 'Validate touch targets (48px+), test WCAG AA contrast, and polish.' },
  ];

  // Filtered Projects Computation
  const filteredProjects = useMemo(() => {
    return UIUX_PROJECTS.filter((proj) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Mobile Apps' && proj.tags.includes('Mobile Apps')) ||
        (selectedCategory === 'Web Design' && proj.tags.includes('Web Design')) ||
        (selectedCategory === 'E-Commerce' && proj.tags.includes('E-Commerce')) ||
        (selectedCategory === 'Food & Delivery' && proj.tags.includes('Food & Delivery')) ||
        (selectedCategory === 'Product Design' && proj.tags.includes('Product Design'));

      // Tool Filter match
      const matchesTool = !selectedToolFilter || (proj.tools && proj.tools.includes(selectedToolFilter));

      // Search Query match
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.subtitle.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q) ||
        proj.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTool && matchesSearch;
    });
  }, [selectedCategory, selectedToolFilter, searchQuery]);

  // Copy HEX helper
  const handleCopyHex = (hex: string) => {
    soundFx.playChime();
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="uiux" className="py-20 bg-slate-50/80 dark:bg-slate-900/80 border-y border-slate-200/80 dark:border-slate-800 relative overflow-hidden">
      
      {/* Decorative Canvas Background Elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="uiux"
          sectionTitle="Chapter 05: UI/UX & Mobile Design Systems"
          defaultPose="laptop"
        />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#FF6B6B] text-white font-mono font-extrabold text-xs tracking-wider shadow-sm">
                CHAPTER 05
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B6B] font-mono">
                INTUITIVE & PURPOSEFUL INTERFACES
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-white flex items-center gap-3">
              Designing Experiences <span className="text-[#FF6B6B] font-normal text-2xl sm:text-3xl">🎨</span>
            </h2>

            <p className="text-base sm:text-lg font-semibold text-slate-700 dark:text-slate-300 max-w-2xl">
              "I enjoy turning ideas into interfaces that feel clear, intuitive, and enjoyable to use."
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              Before writing code, good software begins with design thinking. These case studies demonstrate how user flows, accessible wireframes, modular Figma design systems, and responsive layouts come together into polished digital products.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm self-start lg:self-auto">
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('standard');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'standard'
                  ? 'bg-[#FF6B6B] text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Design Gallery
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('guided');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'guided'
                  ? 'bg-[#6C63FF] text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Guided Story Mode
            </button>
          </div>
        </div>

        {/* Guided Story Mode Dialogue Banner */}
        {viewMode === 'guided' && (
          <div className="mb-12 p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-5 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FF6B6B] to-[#6C63FF] p-1 shrink-0 shadow-lg flex items-center justify-center text-white">
              <PenTool className="w-8 h-8 text-white animate-bounce" />
            </div>

            <div className="space-y-1 flex-1">
              <span className="text-[10px] font-mono text-[#FF6B6B] uppercase tracking-wider font-bold">
                Varshini's Design Studio — Step {storySteps[activeStoryStep].step}
              </span>
              <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 italic leading-relaxed">
                "{storySteps[activeStoryStep].dialogue}"
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                {storySteps[activeStoryStep].caption}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeStoryStep === 0}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.max(0, p - 1));
                }}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-white disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500">
                {activeStoryStep + 1}/{storySteps.length}
              </span>
              <button
                disabled={activeStoryStep === storySteps.length - 1}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.min(storySteps.length - 1, p + 1));
                }}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-white disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            VISUAL DESIGN FLOW PIPELINE BANNER
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-mono text-xs border border-rose-500/30 font-bold">
                  DESIGN THINKING PIPELINE
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white mt-2">
                  From Abstract Idea to Interactive Experience
                </h3>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700 self-start">
                <Figma className="w-4 h-4 text-[#FF6B6B]" /> Figma Design System
              </div>
            </div>

            {/* Visual Step Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
              {[
                { label: '01 IDEA', sub: 'Problem & Goal', icon: Lightbulb, color: 'text-amber-400' },
                { label: '02 WIREFRAME', sub: 'Layout & Hierarchy', icon: Layout, color: 'text-cyan-400' },
                { label: '03 DESIGN', sub: 'Color & Tokens', icon: Palette, color: 'text-rose-400' },
                { label: '04 PROTOTYPE', sub: 'Spring Physics', icon: MousePointer, color: 'text-purple-400' },
                { label: '05 EXPERIENCE', sub: 'Usable Product', icon: Smartphone, color: 'text-emerald-400' },
              ].map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80 text-center space-y-1 hover:border-[#FF6B6B] transition-all">
                    <Icon className={`w-5 h-5 ${step.color} mx-auto`} />
                    <p className="font-bold text-xs font-mono">{step.label}</p>
                    <p className="text-[10px] text-slate-400">{step.sub}</p>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* ============================================================
            INTERACTIVE DESIGN PROCESS TIMELINE (6 STEPS)
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#6C63FF]/20 text-[#6C63FF] dark:text-purple-300 font-mono text-xs border border-[#6C63FF]/30 font-bold">
              DESIGN WORKFLOW METHODOLOGY
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 dark:text-white">
              The 6-Step UI/UX Creation Cycle
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              How Varshini crafts clear user interfaces balancing visual elegance and accessibility.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {designProcessSteps.map((step) => (
              <div
                key={step.num}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5 hover:border-[#FF6B6B] transition-all group"
              >
                <span className="font-mono font-extrabold text-xs text-[#FF6B6B]">
                  Step {step.num}
                </span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#FF6B6B] transition-colors">{step.title}</h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            PROJECT CATEGORIES, SEARCH & DESIGN TOOLKIT FILTERS
        ============================================================ */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-md'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Bar */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search case studies or tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B6B]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

          </div>

          {/* Design Tool Filter Badges */}
          <div className="flex items-center gap-2 flex-wrap pt-1">
            <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5" /> Filter by Tool:
            </span>
            {designTools.map((tool) => (
              <button
                key={tool}
                onClick={() => {
                  soundFx.playClick();
                  setSelectedToolFilter(selectedToolFilter === tool ? null : tool);
                }}
                className={`px-3 py-1 rounded-xl text-xs font-mono font-bold transition-all border ${
                  selectedToolFilter === tool
                    ? 'bg-[#6C63FF] text-white border-[#6C63FF] shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                {tool}
              </button>
            ))}
            {selectedToolFilter && (
              <button
                onClick={() => setSelectedToolFilter(null)}
                className="text-xs text-[#FF6B6B] hover:underline font-semibold font-mono"
              >
                Reset Tool Filter
              </button>
            )}
          </div>
        </div>

        {/* ============================================================
            FEATURED SPOTLIGHT UI/UX PROJECT (FRESHBITE FOOD APP)
        ============================================================ */}
        {UIUX_PROJECTS.length > 0 && (
          <div className="mb-16">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-rose-50/40 dark:from-slate-900 dark:via-slate-800/90 dark:to-rose-950/20 border-2 border-[#FF6B6B]/40 shadow-2xl relative overflow-hidden">
              
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#FF6B6B] uppercase mb-4">
                <Sparkles className="w-4 h-4" /> FEATURED MOBILE UI/UX CASE STUDY
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left: Realistic Smartphone Canvas Mockup */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-64 sm:w-72 bg-slate-950 rounded-[40px] p-3 border-4 border-slate-800 shadow-2xl relative">
                    {/* Phone Camera Notch */}
                    <div className="w-24 h-4 bg-slate-900 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-slate-950" />
                    </div>

                    {/* Smartphone Screen Viewport */}
                    <div className="bg-slate-900 text-white rounded-[28px] p-4 space-y-3 min-h-[360px] flex flex-col justify-between border border-slate-800 font-sans">
                      
                      {/* App Header */}
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-extrabold text-[#00C9A7]">FreshBite 🥗</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#FF6B6B]/20 text-[#FF6B6B] text-[10px] font-bold">
                          Mobile UX
                        </span>
                      </div>

                      {/* Promo Banner Card */}
                      <div className="p-3 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-amber-500 text-white space-y-1">
                        <p className="text-[10px] uppercase font-mono font-bold">Healthy Fast Delivery</p>
                        <p className="font-extrabold text-xs">30% Off Keto Bowls</p>
                      </div>

                      {/* Dietary Filter Chips */}
                      <div className="flex gap-1.5 overflow-x-auto text-[10px] font-mono scrollbar-none">
                        <span className="px-2.5 py-1 rounded-full bg-[#00C9A7] text-slate-950 font-bold">Vegan</span>
                        <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">Gluten-Free</span>
                        <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">Keto</span>
                      </div>

                      {/* Meal Card Sample */}
                      <div className="p-2.5 rounded-2xl bg-slate-800/90 border border-slate-700 flex gap-3 items-center">
                        <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center text-xl shrink-0">
                          🥗
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-xs truncate">Avocado Salmon Bowl</p>
                          <p className="text-[10px] text-slate-400">420 kcal • Organic</p>
                          <p className="text-xs font-bold text-[#00C9A7] mt-0.5">$14.50</p>
                        </div>
                      </div>

                      {/* Floating Bottom Bar */}
                      <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-400">
                        <span>Cart (1 item)</span>
                        <span className="text-[#00C9A7] font-bold">$14.50 →</span>
                      </div>

                    </div>
                  </div>
                </div>

                {/* Right: Featured Info & Action Buttons */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#FF6B6B]/20 text-[#FF6B6B] text-xs font-mono font-bold">
                      {UIUX_PROJECTS[0].category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-slate-900 dark:text-white mt-2">
                      {UIUX_PROJECTS[0].title}
                    </h3>
                    <p className="text-xs font-semibold text-[#FF6B6B] font-mono mt-0.5">
                      {UIUX_PROJECTS[0].subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {UIUX_PROJECTS[0].description}
                  </p>

                  {/* Tool Badges */}
                  <div className="flex flex-wrap gap-2">
                    {UIUX_PROJECTS[0].tools?.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono flex items-center gap-1"
                      >
                        <Figma className="w-3 h-3 text-[#FF6B6B]" /> {tool}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                    {UIUX_PROJECTS[0].highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FF6B6B] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        soundFx.playChime();
                        setActiveCaseStudyProject(UIUX_PROJECTS[0]);
                        setCaseStudyTab('overview');
                      }}
                      className="px-5 py-2.5 rounded-2xl bg-[#FF6B6B] hover:bg-[#e05858] text-white font-poppins font-bold text-xs flex items-center gap-2 shadow-md transition-all"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Explore Detailed Case Study</span>
                    </button>

                    <button
                      onClick={() => {
                        soundFx.playChime();
                        setActivePrototypeProject(UIUX_PROJECTS[0]);
                        setPrototypeScreenIndex(0);
                      }}
                      className="px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-poppins font-bold text-xs flex items-center gap-2 shadow-md hover:bg-slate-800 transition-all"
                    >
                      <Zap className="w-4 h-4 text-[#00C9A7]" />
                      <span>Launch Mobile Prototype Simulator</span>
                    </button>
                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

        {/* ============================================================
            UI/UX PROJECTS GALLERY GRID
        ============================================================ */}
        <div className="mb-16">
          <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Layout className="w-5 h-5 text-[#FF6B6B]" /> Mobile & Web Design Gallery
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-xl p-6 flex flex-col justify-between hover:border-[#FF6B6B] transition-all duration-300 group"
              >
                <div className="space-y-4">
                  
                  {/* Category & Figma Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#FF6B6B]/10 text-[#FF6B6B] text-xs font-mono font-bold">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-slate-400 font-mono">
                      <Figma className="w-3.5 h-3.5 text-[#FF6B6B]" /> Figma System
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xl font-extrabold font-poppins text-slate-900 dark:text-white group-hover:text-[#FF6B6B] transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#FF6B6B] font-mono mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                    {project.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{h}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Card Actions */}
                <div className="pt-6 space-y-2">
                  <button
                    onClick={() => {
                      soundFx.playChime();
                      setActiveCaseStudyProject(project);
                      setCaseStudyTab('overview');
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#FF6B6B] hover:bg-[#e05858] text-white font-poppins font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>View Full Case Study</span>
                  </button>

                  <button
                    onClick={() => {
                      soundFx.playChime();
                      setActivePrototypeProject(project);
                      setPrototypeScreenIndex(0);
                    }}
                    className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#FF6B6B]" />
                    <span>Launch Prototype Simulator</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="p-8 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-sm font-bold text-slate-500">No UI/UX projects found matching current filter.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedToolFilter(null);
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-[#FF6B6B] text-white text-xs font-bold"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* ============================================================
            TRANSITION BANNER TO CHAPTER 06: SWEET DELIGHT
        ============================================================ */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-rose-950 via-purple-950 to-slate-900 border border-rose-900 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-[#FF6B6B]/20 text-[#FF6B6B] font-mono text-xs border border-[#FF6B6B]/30 font-bold">
              CHAPTER 06 PREVIEW
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-white">
              Sweet Delight Bakery Experience 🍰
            </h3>
            <p className="text-xs sm:text-sm text-rose-100 max-w-xl leading-relaxed">
              "Okay... enough screens for now. Let's make something a little sweeter! Explore how UI design, interactive code, and playful product experience come together."
            </p>
          </div>

          <button
            onClick={() => scrollToSection('sweet-delight')}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF6B6B] to-[#E056FD] text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:brightness-110 transition-all shrink-0"
          >
            <span>Explore Chapter 06: Sweet Delight →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* ============================================================
          DETAILED DESIGN CASE STUDY MODAL
      ============================================================ */}
      {activeCaseStudyProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveCaseStudyProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Case Study Header */}
            <div className="space-y-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-[#FF6B6B]/20 text-[#FF6B6B] text-xs font-mono font-bold">
                UI/UX CASE STUDY
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins">
                {activeCaseStudyProject.title}
              </h3>
              <p className="text-xs font-semibold text-[#FF6B6B] font-mono">
                {activeCaseStudyProject.subtitle}
              </p>
            </div>

            {/* Case Study Sub-Tabs */}
            <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 mb-6 overflow-x-auto text-xs font-bold scrollbar-none">
              {[
                { id: 'overview', label: '01 Overview & Problem' },
                { id: 'flow', label: '02 User Flow' },
                { id: 'wireframe', label: '03 Wireframe vs UI' },
                { id: 'system', label: '04 Design System' },
                { id: 'decisions', label: '05 Design Decisions' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    soundFx.playClick();
                    setCaseStudyTab(tab.id as any);
                  }}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all ${
                    caseStudyTab === tab.id
                      ? 'bg-[#FF6B6B] text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: OVERVIEW & PROBLEM */}
            {caseStudyTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                    <p className="text-xs font-bold uppercase font-mono text-rose-500">The Problem</p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {activeCaseStudyProject.caseStudy?.problem || activeCaseStudyProject.description}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                    <p className="text-xs font-bold uppercase font-mono text-[#00C9A7]">The Solution</p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {activeCaseStudyProject.caseStudy?.solution}
                    </p>
                  </div>
                </div>

                {/* Goal & Target User */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                    <p className="text-xs font-bold font-mono text-purple-400">Design Goal:</p>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      {activeCaseStudyProject.caseStudy?.goal}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                    <p className="text-xs font-bold font-mono text-amber-400">Target User Persona:</p>
                    <p className="text-xs text-slate-700 dark:text-slate-300">
                      {activeCaseStudyProject.caseStudy?.targetUser}
                    </p>
                  </div>
                </div>

                {/* Tested Results */}
                <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2">
                  <p className="text-xs font-bold font-mono text-emerald-400">Tested Outcomes & Usability Metrics:</p>
                  <div className="space-y-1">
                    {activeCaseStudyProject.caseStudy?.results.map((r, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: USER FLOW */}
            {caseStudyTab === 'flow' && (
              <div className="space-y-6">
                <p className="text-xs text-slate-500 font-mono">Click any step to inspect the corresponding user flow screen:</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {activeCaseStudyProject.caseStudy?.userFlow?.map((flow, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        soundFx.playClick();
                        setActiveFlowStep(idx);
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        activeFlowStep === idx
                          ? 'bg-slate-900 text-white border-[#FF6B6B] shadow-md'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span className="text-[10px] font-mono text-[#FF6B6B] font-bold">Step {flow.step}</span>
                      <p className="font-bold text-xs mt-0.5">{flow.label}</p>
                    </button>
                  ))}
                </div>

                {/* Flow Step Detail Card */}
                {activeCaseStudyProject.caseStudy?.userFlow && (
                  <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono text-[#FF6B6B]">
                      <span>Screen: {activeCaseStudyProject.caseStudy.userFlow[activeFlowStep].screenName}</span>
                      <span>Phase {activeFlowStep + 1} of 4</span>
                    </div>
                    <p className="text-sm text-slate-300">
                      {activeCaseStudyProject.caseStudy.userFlow[activeFlowStep].desc}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: WIREFRAME VS FINAL UI SLIDER */}
            {caseStudyTab === 'wireframe' && (
              <div className="space-y-6">
                <div className="text-center space-y-1">
                  <p className="text-xs font-mono text-[#FF6B6B] font-bold">From Low-Fi Layout to High-Fi Screen</p>
                  <p className="text-xs text-slate-500">Drag the slider or click buttons to toggle comparison view:</p>
                </div>

                <div className="flex justify-center gap-2 text-xs font-bold">
                  <button
                    onClick={() => setWireframeSliderPos(0)}
                    className={`px-3 py-1 rounded-xl ${wireframeSliderPos === 0 ? 'bg-slate-900 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}
                  >
                    100% Wireframe
                  </button>
                  <button
                    onClick={() => setWireframeSliderPos(50)}
                    className={`px-3 py-1 rounded-xl ${wireframeSliderPos === 50 ? 'bg-[#FF6B6B] text-white' : 'bg-slate-100 dark:bg-slate-800'}`}
                  >
                    50 / 50 Split
                  </button>
                  <button
                    onClick={() => setWireframeSliderPos(100)}
                    className={`px-3 py-1 rounded-xl ${wireframeSliderPos === 100 ? 'bg-[#00C9A7] text-slate-950' : 'bg-slate-100 dark:bg-slate-800'}`}
                  >
                    100% Final UI
                  </button>
                </div>

                {/* Simulated Wireframe / UI Container */}
                <div className="p-6 rounded-3xl border-2 border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 space-y-4">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-500">Low-Fi Wireframe (B&W Structure)</span>
                    <span className="text-[#00C9A7]">High-Fi UI (Design Tokens)</span>
                  </div>

                  <div className={`p-5 rounded-2xl transition-all ${wireframeSliderPos < 50 ? 'bg-slate-200 dark:bg-slate-900 border-2 border-dashed border-slate-400 font-mono text-slate-600 dark:text-slate-400' : 'bg-gradient-to-r from-slate-900 to-indigo-950 text-white border border-slate-700'}`}>
                    <p className="text-xs font-bold">
                      {wireframeSliderPos < 50 ? '[ Wireframe Mode: Structural Boxes & Typography Scale ]' : '✨ [ High-Fi UI Mode: Full Color System & Micro-Interactions ]'}
                    </p>
                    <p className="text-xs mt-2 leading-relaxed">
                      {activeCaseStudyProject.caseStudy?.screens?.[0]?.desc}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: DESIGN SYSTEM & TOKENS */}
            {caseStudyTab === 'system' && (
              <div className="space-y-6">
                {/* Color Tokens */}
                <div className="space-y-2">
                  <p className="text-xs font-mono font-bold text-slate-500 uppercase">Color Palette Swatches (Click to copy HEX):</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {activeCaseStudyProject.caseStudy?.colorPalette?.map((col) => (
                      <button
                        key={col.hex}
                        onClick={() => handleCopyHex(col.hex)}
                        className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-left space-y-2 hover:border-[#FF6B6B] transition-all"
                      >
                        <div className="w-full h-10 rounded-xl shadow-inner border border-slate-200/40" style={{ backgroundColor: col.hex }} />
                        <div className="text-xs">
                          <p className="font-bold">{col.name}</p>
                          <p className="font-mono text-[10px] text-slate-400 flex items-center justify-between">
                            <span>{col.hex}</span>
                            {copiedHex === col.hex ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Component States Simulator */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3">
                  <p className="text-xs font-mono font-bold text-slate-500 uppercase">Interactive Component States:</p>
                  <div className="flex gap-2 flex-wrap text-xs">
                    {(['default', 'hover', 'active', 'disabled', 'error'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setActiveComponentState(st)}
                        className={`px-3 py-1 rounded-lg font-mono font-bold ${activeComponentState === st ? 'bg-[#FF6B6B] text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex justify-center">
                    <button
                      disabled={activeComponentState === 'disabled'}
                      className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all ${
                        activeComponentState === 'default' && 'bg-[#FF6B6B] text-white'
                      } ${activeComponentState === 'hover' && 'bg-[#e05858] text-white shadow-md'} ${
                        activeComponentState === 'active' && 'bg-slate-900 text-white scale-95'
                      } ${activeComponentState === 'disabled' && 'bg-slate-300 text-slate-500 cursor-not-allowed'} ${
                        activeComponentState === 'error' && 'bg-rose-600 text-white ring-2 ring-rose-400'
                      }`}
                    >
                      Sample Button Component ({activeComponentState})
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: DESIGN DECISIONS */}
            {caseStudyTab === 'decisions' && (
              <div className="space-y-4">
                {activeCaseStudyProject.caseStudy?.designDecisions?.map((dec, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
                    <p className="font-bold text-sm text-[#FF6B6B]">Decision #{i + 1}: {dec.decision}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white">Reason:</strong> {dec.reason}
                    </p>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                      ✓ Result: {dec.result}
                    </p>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      )}

      {/* ============================================================
          INTERACTIVE PROTOTYPE SIMULATOR MODAL
      ============================================================ */}
      {activePrototypeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-2xl w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActivePrototypeProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[#FF6B6B] font-mono text-xs font-bold uppercase mb-1">
              <Smartphone className="w-4 h-4" /> Live Mobile Prototype Simulator
            </div>
            <h3 className="text-xl font-extrabold font-poppins mb-4">
              {activePrototypeProject.title}
            </h3>

            {/* Smartphone Device Frame */}
            <div className="w-full max-w-sm mx-auto bg-slate-950 rounded-[36px] p-4 border-4 border-slate-800 shadow-2xl space-y-3">
              {/* Camera Notch */}
              <div className="w-20 h-3.5 bg-slate-900 rounded-full mx-auto flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-slate-950" />
              </div>

              {/* Viewport Content */}
              <div className="bg-slate-900 text-white rounded-[24px] p-4 min-h-[340px] space-y-3 font-sans border border-slate-800 flex flex-col justify-between">
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-extrabold text-[#00C9A7]">
                      {activePrototypeProject.caseStudy?.screens?.[prototypeScreenIndex]?.title}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {prototypeScreenIndex + 1}/4
                    </span>
                  </div>

                  <p className="text-xs text-slate-300">
                    {activePrototypeProject.caseStudy?.screens?.[prototypeScreenIndex]?.desc}
                  </p>

                  {/* Interactive Buttons/Controls inside Phone */}
                  <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs space-y-2">
                    <p className="font-bold text-[#FF6B6B]">Interactive Screen Action:</p>
                    <button
                      onClick={() => {
                        soundFx.playChime();
                        setSimulatedCartCount((c) => c + 1);
                        setSimulatedAddedAlert(true);
                        setTimeout(() => setSimulatedAddedAlert(false), 1500);
                      }}
                      className="w-full py-2 rounded-lg bg-[#FF6B6B] text-white font-bold text-xs"
                    >
                      + Tap to Add Item to Cart ({simulatedCartCount})
                    </button>
                    {simulatedAddedAlert && (
                      <p className="text-[10px] text-emerald-400 font-mono text-center">
                        ✓ Cart updated in prototype state!
                      </p>
                    )}
                  </div>
                </div>

                {/* Screen Switcher inside Phone */}
                <div className="flex gap-1 pt-2 border-t border-slate-800">
                  {activePrototypeProject.caseStudy?.screens?.map((scr, idx) => (
                    <button
                      key={scr.id}
                      onClick={() => {
                        soundFx.playClick();
                        setPrototypeScreenIndex(idx);
                      }}
                      className={`flex-1 py-1 rounded text-[9px] font-mono font-bold transition-all ${
                        prototypeScreenIndex === idx
                          ? 'bg-[#00C9A7] text-slate-950'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      Sc {idx + 1}
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* External Figma Link Button */}
            <div className="mt-6 flex justify-between items-center text-xs font-bold">
              <a
                href={activePrototypeProject.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF6B6B] hover:underline flex items-center gap-1"
              >
                Open Interactive Prototype in Figma ↗
              </a>

              <button
                onClick={() => setActivePrototypeProject(null)}
                className="px-4 py-2 rounded-xl bg-[#FF6B6B] text-white"
              >
                Close Simulator
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
