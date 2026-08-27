import React, { useState } from 'react';
import { PERSONAL_INFO, AVATAR_IMAGES } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { soundFx } from '../utils/soundEffects';
import { GraduationCap, Briefcase, Target, Heart, Sparkles, X, ChevronRight, BookOpen, Cpu, Code2, Monitor, Smartphone, Palette, Terminal, Compass, CheckCircle2, Award, Lightbulb, ExternalLink, ArrowRight, Layers, FileText, Download } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'journey' | 'personality' | 'education'>('overview');

  const stats = [
    {
      icon: GraduationCap,
      label: 'Education',
      value: 'B.Tech IT',
      sub: PERSONAL_INFO.college,
      color: 'text-[#6C63FF] bg-[#6C63FF]/10 dark:bg-[#6C63FF]/20',
    },
    {
      icon: Briefcase,
      label: 'Experience',
      value: 'Fresher',
      sub: 'Always learning, building daily',
      color: 'text-[#00C9A7] bg-[#00C9A7]/10 dark:bg-[#00C9A7]/20',
    },
    {
      icon: Target,
      label: 'Focus',
      value: 'Full Stack & Mobile',
      sub: 'Android • Web • UI/UX',
      color: 'text-[#FF6B6B] bg-[#FF6B6B]/10 dark:bg-[#FF6B6B]/20',
    },
    {
      icon: Heart,
      label: 'Passion',
      value: 'Problem Solving',
      sub: 'Creating meaningful impact',
      color: 'text-amber-500 bg-amber-500/10 dark:bg-amber-500/20',
    },
  ];

  const whatIDoCards = [
    {
      id: 'software',
      title: 'Software Development',
      icon: Terminal,
      color: 'text-[#6C63FF] bg-[#6C63FF]/10 border-[#6C63FF]/30',
      description: 'Building robust software applications with a focus on core logic, maintainability, and solving real-world challenges efficiently.',
      skills: ['Java & OOP', 'Data Structures', 'REST APIs', 'Clean Architecture'],
    },
    {
      id: 'frontend',
      title: 'Frontend Web Development',
      icon: Monitor,
      color: 'text-[#00C9A7] bg-[#00C9A7]/10 border-[#00C9A7]/30',
      description: 'Creating responsive, fast, and interactive web interfaces using React, TypeScript, and Tailwind CSS with smooth state management.',
      skills: ['React.js', 'TypeScript', 'Tailwind CSS', 'Vite & Next.js'],
    },
    {
      id: 'android',
      title: 'Android & On-Device AI',
      icon: Smartphone,
      color: 'text-[#FF6B6B] bg-[#FF6B6B]/10 border-[#FF6B6B]/30',
      description: 'Developing native Android mobile applications with Kotlin, integrating computer vision, TFLite, and camera hardware.',
      skills: ['Kotlin', 'Android SDK', 'TensorFlow Lite', 'YOLOv8 & OpenCV'],
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      icon: Palette,
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/30',
      description: 'Designing user interfaces in Figma with high contrast accessibility, mathematical typography scales, and user journey flows.',
      skills: ['Figma Systems', 'Wireframing', 'Prototyping', 'Accessibility (WCAG)'],
    },
  ];

  const journeyMilestones = [
    {
      step: '01',
      title: 'Foundation in IT',
      subtitle: 'Kingston Engineering College (Anna Univ)',
      description: 'Built a strong core foundation in Data Structures, Algorithms, Software Engineering, DBMS, and Object Oriented Systems.',
      icon: GraduationCap,
      badge: 'Academic Journey',
    },
    {
      step: '02',
      title: 'Programming & Logic Building',
      subtitle: 'Java & Problem Solving',
      description: 'Mastered Java concepts, object-oriented principles, and algorithmic problem solving through continuous practice.',
      icon: Code2,
      badge: 'Core Skill',
    },
    {
      step: '03',
      title: 'Mobile & Full-Stack Exploration',
      subtitle: 'React, Node & Android Development',
      description: 'Expanded expertise into web and mobile platforms, crafting responsive React UIs and Kotlin Android applications.',
      icon: Smartphone,
      badge: 'Expansion',
    },
    {
      step: '04',
      title: 'HaloPath AR Innovation',
      subtitle: 'Flagship Accessibility Project',
      description: 'Engineered an AI-powered spatial navigation assistant for visually impaired users using Android, TFLite, and YOLOv8.',
      icon: Cpu,
      badge: 'Flagship Milestone',
    },
    {
      step: '05',
      title: 'UI/UX & Brand Systems',
      subtitle: 'Figma & Visual Identity Design',
      description: 'Designed startup brand identities, design systems, and responsive prototype flows with human-centered empathy.',
      icon: Palette,
      badge: 'Creative Craft',
    },
  ];

  const personalityTraits = [
    {
      title: 'Creative',
      desc: 'Always looking for unique perspectives and creative approaches to bridge technical complexity with human delight.',
      icon: Lightbulb,
      color: 'bg-purple-100 dark:bg-purple-950/60 text-[#6C63FF]',
    },
    {
      title: 'Curious',
      desc: 'Enjoys understanding how systems work under the hood and experimenting with emerging tools like on-device AI.',
      icon: Compass,
      color: 'bg-teal-100 dark:bg-teal-950/60 text-[#00C9A7]',
    },
    {
      title: 'Design-Minded',
      desc: 'Pays meticulous attention to typography, spatial rhythm, and accessibility details that make an interface feel intuitive.',
      icon: Palette,
      color: 'bg-rose-100 dark:bg-rose-950/60 text-[#FF6B6B]',
    },
    {
      title: 'Problem Solver',
      desc: 'Enjoys breaking down complex challenges into modular, clean, and testable components.',
      icon: Target,
      color: 'bg-amber-100 dark:bg-amber-950/60 text-amber-500',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Official Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="about"
          sectionTitle="Chapter 01: About Me & Background"
          defaultPose="laptop"
        />

        {/* Section Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#6C63FF] text-white font-mono font-bold text-xs">
                CHAPTER 01
              </span>
              <span className="text-xs font-mono font-bold text-[#6C63FF] uppercase tracking-wider">
                The Person Behind The Code ✨
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-poppins text-slate-900 dark:text-white">
              Hi, I'm Varshini Babu.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 font-inter max-w-2xl">
              Behind every project is a person who is curious, creative, and constantly learning. Here is my story.
            </p>
          </div>

          {/* Quick Tab Filter Controls */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 self-start md:self-auto text-xs font-mono font-bold">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('overview');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#6C63FF] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('journey');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'journey'
                  ? 'bg-[#6C63FF] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Journey
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('personality');
              }}
              className={`px-3 py-1.5 rounded-xl transition-all ${
                activeTab === 'personality'
                  ? 'bg-[#6C63FF] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Beyond Code
            </button>
          </div>
        </div>

        {/* MAIN OVERVIEW VIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-12 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left Bio Column */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-inter">
                  I'm <strong className="text-slate-900 dark:text-white font-semibold">Varshini Babu</strong>, a software developer and UI/UX designer who loves turning ideas into real-world solutions. I enjoy building clean, user-friendly applications and exploring emerging technologies.
                </p>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed font-inter">
                  Whether it's engineering on-device computer vision algorithms for accessible navigation in <strong className="text-[#6C63FF]">HaloPath AR</strong>, designing responsive full-stack portals, or crafting brand identities, I approach every project with curiosity and precision.
                </p>

                {/* Interactive Role Fit Calculator for Recruiters */}
                <div className="p-5 rounded-3xl bg-gradient-to-r from-purple-500/10 via-teal-500/10 to-indigo-500/10 border border-purple-200 dark:border-purple-900/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#6C63FF] uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Recruiter Role Match Evaluator
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#00C9A7]/20 text-[#00C9A7] text-[10px] font-mono font-bold">
                      Interactive Tool
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Select an open position to evaluate Varshini's technical stack alignment:
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {[
                      { title: 'Full Stack Engineer', score: '98%', match: 'React, Node, Express, MongoDB, TypeScript, REST APIs' },
                      { title: 'Android & AR Dev', score: '95%', match: 'Kotlin, TensorFlow Lite, YOLOv8, ARCore, OpenCV' },
                      { title: 'UI/UX Designer', score: '96%', match: 'Figma Design Systems, Micro-interactions, Wireframing' },
                    ].map((role) => (
                      <button
                        key={role.title}
                        onClick={() => {
                          soundFx.playChime();
                          alert(`🎯 Role Match: ${role.title}\nMatch Score: ${role.score}\nMatching Stack: ${role.match}`);
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white hover:border-[#6C63FF] hover:text-[#6C63FF] transition-all shadow-xs"
                      >
                        <span>{role.title}</span>
                        <span className="text-[10px] font-mono font-extrabold text-[#00C9A7] bg-[#00C9A7]/10 px-1.5 py-0.2 rounded">
                          {role.score} Match
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stat Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={idx}
                        className="glass-card p-4 rounded-2xl hover:border-[#6C63FF]/50 transition-all duration-300 group shadow-xs hover:shadow-md"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2.5 rounded-xl ${stat.color} transition-transform group-hover:scale-110`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-xs font-mono font-medium text-slate-400 dark:text-slate-500 uppercase">
                              {stat.label}
                            </p>
                            <p className="text-base font-bold font-poppins text-slate-900 dark:text-white">
                              {stat.value}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {stat.sub}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CTA to view full details modal */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      soundFx.playChime();
                      setModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#6C63FF] hover:bg-[#5b52e0] text-white font-poppins font-semibold text-xs shadow-md hover:shadow-lg transition-all"
                  >
                    <span>Read Extended Biography</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Illustrated Workspace & Mascot Banner */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm glass-card p-4 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 space-y-4">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-b from-purple-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900">
                    <img
                      src={AVATAR_IMAGES.mascotLaptop}
                      alt="Varshini Mascot at Workspace"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
                      <div className="text-white space-y-1">
                        <span className="px-2 py-0.5 rounded bg-[#00C9A7] text-white text-[10px] font-mono font-bold">
                          CREATIVE WORKSPACE
                        </span>
                        <p className="text-sm font-bold font-poppins">Building meaningful digital experiences</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 text-xs text-slate-600 dark:text-slate-300 font-mono space-y-1">
                    <p className="font-bold text-slate-900 dark:text-white">💡 Education Spotlight:</p>
                    <p>B.Tech IT • Kingston Engineering College, Vellore (Anna University)</p>
                  </div>
                </div>
              </div>

            </div>

            {/* WHAT I DO CARDS GRID */}
            <div className="space-y-6 pt-6">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#6C63FF]" />
                <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white">
                  What I Do & Core Capabilities
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {whatIDoCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.id}
                      className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-xl hover:border-[#6C63FF]/50 transition-all duration-300 group space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${card.color} group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-400 uppercase">
                          {card.id}
                        </span>
                      </div>

                      <div>
                        <h4 className="text-lg font-bold font-poppins text-slate-900 dark:text-white group-hover:text-[#6C63FF] transition-colors">
                          {card.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-2 font-inter">
                          {card.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        {card.skills.map((s) => (
                          <span
                            key={s}
                            className="px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-semibold text-slate-700 dark:text-slate-300"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* WHERE CODE MEETS DESIGN (BUILD + DESIGN CONNECTOR) */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900/10 via-slate-900/40 to-teal-900/10 border-2 border-purple-200 dark:border-purple-800 shadow-lg space-y-6">
              <div className="text-center space-y-2">
                <span className="px-3 py-1 rounded-full bg-[#6C63FF] text-white text-xs font-mono font-bold">
                  PHILOSOPHY
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                  Where Code Meets Design
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto font-inter">
                  I believe the best applications emerge at the intersection of robust backend engineering and thoughtful user interface design.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                
                {/* Build Box */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-800 text-center space-y-2 shadow-xs">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-[#6C63FF]/10 text-[#6C63FF] flex items-center justify-center">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold font-poppins text-slate-900 dark:text-white">BUILD (Engineering)</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Data Structures, Algorithms, REST APIs, Kotlin, React, State Management & System Performance
                  </p>
                </div>

                {/* Middle Mascot Connector */}
                <div className="text-center space-y-2 my-2 md:my-0">
                  <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden border-2 border-[#6C63FF] shadow-md">
                    <img
                      src={AVATAR_IMAGES.mascotStanding}
                      alt="Varshini Mascot Standing"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[11px] font-mono font-bold text-[#6C63FF] uppercase tracking-wider">
                    "I bridge both worlds"
                  </p>
                </div>

                {/* Design Box */}
                <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 text-center space-y-2 shadow-xs">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-[#00C9A7]/10 text-[#00C9A7] flex items-center justify-center">
                    <Palette className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold font-poppins text-slate-900 dark:text-white">DESIGN (Experience)</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Figma Systems, Visual Hierarchy, Micro-interactions, Accessibility, Wireframes & Spatial Flow
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* JOURNEY TAB VIEW */}
        {activeTab === 'journey' && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                My Learning & Engineering Journey
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-inter">
                A chronological look at how I built my technical stack from foundational IT studies to flagship projects.
              </p>
            </div>

            <div className="relative border-l-2 border-[#6C63FF]/30 ml-4 sm:ml-32 space-y-8 py-4">
              {journeyMilestones.map((m, idx) => {
                const Icon = m.icon;
                return (
                  <div key={m.step} className="relative pl-8 sm:pl-10 group">
                    {/* Circle Dot */}
                    <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#6C63FF] text-white flex items-center justify-center font-mono text-xs font-bold shadow-md group-hover:scale-125 transition-transform">
                      {m.step}
                    </div>

                    <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-2 group-hover:border-[#6C63FF] transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#6C63FF]/10 text-[#6C63FF] text-[10px] font-mono font-bold">
                          {m.badge}
                        </span>
                        <div className="flex items-center gap-1 text-slate-400 text-xs font-mono">
                          <Icon className="w-3.5 h-3.5 text-[#00C9A7]" />
                          <span>Milestone {idx + 1}</span>
                        </div>
                      </div>

                      <h4 className="text-base font-bold font-poppins text-slate-900 dark:text-white">
                        {m.title}
                      </h4>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {m.subtitle}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-inter">
                        {m.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PERSONALITY & BEYOND CODE TAB VIEW */}
        {activeTab === 'personality' && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                Beyond The Code
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-inter">
                The mindset, creative traits, and core values that drive my daily work and problem solving.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {personalityTraits.map((trait) => {
                const Icon = trait.icon;
                return (
                  <div
                    key={trait.title}
                    className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-all space-y-4 group"
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${trait.color} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold font-poppins text-slate-900 dark:text-white">
                        {trait.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-2 font-inter">
                        {trait.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Always Learning Notebook Cards */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#6C63FF]" />
                <h4 className="text-base font-bold font-poppins text-slate-900 dark:text-white">
                  Notebook: Always Learning & Practicing
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] text-purple-500 font-bold">CURRENTLY EXPLORING</span>
                  <p className="font-bold text-slate-900 dark:text-white">Java & Advanced DSA</p>
                  <p className="text-[11px] text-slate-500">Mastering complexity analysis & graph traversal</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] text-teal-500 font-bold">BUILDING</span>
                  <p className="font-bold text-slate-900 dark:text-white">Interactive Web Portals</p>
                  <p className="text-[11px] text-slate-500">React, TypeScript & Tailwind design systems</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] text-rose-500 font-bold">DESIGNING</span>
                  <p className="font-bold text-slate-900 dark:text-white">Figma Wireframe Flows</p>
                  <p className="text-[11px] text-slate-500">Accessible micro-interactions & design tokens</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="text-[10px] text-amber-500 font-bold">PRACTICING</span>
                  <p className="font-bold text-slate-900 dark:text-white">On-Device AI Models</p>
                  <p className="text-[11px] text-slate-500">TensorFlow Lite & camera hardware integration</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RESUME CTA BANNER */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#6C63FF] via-purple-600 to-[#00C9A7] text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <span className="px-3 py-1 rounded-full bg-white/20 text-white text-xs font-mono font-bold backdrop-blur-md">
              PROFESSIONAL DOSSIER
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-poppins">
              Want the complete picture?
            </h3>
            <p className="text-xs sm:text-sm text-purple-100 max-w-lg font-inter">
              Take a closer look at my education, technical skills, project archives, and academic experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playChime()}
              className="px-5 py-3 rounded-2xl bg-white text-slate-900 hover:bg-slate-100 font-poppins font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#6C63FF]" />
              <span>View Resume</span>
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Varshini_Babu_Resume.pdf"
              onClick={() => soundFx.playChime()}
              className="px-5 py-3 rounded-2xl bg-slate-900/40 hover:bg-slate-900/60 text-white font-poppins font-bold text-xs border border-white/30 backdrop-blur-md transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* CHAPTER TRANSITION BANNER TO CHAPTER 02 (SKILLS) */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#00C9A7] animate-ping" />
            <span className="text-slate-600 dark:text-slate-400">
              Chapter 01 complete! Next up: <strong className="text-[#6C63FF]">Chapter 02 — My Toolkit & Tech Stack</strong>
            </span>
          </div>

          <button
            onClick={() => {
              soundFx.playChime();
              const el = document.getElementById('skills');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-4 py-2 rounded-xl bg-[#6C63FF] hover:bg-[#5b52e0] text-white font-bold flex items-center gap-1.5 shadow-md transition-all"
          >
            <span>Proceed to Chapter 02</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Expanded Bio Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => {
                soundFx.playClick();
                setModalOpen(false);
              }}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white">
                  Extended Journey & Engineering Values
                </h3>
                <p className="text-xs text-slate-500 font-mono">Varshini Babu • B.Tech IT</p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-inter">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                  <BookOpen className="w-4 h-4 text-[#6C63FF]" /> Academic Excellence & Foundation
                </h4>
                <p>
                  Pursuing my Bachelor of Technology in Information Technology at Kingston Engineering College, Vellore (affiliated to Anna University). Coursework includes Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, and Mobile Computing.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                  <Cpu className="w-4 h-4 text-[#00C9A7]" /> On-Device AI & Accessibility Focus
                </h4>
                <p>
                  I'm deeply interested in bridging machine learning models (TensorFlow Lite, YOLOv8) with mobile edge runtimes. HaloPath AR represents my belief that software should empower human independence.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                  <Code2 className="w-4 h-4 text-[#FF6B6B]" /> Design & Code Harmony
                </h4>
                <p>
                  Great code without thoughtful UX leaves users frustrated; great design without solid architecture leads to lag. I take pride in crafting both the frontend interface in Figma/React and backend service logic.
                </p>
              </div>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={() => setModalOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-[#6C63FF] text-white font-semibold text-xs"
              >
                Close Biography
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
