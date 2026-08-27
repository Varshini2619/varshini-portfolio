import React, { useState, useEffect } from 'react';
import { LOGO_GALLERY, SHAVIRAWORKS_BRAND_DATA } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { LogoItem } from '../types';
import { soundFx } from '../utils/soundEffects';
import {
  Sparkles,
  Leaf,
  HeartHandshake,
  Zap,
  Cpu,
  Sun,
  Palette,
  Eye,
  X,
  Check,
  Copy,
  Search,
  PenTool,
  Figma,
  ChevronRight,
  ChevronLeft,
  Layers,
  LayoutGrid,
  Sliders,
  Laptop,
  ArrowRight,
  ExternalLink,
  BookOpen,
  FolderKanban,
  Code2,
  CheckCircle2,
  Brush,
  Wrench,
  Grid,
  Smartphone,
  Box,
  Image as ImageIcon
} from 'lucide-react';

export const LogoGallerySection: React.FC = () => {
  // Main Studio View Tabs
  const [activeTab, setActiveTab] = useState<'gallery' | 'shavira' | 'sketch' | 'board' | 'tokens' | 'philosophy'>('gallery');
  
  // Gallery Filters
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Selected Logo Case Study Modal State
  const [selectedLogo, setSelectedLogo] = useState<LogoItem | null>(null);
  const [selectedLogoIndex, setSelectedLogoIndex] = useState<number>(0);

  // Interactive Sketch-to-Final Slider State
  const [sketchProgress, setSketchProgress] = useState<number>(100); // 0 = Sketch, 50 = Grid, 100 = Final
  const [heroTransformationStep, setHeroTransformationStep] = useState<number>(3); // 0: Sketch, 1: Concept, 2: Refinement, 3: Final

  // Color Copy Feedback State
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Live Typography Custom Preview Text
  const [customTypographyText, setCustomTypographyText] = useState<string>('Where Ideas Get Their Identity');

  const categories = ['All', 'Branding', 'Logo Design', 'Visual Identity', 'Technology', 'Healthcare', 'Fashion & Apparel', 'Beauty & Wellness', 'Organic & Grocery'];

  const getLogoIcon = (iconType: string) => {
    switch (iconType) {
      case 'Leaf': return Leaf;
      case 'HeartHandshake': return HeartHandshake;
      case 'Zap': return Zap;
      case 'Cpu': return Cpu;
      case 'Sparkles': return Sparkles;
      case 'Sun': return Sun;
      default: return Sparkles;
    }
  };

  const filteredLogos = LOGO_GALLERY.filter((logo) => {
    const matchesCategory = selectedCategory === 'All' || logo.category === selectedCategory || (selectedCategory === 'Logo Design' && logo.id !== 'shaviraworks-item');
    const matchesSearch = logo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          logo.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          logo.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyColor = (hex: string) => {
    soundFx.playChime();
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const openLogoModal = (logo: LogoItem) => {
    soundFx.playChime();
    const idx = LOGO_GALLERY.findIndex((l) => l.id === logo.id);
    setSelectedLogoIndex(idx >= 0 ? idx : 0);
    setSelectedLogo(logo);
  };

  const navigateLogoModal = (direction: 'prev' | 'next') => {
    soundFx.playClick();
    let nextIdx = direction === 'next' ? selectedLogoIndex + 1 : selectedLogoIndex - 1;
    if (nextIdx < 0) nextIdx = LOGO_GALLERY.length - 1;
    if (nextIdx >= LOGO_GALLERY.length) nextIdx = 0;
    setSelectedLogoIndex(nextIdx);
    setSelectedLogo(LOGO_GALLERY[nextIdx]);
  };

  // Keyboard controls for modal navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedLogo) return;
      if (e.key === 'Escape') setSelectedLogo(null);
      if (e.key === 'ArrowRight') navigateLogoModal('next');
      if (e.key === 'ArrowLeft') navigateLogoModal('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLogo, selectedLogoIndex]);

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="logos" className="py-20 bg-slate-50/80 dark:bg-slate-900/80 border-y border-slate-200/80 dark:border-slate-800 relative overflow-hidden">
      
      {/* Studio Background Ambient Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-purple-500/10 via-indigo-500/5 to-transparent pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* STORY ROAD TRANSITION BANNER FROM CHAPTER 08 (MY TOOLKIT) */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950/90 via-slate-900/95 to-indigo-950 text-white shadow-2xl border border-purple-500/20 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold border border-purple-500/30">
                  CHAPTER 08 ➔ CHAPTER 09
                </span>
                <span className="text-xs text-slate-400 font-mono">Story Road Transition</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-bold font-poppins text-white">
                "Technology is one part of what I create... But sometimes, I start with a blank page." 🎨
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Varshini closes her developer toolbox, picks up her sketchbook, pencil, and laptop, and steps into her creative design studio. Here, ideas transform from pencil sketches into visual identities.
              </p>
            </div>

            {/* Character Mascot Story Bubble */}
            <div className="flex items-center gap-4 bg-white/10 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0">
              <div className="w-12 h-12 rounded-full bg-purple-600/30 border border-purple-400/40 flex items-center justify-center text-2xl">
                🎨
              </div>
              <div className="text-xs text-slate-200">
                <p className="font-semibold text-purple-300 mb-1">Varshini says:</p>
                <p className="italic font-serif text-sm">"Every design starts somewhere. Let's see how ideas get their identity!"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="logos"
          sectionTitle="Chapter 09: Where Ideas Get Their Identity"
          defaultPose="pointing"
        />

        {/* Section Header Title & Taglines */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs tracking-wider shadow-sm">
                CHAPTER 09
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                BRAND & VISUAL DESIGN
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-white tracking-tight">
              Where Ideas <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">Get Their Identity</span> ✏️
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              "Before people remember a product, they often remember how it feels." Exploring logos, brand identities, typography, color swatches, and design systems created for clients and studio projects.
            </p>
          </div>

          {/* Studio Navigation Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm self-start lg:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('gallery'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'gallery' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" /> Logo Gallery
            </button>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('shavira'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'shavira' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-pink-300" /> ShaviraWorks Brand
            </button>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('sketch'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'sketch' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <PenTool className="w-4 h-4" /> Sketch ➔ Final
            </button>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('tokens'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'tokens' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Palette className="w-4 h-4" /> Colors & Typography
            </button>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('board'); }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'board' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Figma className="w-4 h-4" /> Studio Design Board
            </button>
          </div>
        </div>

        {/* HERO ANIMATED DESIGN BOARD: SKETCH -> CONCEPT -> REFINEMENT -> FINAL */}
        <div className="mb-12 bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700/80 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            {/* Left Column: Hero Copy & Character Dialogue */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 text-xs font-bold border border-purple-200 dark:border-purple-800">
                <Brush className="w-3.5 h-3.5" /> Interactive Design Transformation
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-poppins">
                "Every design starts somewhere."
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                "Sometimes it's just a rough pencil sketch on paper. Then I refine the grid, align geometric proportions, and assign brand color tokens until the idea starts to feel right."
              </p>

              {/* Transformation Stage Selector Controls */}
              <div className="space-y-2 pt-2">
                <p className="text-xs font-mono font-bold uppercase text-slate-400">Click Stage to Preview Evolution:</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { step: 0, label: '1. Pencil Sketch', icon: '✏️' },
                    { step: 1, label: '2. Vector Grid', icon: '📐' },
                    { step: 2, label: '3. Geometry Curve', icon: '✨' },
                    { step: 3, label: '4. Final Identity', icon: '🎨' },
                  ].map((s) => (
                    <button
                      key={s.step}
                      onClick={() => {
                        soundFx.playClick();
                        setHeroTransformationStep(s.step);
                      }}
                      className={`p-2.5 rounded-xl text-xs font-bold transition-all border text-left flex items-center gap-2 ${
                        heroTransformationStep === s.step
                          ? 'bg-purple-600 text-white border-purple-600 shadow-md'
                          : 'bg-slate-50 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{s.icon}</span>
                      <span className="truncate">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live Animated Design Board Canvas */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white font-mono text-xs space-y-4 shadow-2xl border border-slate-700 relative min-h-[260px] flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-slate-400">
                <span className="flex items-center gap-2"><Figma className="w-4 h-4 text-purple-400" /> ShaviraWorks_Identity_Evolution.fig</span>
                <span className="text-[10px] text-emerald-400">● Stage 0{heroTransformationStep + 1} / 04 Active</span>
              </div>

              {/* Dynamic Display Canvas depending on heroTransformationStep */}
              <div className="py-8 flex flex-col items-center justify-center text-center space-y-3 my-auto">
                {heroTransformationStep === 0 && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="w-20 h-20 mx-auto rounded-2xl border-2 border-dashed border-slate-500 bg-slate-800/80 flex items-center justify-center text-3xl opacity-75">
                      ✏️
                    </div>
                    <p className="text-xs text-purple-300 font-mono">Stage 01: Raw Hand-Drawn Pencil Sketch</p>
                    <p className="text-[11px] text-slate-400 font-sans max-w-xs">Brainstorming interlocking curves and letterform connections in sketchbook.</p>
                  </div>
                )}

                {heroTransformationStep === 1 && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="w-20 h-20 mx-auto rounded-2xl border border-indigo-400/50 bg-indigo-950/40 flex items-center justify-center relative overflow-hidden">
                      <Grid className="w-12 h-12 text-indigo-400/60" />
                      <span className="absolute text-xs font-mono text-indigo-300">Golden Arc</span>
                    </div>
                    <p className="text-xs text-indigo-300 font-mono">Stage 02: Precision Vector Grid & Golden Ratio Arcs</p>
                    <p className="text-[11px] text-slate-400 font-sans max-w-xs">Plotting 45-degree angle paths and circle intersections in vector editor.</p>
                  </div>
                )}

                {heroTransformationStep === 2 && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-purple-900/40 border border-purple-400 flex items-center justify-center text-2xl shadow-lg">
                      ✨
                    </div>
                    <p className="text-xs text-purple-300 font-mono">Stage 03: Vector Curve Refinement & Node Cleanup</p>
                    <p className="text-[11px] text-slate-400 font-sans max-w-xs">Smoothing Bezier handles and testing optical balance at 16px favicon scale.</p>
                  </div>
                )}

                {heroTransformationStep === 3 && (
                  <div className="space-y-2 animate-fade-in">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center text-3xl shadow-xl shadow-indigo-500/30">
                      <Sparkles className="w-10 h-10 animate-pulse" />
                    </div>
                    <p className="text-xs text-emerald-400 font-mono">Stage 04: Final Brand Identity & Color Tokens Applied!</p>
                    <p className="text-[11px] text-slate-300 font-sans max-w-xs">ShaviraWorks signature mark with indigo & magenta gradient tokens.</p>
                  </div>
                )}
              </div>

              {/* Progress Step Bar */}
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-300"
                  style={{ width: `${((heroTransformationStep + 1) / 4) * 100}%` }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* TAB 1: INTERACTIVE LOGO GALLERY */}
        {activeTab === 'gallery' && (
          <div className="space-y-8">
            
            {/* Filter Pills & Search Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { soundFx.playClick(); setSelectedCategory(cat); }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-64">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search a brand or logo..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Logo Gallery Cards Grid (Varied Presentation Layouts) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredLogos.map((logo) => {
                return (
                  <div
                    key={logo.id}
                    onClick={() => openLogoModal(logo)}
                    className="group bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden"
                  >
                    {/* Logo Image Container */}
                    <div className="py-6 flex flex-col items-center justify-center text-center space-y-3 my-auto">
                      {logo.image ? (
                        <img
                          src={logo.image}
                          alt={logo.name}
                          className="w-32 h-32 object-contain rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div
                          className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: logo.colors[2] || '#EEF2FF', color: logo.colors[0] }}
                        >
                          <Sparkles className="w-10 h-10" />
                        </div>
                      )}

                      <div>
                        <h4 className="text-lg font-bold font-poppins text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {logo.name}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{logo.subtitle}</p>
                      </div>
                    </div>

                    {/* Bottom Color Swatches Bar */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5">
                        {logo.colors.map((c, i) => (
                          <span
                            key={i}
                            className="w-4 h-4 rounded-full border border-white dark:border-slate-700 shadow-xs"
                            style={{ backgroundColor: c }}
                            title={`HEX: ${c}`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">{logo.colors[0]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: SHAVIRAWORKS FEATURED BRAND IDENTITY */}
        {activeTab === 'shavira' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-700">
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono text-xs font-bold">
                  SIGNATURE STUDIO BRAND IDENTITY
                </span>
                <h3 className="text-3xl font-extrabold font-poppins text-slate-900 dark:text-white">
                  ShaviraWorks <span className="text-indigo-600 dark:text-indigo-400">Brand System</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl">
                  {SHAVIRAWORKS_BRAND_DATA.brandConcept}
                </p>
              </div>

              <button
                onClick={() => openLogoModal(SHAVIRAWORKS_BRAND_DATA)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-opacity flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> Open Full Case Study Lightbox
              </button>
            </div>

            {/* ShaviraWorks Brand Assets Showcase Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              
              {/* Card 1: Logo Mark */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 border border-slate-700 text-center flex flex-col justify-center">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center text-3xl shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-base font-bold font-poppins">Signature Mark</h4>
                <p className="text-xs text-slate-300">Monogram curves blending tech precision with creative art.</p>
              </div>

              {/* Card 2: Primary Tokens */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3 border border-slate-700">
                <span className="text-xs font-mono font-bold text-purple-400 uppercase">Brand Color Tokens</span>
                <div className="grid grid-cols-2 gap-2">
                  {SHAVIRAWORKS_BRAND_DATA.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => handleCopyColor(c)}
                      className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-center hover:scale-102 transition-transform"
                    >
                      <div className="w-full h-5 rounded-md mb-1" style={{ backgroundColor: c }} />
                      <span className="text-[10px] font-mono text-slate-300 uppercase">{c}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Card 3: Typography Pairings */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-2 border border-slate-700">
                <span className="text-xs font-mono font-bold text-pink-400 uppercase">Typography Hierarchy</span>
                <p className="text-sm font-poppins font-extrabold text-white">Poppins / Playfair</p>
                <p className="text-xs font-sans text-slate-300">Inter Regular UI Body</p>
                <p className="text-[10px] font-mono text-emerald-400">Fira Code Token Accent</p>
              </div>

              {/* Card 4: UI Bridge Connection */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-2 border border-slate-700">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase">UI System Bridge</span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {SHAVIRAWORKS_BRAND_DATA.uiBridgeNote}
                </p>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: SKETCH TO FINAL INTERACTIVE COMPARISON SLIDER */}
        {activeTab === 'sketch' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl space-y-8">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-bold">
                INTERACTIVE COMPARISON SLIDER
              </span>
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                From Pencil Sketch ✏️ to Vector Identity 🎨
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Drag the slider below to see how raw sketchbook lines transform into crisp vector marks.
              </p>
            </div>

            {/* Interactive Slider Control */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-6 border border-slate-700">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-300">✏️ 0% Raw Pencil Sketch</span>
                <span className="text-purple-300">📐 50% Vector Grid Alignment</span>
                <span className="text-emerald-400">🎨 100% Final Brand Mark</span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sketchProgress}
                onChange={(e) => setSketchProgress(Number(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />

              {/* Dynamic Comparison Visual Box */}
              <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center text-center min-h-[220px]">
                {sketchProgress < 33 && (
                  <div className="space-y-3 animate-fade-in">
                    <div className="w-24 h-24 mx-auto rounded-2xl border-2 border-dashed border-amber-400/80 bg-amber-950/30 flex items-center justify-center text-4xl">
                      ✏️
                    </div>
                    <p className="text-xs font-mono text-amber-300">Raw Sketchbook Stage ({sketchProgress}%)</p>
                    <p className="text-xs text-slate-400 font-sans max-w-sm">Hand-drawn graphite loops capturing initial brand ideas.</p>
                  </div>
                )}

                {sketchProgress >= 33 && sketchProgress < 66 && (
                  <div className="space-y-3 animate-fade-in">
                    <div className="w-24 h-24 mx-auto rounded-2xl border border-indigo-400 bg-indigo-950/50 flex items-center justify-center text-3xl">
                      📐
                    </div>
                    <p className="text-xs font-mono text-indigo-300">Vector Grid Stage ({sketchProgress}%)</p>
                    <p className="text-xs text-slate-400 font-sans max-w-sm">Aligning Bezier curves and golden ratio circle measurements.</p>
                  </div>
                )}

                {sketchProgress >= 66 && (
                  <div className="space-y-3 animate-fade-in">
                    <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-center text-4xl shadow-xl shadow-indigo-500/20">
                      ✨
                    </div>
                    <p className="text-xs font-mono text-emerald-400">Final Vector Identity Stage ({sketchProgress}%)</p>
                    <p className="text-xs text-slate-300 font-sans max-w-sm">Polished brand logo mark with vibrant brand color tokens!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: BRAND COLOR SWATCHES & LIVE TYPOGRAPHY SHOWCASE */}
        {activeTab === 'tokens' && (
          <div className="space-y-8">
            
            {/* Color Swatches Grid with Click-to-Copy */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white flex items-center gap-2">
                    <Palette className="w-5 h-5 text-indigo-500" /> Brand Color Tokens
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">Click any swatch to copy HEX value to clipboard.</p>
                </div>

                {copiedHex && (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold animate-pulse">
                    Copied {copiedHex}!
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
                {[
                  { name: 'Studio Indigo', hex: '#6C63FF', role: 'Primary Brand Token' },
                  { name: 'Magenta Rose', hex: '#EC4899', role: 'Creative Accent' },
                  { name: 'Emerald Fresh', hex: '#10B981', role: 'Eco & Growth' },
                  { name: 'Royal Violet', hex: '#8B5CF6', role: 'Luxury Fashion' },
                  { name: 'Warm Amber', hex: '#F59E0B', role: 'Sunlight & Radiance' },
                  { name: 'Cloud Teal', hex: '#00C9A7', role: 'Tech & Infrastructure' },
                ].map((swatch, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleCopyColor(swatch.hex)}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:scale-105 transition-all text-left group"
                  >
                    <div className="w-full h-12 rounded-xl mb-2 shadow-sm" style={{ backgroundColor: swatch.hex }} />
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{swatch.name}</p>
                    <p className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{swatch.hex}</p>
                    <p className="text-[9px] text-slate-400 truncate">{swatch.role}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Typography Showcase ("Type & Personality") */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-md space-y-6">
              <div className="space-y-2">
                <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-500" /> Type & Personality
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Type custom preview text below to test font specimens used in Varshini's brand identities.
                </p>

                <input
                  type="text"
                  value={customTypographyText}
                  onChange={(e) => setCustomTypographyText(e.target.value)}
                  placeholder="Type preview text here..."
                  className="w-full max-w-md px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase">Poppins / Playfair Display</span>
                  <p className="text-lg font-bold font-poppins text-slate-900 dark:text-white line-clamp-2">
                    {customTypographyText || 'Where Ideas Get Their Identity'}
                  </p>
                  <p className="text-[10px] text-slate-500">Usage: Brand Logotypes & Main Headlines</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase">Inter / Plus Jakarta Sans</span>
                  <p className="text-sm font-sans font-medium text-slate-800 dark:text-slate-200 line-clamp-2">
                    {customTypographyText || 'Where Ideas Get Their Identity'}
                  </p>
                  <p className="text-[10px] text-slate-500">Usage: UI Components & Subtitles</p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
                  <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase">Fira Code / Mono</span>
                  <p className="text-xs font-mono text-slate-700 dark:text-slate-300 line-clamp-2">
                    {customTypographyText || 'Where Ideas Get Their Identity'}
                  </p>
                  <p className="text-[10px] text-slate-500">Usage: Technical Tokens & Code Comments</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 5: STUDIO DESIGN BOARD */}
        {activeTab === 'board' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 font-mono text-xs font-bold">
                VIRTUAL FIGMA CANVAS
              </span>
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                Varshini's Studio Design Board 📐
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                A designer's desk board displaying moodboard inspiration, sticky notes, color swatches, and vector assets.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-900 text-white font-mono text-xs space-y-6 shadow-2xl border border-slate-700 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-slate-400">
                <span className="flex items-center gap-2"><Figma className="w-4 h-4 text-purple-400" /> Studio_Moodboard_Canvas.fig</span>
                <span className="text-[10px] text-emerald-400">● 100% Zoom • Editable System</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                
                {/* Sticky Note 1 */}
                <div className="p-4 rounded-2xl bg-amber-400 text-slate-900 space-y-2 shadow-md transform -rotate-1">
                  <p className="text-xs font-bold font-mono">📌 Design Rule #1</p>
                  <p className="text-xs font-sans italic">"A logo should work in solid black, in white, and at 16px favicon size before adding colors."</p>
                </div>

                {/* Sticky Note 2 */}
                <div className="p-4 rounded-2xl bg-purple-400 text-slate-900 space-y-2 shadow-md transform rotate-1">
                  <p className="text-xs font-bold font-mono">📌 Design Rule #2</p>
                  <p className="text-xs font-sans italic">"Typography sets the voice. Clean hierarchy guides the eye naturally."</p>
                </div>

                {/* Sticky Note 3 */}
                <div className="p-4 rounded-2xl bg-emerald-400 text-slate-900 space-y-2 shadow-md transform -rotate-1">
                  <p className="text-xs font-bold font-mono">📌 Design Rule #3</p>
                  <p className="text-xs font-sans italic">"Branding doesn't end at the logo — it extends into the UI component system."</p>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>

      {/* DETAILED LOGO CASE STUDY MODAL / LIGHTBOX */}
      {selectedLogo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-6">
            
            {/* Modal Controls */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-bold">
                  CASE STUDY {selectedLogoIndex + 1} / {LOGO_GALLERY.length}
                </span>
                <span className="text-xs text-slate-400 font-mono">{selectedLogo.category}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateLogoModal('prev')}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  title="Previous Logo (Left Arrow)"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => navigateLogoModal('next')}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                  title="Next Logo (Right Arrow)"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setSelectedLogo(null)}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white ml-2"
                  title="Close Case Study (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Logo Emblem Header */}
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {(() => {
                const IconComp = getLogoIcon(selectedLogo.iconType);
                return (
                  <div
                    className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-xl shrink-0"
                    style={{ backgroundColor: selectedLogo.colors[2] || '#EEF2FF', color: selectedLogo.colors[0] }}
                  >
                    <IconComp className="w-12 h-12" />
                  </div>
                );
              })()}

              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-3xl font-extrabold font-poppins">{selectedLogo.name}</h3>
                <p className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">{selectedLogo.subtitle}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
                  {selectedLogo.brandConcept || selectedLogo.description}
                </p>
              </div>
            </div>

            {/* Design Objectives & Process Steps */}
            {selectedLogo.processSteps && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Design Process Stages:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedLogo.processSteps.map((p, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-mono font-bold flex items-center justify-center">{p.stage}</span>
                        <p className="text-xs font-bold">{p.title}</p>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-normal">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Color Swatches */}
            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Brand Color Tokens:</h4>
              <div className="flex gap-2">
                {selectedLogo.colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => handleCopyColor(c)}
                    className="flex-1 p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center hover:scale-102 transition-transform"
                  >
                    <div className="w-full h-8 rounded-xl mb-1 shadow-xs" style={{ backgroundColor: c }} />
                    <span className="text-[10px] font-mono text-slate-700 dark:text-slate-300 uppercase">{c}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mockups Preview */}
            {selectedLogo.mockups && (
              <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Real-World Brand Applications:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedLogo.mockups.map((m, idx) => (
                    <div key={idx} className="p-4 rounded-2xl text-white space-y-1 shadow-md" style={{ backgroundColor: m.previewColor }}>
                      <span className="text-[10px] font-mono opacity-80 uppercase">{m.type}</span>
                      <p className="text-xs font-bold">{m.title}</p>
                      <p className="text-[11px] opacity-90">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* UI Bridge Note */}
            {selectedLogo.uiBridgeNote && (
              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200">
                <strong className="font-bold">UI System Connection: </strong> {selectedLogo.uiBridgeNote}
              </div>
            )}

            {/* Close Button */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedLogo(null)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs hover:opacity-90"
              >
                Close Case Study Lightbox
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FINAL STORY STATEMENT & CHAPTER 10 TRANSITION BUTTON */}
      <div className="mt-16 pt-10 border-t border-slate-200/80 dark:border-slate-800 text-center space-y-6 max-w-4xl mx-auto px-4">
        <div className="space-y-3">
          <h3 className="text-2xl font-extrabold font-poppins text-slate-900 dark:text-white">
            "From a sketch... to a screen... to a complete experience." 🚀
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Varshini steps back from her design board, looks at all the brand identities and digital interfaces created, and smiles.
          </p>
          <p className="text-sm italic font-serif text-indigo-600 dark:text-indigo-400">
            "But there's one thing I haven't shown you yet... Me."
          </p>
        </div>

        <div className="flex items-center justify-center pt-2">
          <button
            onClick={() => scrollToSection('achievements')}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-teal-500 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/20 hover:scale-102 transition-all flex items-center gap-2 group"
          >
            Continue to Chapter 10: Milestones & About ➔
          </button>
        </div>
      </div>

    </section>
  );
};
