import React, { useState } from 'react';
import { SKILLS_DATA } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { Skill } from '../types';
import { soundFx } from '../utils/soundEffects';
import {
  Search,
  Code2,
  Smartphone,
  FileCode,
  FileSpreadsheet,
  Layout,
  Atom,
  Server,
  Palette,
  BrainCircuit,
  Eye,
  Scan,
  Database,
  GitBranch,
  Figma,
  Tablet,
  CheckCircle2,
  Terminal,
  Sparkles,
  X,
  Play,
  ArrowRight,
  Layers,
  Wrench,
  ChevronRight,
  Monitor,
  Cpu,
  FileText,
  Check,
  FolderKanban,
  Box,
  Laptop,
  Feather,
  Workflow,
  Network,
  Download,
  BookOpen,
  Lightbulb,
  ExternalLink
} from 'lucide-react';

interface SkillsSectionProps {
  onOpenResume?: () => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onOpenResume }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null);
  const [activeTab, setActiveTab] = useState<'toolkit' | 'matrix' | 'workstation' | 'demos'>('toolkit');
  const [isToolboxOpen, setIsToolboxOpen] = useState(true);

  // Interactive Demo States
  const [demoStep, setDemoStep] = useState<number>(0);
  const [demoActiveLayer, setDemoActiveLayer] = useState<'html' | 'css' | 'js' | 'react'>('react');
  const [demoBackendStage, setDemoBackendStage] = useState<'client' | 'api' | 'server' | 'db'>('client');

  const categories = [
    'All',
    'Programming',
    'Frontend',
    'Backend',
    'Databases',
    'Mobile',
    'UI/UX & Design',
    'Tools & Workflow',
    'AI & AR',
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return Code2;
      case 'Smartphone': return Smartphone;
      case 'FileCode': return FileCode;
      case 'FileSpreadsheet': return FileSpreadsheet;
      case 'Layout': return Layout;
      case 'Atom': return Atom;
      case 'Server': return Server;
      case 'Palette': return Palette;
      case 'BrainCircuit': return BrainCircuit;
      case 'Eye': return Eye;
      case 'Scan': return Scan;
      case 'Database': return Database;
      case 'GitBranch': return GitBranch;
      case 'Figma': return Figma;
      case 'Tablet': return Tablet;
      default: return Code2;
    }
  };

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory || (selectedCategory === 'Mobile' && skill.category === 'Android');
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.highlight.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (skill.usageDescription && skill.usageDescription.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="skills" className="py-20 bg-slate-50/80 dark:bg-slate-900/80 border-y border-slate-200/80 dark:border-slate-800 relative overflow-hidden">
      {/* Soft Ambient Background Light Effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-teal-500/10 pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Story Road Transition Banner from Chapter 07 (Preetha Physiotherapy) */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900/90 via-slate-900/95 to-slate-900 text-white shadow-2xl border border-indigo-500/20 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold border border-indigo-500/30">
                  CHAPTER 07 ➔ CHAPTER 08
                </span>
                <span className="text-xs text-slate-400 font-mono">Story Transition</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-poppins text-white">
                "Not every project is just code... but every project needs the right tools."
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                After designing Preetha Physiotherapy's healthcare management portal, Varshini closes her laptop, steps back onto the hand-drawn portfolio road, and opens her interactive developer & design toolkit.
              </p>
            </div>

            {/* Mascot Transition Bubble */}
            <div className="flex items-center gap-4 bg-white/10 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0">
              <div className="w-12 h-12 rounded-full bg-indigo-600/30 border border-indigo-400/40 flex items-center justify-center text-2xl">
                🧰
              </div>
              <div className="text-xs text-slate-200">
                <p className="font-semibold text-indigo-300 mb-1">Varshini says:</p>
                <p className="italic font-serif text-sm">"So... what do I actually use to build all of this? Let's open my toolkit!"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="skills"
          sectionTitle="Chapter 08: What I Use to Bring Ideas to Life"
          defaultPose="standing"
        />

        {/* Section Title & Main Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs tracking-wider shadow-sm">
                CHAPTER 08
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                MY TOOLKIT
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-white tracking-tight">
              What I Use to <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-500 bg-clip-text text-transparent">Bring Ideas to Life</span> 🛠️
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              Every idea needs the right tools. Here are the programming languages, frontend frameworks, backend engines, database systems, design software, and AI models I use to transform ideas into experiences.
            </p>
          </div>

          {/* Tab View Switcher */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm self-start lg:self-auto overflow-x-auto max-w-full">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('toolkit');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'toolkit'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Wrench className="w-4 h-4" /> Interactive Toolkit
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('matrix');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'matrix'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Network className="w-4 h-4" /> Skills-Projects Matrix
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('workstation');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'workstation'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Laptop className="w-4 h-4" /> Design & Code Station
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('demos');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'demos'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Play className="w-4 h-4" /> Interactive Demos
            </button>
          </div>
        </div>

        {/* HERO INTERACTIVE ILLUSTRATED TOOLBOX WORKSPACE */}
        <div className="mb-12 bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700/80 shadow-xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Illustrated Developer Toolbox Desk Visual */}
            <div className="w-full lg:w-1/2 flex flex-col items-center text-center lg:items-start lg:text-left space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-200 dark:border-indigo-800">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Illustrated Workspace
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-poppins">
                {isToolboxOpen ? "Varshini's Open Toolbox 🧰" : "Varshini's Closed Toolbox 💼"}
              </h3>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {isToolboxOpen
                  ? "The toolbox is open! Explore categories or click on any skill badge to see the exact real-world projects where Varshini applied it."
                  : "Click the button below to unpack all tools, frameworks, and design applications into position."}
              </p>

              {/* Action Toggle Button for Toolbox */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setIsToolboxOpen(!isToolboxOpen);
                  }}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-all flex items-center gap-2"
                >
                  <Wrench className="w-4 h-4" />
                  {isToolboxOpen ? "Pack Up Toolbox" : "Unpack My Toolkit ✨"}
                </button>

                {onOpenResume && (
                  <button
                    onClick={() => {
                      soundFx.playClick();
                      onOpenResume();
                    }}
                    className="px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-600 transition-all flex items-center gap-2 border border-slate-300 dark:border-slate-600"
                  >
                    <Download className="w-4 h-4 text-indigo-500" />
                    View Full Resume 📄
                  </button>
                )}
              </div>
            </div>

            {/* Floating Illustrated Tool Icons Grid Mockup */}
            <div className="w-full lg:w-1/2 relative min-h-[220px] flex items-center justify-center p-6 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-dashed border-indigo-300 dark:border-indigo-800">
              {isToolboxOpen ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 w-full">
                  {[
                    { name: 'Kotlin', icon: Smartphone, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/50' },
                    { name: 'React', icon: Atom, color: 'text-cyan-500 bg-cyan-50 dark:bg-cyan-950/50' },
                    { name: 'Node.js', icon: Server, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50' },
                    { name: 'Figma', icon: Figma, color: 'text-pink-500 bg-pink-50 dark:bg-pink-950/50' },
                    { name: 'Java', icon: Code2, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/50' },
                    { name: 'MongoDB', icon: Database, color: 'text-green-500 bg-green-50 dark:bg-green-950/50' },
                    { name: 'TensorFlow', icon: BrainCircuit, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/50' },
                    { name: 'Tailwind', icon: Palette, color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/50' },
                  ].map((item, idx) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border border-slate-200 dark:border-slate-700 ${item.color} flex flex-col items-center justify-center text-center shadow-sm hover:scale-105 transition-all cursor-pointer`}
                        onClick={() => {
                          const skill = SKILLS_DATA.find((s) => s.name.toLowerCase().includes(item.name.toLowerCase()));
                          if (skill) setActiveSkill(skill);
                        }}
                      >
                        <IconComp className="w-6 h-6 mb-1" />
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center space-y-3 py-6">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-3xl shadow-inner">
                    🧰
                  </div>
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Toolbox is currently packed. Click "Unpack My Toolkit" to release tools!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* TAB CONTENT 1: INTERACTIVE TOOLKIT CARDS */}
        {activeTab === 'toolkit' && (
          <div className="space-y-8">
            
            {/* Search & Category Filter Controls */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
              
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      soundFx.playClick();
                      setSelectedCategory(category);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      selectedCategory === category
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Instant Search Bar */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search a technology..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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

            {/* Qualitative Skill Cards Grid (NO Arbitrary Percentage Bars!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredSkills.map((skill, index) => {
                const IconComponent = getIcon(skill.iconName);
                return (
                  <div
                    key={index}
                    onClick={() => {
                      soundFx.playClick();
                      setActiveSkill(skill);
                    }}
                    className="group bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/80 hover:border-indigo-500 dark:hover:border-indigo-400 shadow-sm hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="space-y-3">
                      
                      {/* Top Header Row */}
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-700/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <IconComponent className="w-5 h-5" />
                        </div>

                        {/* Qualitative Experience Badge (Honest Labels) */}
                        <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold ${skill.badgeColor || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'}`}>
                          {skill.experienceLabel || 'Used in Projects'}
                        </span>
                      </div>

                      {/* Title & Category */}
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors font-poppins">
                          {skill.name}
                        </h4>
                        <span className="text-xs text-slate-400 font-medium">{skill.category}</span>
                      </div>

                      {/* Highlight Description */}
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                        {skill.highlight}
                      </p>
                    </div>

                    {/* Bottom Project Link Indicator */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                      <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
                        <FolderKanban className="w-3.5 h-3.5 text-indigo-500" />
                        {skill.projectsList ? `${skill.projectsList.length} Projects` : (skill.relatedProject ? skill.relatedProject.name : 'Used in Portfolio')}
                      </span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                        Details <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Currently Exploring / Learning Indicator Section */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/90 to-indigo-900 text-white shadow-xl border border-purple-500/20">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-mono font-bold">
                      GROWTH MINDSET 💡
                    </span>
                    <h4 className="text-lg font-bold">Currently Exploring & Expanding</h4>
                  </div>
                  <p className="text-xs text-slate-300">
                    Always curious! These are the next-gen frameworks and technologies Varshini is currently experimenting with.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-semibold border border-white/10">
                    Next.js 15 App Router
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-semibold border border-white/10">
                    Three.js / WebGL 3D
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 text-xs font-semibold border border-white/10">
                    Docker & Microservices
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT 2: SKILLS-PROJECTS MATRIX */}
        {activeTab === 'matrix' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-md space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white flex items-center gap-2">
                <Network className="w-5 h-5 text-indigo-500" />
                Where Skills Meet Real Projects
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                A skill isn't just a label on a resume — it's proven through execution. Here is every technology mapped directly to the portfolio project where Varshini used it.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 uppercase font-mono">
                    <th className="py-3 px-4">Technology</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Proficiency / Label</th>
                    <th className="py-3 px-4">Applied In Projects</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-xs text-slate-800 dark:text-slate-200">
                  {SKILLS_DATA.map((skill, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                      <td className="py-3.5 px-4 font-bold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-indigo-500" />
                        {skill.name}
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">{skill.category}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-bold ${skill.badgeColor || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'}`}>
                          {skill.experienceLabel || 'Used in Projects'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {skill.projectsList ? (
                            skill.projectsList.map((p, pIdx) => (
                              <button
                                key={pIdx}
                                onClick={() => scrollToSection(p.targetId)}
                                className="px-2 py-1 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[10px] font-semibold hover:underline"
                              >
                                {p.name}
                              </button>
                            ))
                          ) : (
                            <button
                              onClick={() => scrollToSection(skill.relatedProject?.targetId || 'hero')}
                              className="px-2 py-1 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[10px] font-semibold hover:underline"
                            >
                              {skill.relatedProject?.name || 'Portfolio Core'}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => {
                            soundFx.playClick();
                            setActiveSkill(skill);
                          }}
                          className="px-3 py-1 rounded-lg bg-indigo-600 text-white font-bold text-[10px] hover:bg-indigo-700 transition-colors"
                        >
                          View Usage ➔
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB CONTENT 3: DESIGN & CODE WORKSTATION STATIONS */}
        {activeTab === 'workstation' && (
          <div className="space-y-8">
            
            {/* Design Station: "Where Ideas Take Shape" */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-lg">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-950/60 text-pink-600 dark:text-pink-400 text-xs font-bold border border-pink-200 dark:border-pink-800">
                  <Figma className="w-3.5 h-3.5" /> Design Station
                </div>
                <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                  Where Ideas Take Shape 🎨
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Before touching code, Varshini uses Figma and prototyping software to design user personas, map interactive wireframes, establish color contrast accessibility, and construct reusable component tokens.
                </p>

                <div className="p-4 rounded-2xl bg-pink-50/50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-900/50 space-y-1">
                  <p className="text-xs font-bold text-pink-700 dark:text-pink-300">Varshini's Design Philosophy:</p>
                  <p className="text-xs italic text-slate-700 dark:text-slate-300">
                    "Code builds the application's function. Design shapes how people actually feel while using it."
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold">Figma Design Systems</span>
                  <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold">Interactive Prototypes</span>
                  <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold">Vector Branding</span>
                </div>
              </div>

              {/* Design Station Mockup Board */}
              <div className="p-6 rounded-2xl bg-slate-900 text-white font-mono text-xs space-y-4 shadow-xl border border-slate-700">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
                  <span className="flex items-center gap-2"><Figma className="w-4 h-4 text-pink-400" /> Figma_Canvas_View.fig</span>
                  <span className="text-[10px] text-emerald-400">● Design System Token Sync Active</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                    <span className="text-[10px] text-pink-400">Color Palette</span>
                    <div className="flex gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-indigo-600" />
                      <div className="w-5 h-5 rounded-full bg-purple-600" />
                      <div className="w-5 h-5 rounded-full bg-teal-500" />
                      <div className="w-5 h-5 rounded-full bg-slate-900 border border-slate-600" />
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 space-y-2">
                    <span className="text-[10px] text-pink-400">Typography Scale</span>
                    <p className="text-[11px] font-sans font-extrabold text-white">Poppins Display</p>
                    <p className="text-[10px] font-sans text-slate-300">Inter Regular (16px)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Development Station: "Where Ideas Become Code" */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-lg">
              <div className="p-6 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs space-y-3 shadow-xl border border-slate-700 order-2 lg:order-1">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
                  <span className="flex items-center gap-2"><Code2 className="w-4 h-4 text-cyan-400" /> AppService.tsx</span>
                  <span className="text-[10px] text-indigo-400">TypeScript • Clean Architecture</span>
                </div>
                <div className="space-y-1 text-slate-300">
                  <p><span className="text-purple-400">import</span> React, &#123; useState &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">'react'</span>;</p>
                  <p><span className="text-purple-400">import</span> &#123; Skill &#125; <span className="text-purple-400">from</span> <span className="text-emerald-300">'./types'</span>;</p>
                  <p className="text-slate-500">// Clean modular engineering</p>
                  <p><span className="text-blue-400">export const</span> <span className="text-yellow-300">PortfolioApp</span> = () =&gt; &#123;</p>
                  <p className="pl-4"><span className="text-blue-400">const</span> [skills] = <span className="text-yellow-300">useSkills</span>();</p>
                  <p className="pl-4"><span className="text-purple-400">return</span> &lt;<span className="text-cyan-300">UserExperience</span> data=&#123;skills&#125; /&gt;;</p>
                  <p>&#125;;</p>
                </div>
              </div>

              <div className="space-y-4 order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400 text-xs font-bold border border-cyan-200 dark:border-cyan-800">
                  <Terminal className="w-3.5 h-3.5" /> Development Station
                </div>
                <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                  Where Ideas Become Code 💻
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Writing clean, well-documented, type-safe TypeScript and Kotlin code. Leveraging React hooks, state management, RESTful APIs, and Android native SDKs to construct scalable software.
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold">VS Code</span>
                  <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold">Android Studio</span>
                  <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold">Git Version Control</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT 4: INTERACTIVE DEMOS */}
        {activeTab === 'demos' && (
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-xl space-y-8">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold">
                LIVE INTERACTIVE SIMULATION
              </span>
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                Frontend & Backend Architecture in Action
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Click layers below to see how code constructs real interactive UI components and routes data through full-stack backends.
              </p>
            </div>

            {/* Interactive Layer Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'html', label: '1. HTML Structure', icon: Layout },
                { id: 'css', label: '2. Tailwind CSS Styling', icon: Palette },
                { id: 'js', label: '3. JS Interactivity', icon: FileCode },
                { id: 'react', label: '4. React State Engine', icon: Atom },
              ].map((tab) => {
                const TabIcon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      soundFx.playClick();
                      setDemoActiveLayer(tab.id as any);
                    }}
                    className={`p-3.5 rounded-2xl text-xs font-bold transition-all flex flex-col items-center gap-2 border ${
                      demoActiveLayer === tab.id
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                        : 'bg-slate-50 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <TabIcon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Live Preview Output Card */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white font-mono text-xs space-y-4 shadow-2xl border border-slate-700">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
                <span>Active Layer: <strong className="text-indigo-400 uppercase">{demoActiveLayer}</strong></span>
                <span className="text-emerald-400">● Live Preview Active</span>
              </div>

              <div className="p-5 rounded-xl bg-slate-800 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
                <div className="space-y-1 text-center sm:text-left">
                  <h4 className="text-base font-bold text-white">Interactive Card Output</h4>
                  <p className="text-xs text-slate-300">
                    {demoActiveLayer === 'html' && 'Plain semantic HTML element structure without custom styles.'}
                    {demoActiveLayer === 'css' && 'Tailwind CSS utility classes applied for rounded corners and shadow.'}
                    {demoActiveLayer === 'js' && 'JavaScript event listeners attached for hover and click state.'}
                    {demoActiveLayer === 'react' && 'React state hook managing dynamic click counters.'}
                  </p>
                </div>

                <button
                  onClick={() => {
                    soundFx.playClick();
                    setDemoStep(demoStep + 1);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition-all flex items-center gap-2 shrink-0 shadow-lg"
                >
                  <Sparkles className="w-4 h-4" /> Clicked {demoStep} Times
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SKILL DETAIL MODAL / SIDE PANEL */}
        {activeSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 relative space-y-6 max-h-[90vh] overflow-y-auto">
              
              {/* Close Button */}
              <button
                onClick={() => {
                  soundFx.playClick();
                  setActiveSkill(null);
                }}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-2xl font-bold">
                  {React.createElement(getIcon(activeSkill.iconName), { className: "w-7 h-7" })}
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{activeSkill.category}</span>
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white font-poppins">{activeSkill.name}</h3>
                </div>
              </div>

              {/* How Varshini Uses It */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">How Varshini Uses It:</h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                  {activeSkill.usageDescription || activeSkill.highlight}
                </p>
              </div>

              {/* Related Projects Section */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Applied In Real Projects:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSkill.projectsList ? (
                    activeSkill.projectsList.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveSkill(null);
                          scrollToSection(p.targetId);
                        }}
                        className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 text-left hover:scale-102 transition-all flex items-center justify-between group"
                      >
                        <div className="space-y-0.5">
                          <p className="text-xs font-bold text-indigo-900 dark:text-indigo-200">{p.name}</p>
                          <span className="text-[10px] text-indigo-600 dark:text-indigo-400">Click to jump to chapter ➔</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-indigo-500 group-hover:translate-x-1 transition-transform" />
                      </button>
                    ))
                  ) : (
                    <button
                      onClick={() => {
                        setActiveSkill(null);
                        scrollToSection(activeSkill.relatedProject?.targetId || 'hero');
                      }}
                      className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 text-left hover:scale-102 transition-all flex items-center justify-between group"
                    >
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-indigo-900 dark:text-indigo-200">
                          {activeSkill.relatedProject?.name || 'Portfolio Projects'}
                        </p>
                        <span className="text-[10px] text-indigo-600 dark:text-indigo-400">Click to view chapter ➔</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-indigo-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </div>
              </div>

              {/* Close Button Footer */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                <button
                  onClick={() => setActiveSkill(null)}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-opacity"
                >
                  Close Panel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FINAL STATEMENT & CHAPTER 09 TRANSITION BUTTON */}
        <div className="mt-16 pt-10 border-t border-slate-200/80 dark:border-slate-800 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-3">
            <h3 className="text-2xl font-extrabold font-poppins text-slate-900 dark:text-white">
              "Technology is a tool. Design gives it direction. Purpose gives it meaning."
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Varshini Babu doesn't just collect tools — she uses them to turn ideas into user-centered digital experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => scrollToSection('logos')}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/20 hover:scale-102 transition-all flex items-center gap-2 group"
            >
              Continue to Chapter 09: Brand Logo Gallery ➔
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
