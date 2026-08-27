import React, { useState } from 'react';
import { PHYSIOTHERAPY_PROJECT_DATA } from '../data/portfolioData';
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
  Plus,
  Minus,
  RotateCcw,
  Maximize2,
  Server,
  Database,
  Atom,
  HelpCircle,
  Award,
  Activity,
  Calendar,
  UserCheck,
  HeartPulse,
  Cpu,
  FileText,
  Lock,
  RefreshCw,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Stethoscope,
  TrendingUp,
  Camera,
  ChevronDown
} from 'lucide-react';

export const PhysiotherapySection: React.FC = () => {
  // Mode & Story State
  const [viewMode, setViewMode] = useState<'standard' | 'guided'>('standard');
  const [activeStoryStep, setActiveStoryStep] = useState(0);

  // User Journey Step
  const [activeUserJourneyStep, setActiveUserJourneyStep] = useState(0);

  // Interactive Dashboard Tab State
  const [activeDashTab, setActiveDashTab] = useState<'overview' | 'patients' | 'exercises' | 'ai-assist'>('overview');

  // Selected Patient for Chart Inspection
  const [selectedPatientId, setSelectedPatientId] = useState<string>('p1');

  // Interactive AI Pose Simulator Angles
  const [kneeAngle, setKneeAngle] = useState<number>(165);

  // Code vs Design View Toggle
  const [codeDesignView, setCodeDesignView] = useState<'design' | 'code' | 'split'>('split');

  // Lightbox State
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // Copied Hex State
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Copy HEX Helper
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

  const selectedPatient = PHYSIOTHERAPY_PROJECT_DATA.samplePatients.find((p) => p.id === selectedPatientId) || PHYSIOTHERAPY_PROJECT_DATA.samplePatients[0];

  return (
    <section id="physiotherapy" className="py-20 bg-slate-50/80 dark:bg-[#0B132B] border-y border-teal-200/60 dark:border-teal-900/30 relative overflow-hidden transition-colors duration-300">
      
      {/* Calm Clinical Canvas Background Elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-teal-400/10 dark:bg-teal-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-sky-400/10 dark:bg-sky-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="physiotherapy"
          sectionTitle="Chapter 07: Preetha Physiotherapy"
          defaultPose="pointing"
        />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-teal-200/80 dark:border-teal-900/40">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full bg-teal-600 text-white font-mono font-extrabold text-xs tracking-wider shadow-sm">
                CHAPTER 07
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400 font-mono flex items-center gap-1">
                <Stethoscope className="w-3.5 h-3.5" /> {PHYSIOTHERAPY_PROJECT_DATA.chapterTagline}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-teal-100 flex items-center gap-3">
              Preetha Physiotherapy <span className="text-teal-600 font-normal text-2xl sm:text-3xl">🏥</span>
            </h2>

            <p className="text-base sm:text-lg font-bold text-teal-700 dark:text-teal-300">
              "{PHYSIOTHERAPY_PROJECT_DATA.subtitle}"
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-teal-200/80 max-w-3xl leading-relaxed">
              {PHYSIOTHERAPY_PROJECT_DATA.supportingLine}
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-900/60 shadow-sm self-start lg:self-auto">
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('standard');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'standard'
                  ? 'bg-teal-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-teal-300 hover:text-slate-900 dark:hover:text-white'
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
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-teal-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Guided Story Mode
            </button>
          </div>
        </div>

        {/* Guided Story Mode Dialogue Banner */}
        {viewMode === 'guided' && (
          <div className="mb-12 p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-teal-200 dark:border-teal-900/60 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-5 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-600 to-sky-600 p-1 shrink-0 shadow-lg flex items-center justify-center text-white text-2xl">
              🏥
            </div>

            <div className="space-y-1 flex-1">
              <span className="text-[10px] font-mono text-teal-600 dark:text-teal-400 uppercase tracking-wider font-bold">
                Story Chapter 07 — Step {PHYSIOTHERAPY_PROJECT_DATA.storyDialogue[activeStoryStep].step}
              </span>
              <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-teal-100 italic leading-relaxed">
                "{PHYSIOTHERAPY_PROJECT_DATA.storyDialogue[activeStoryStep].speech}"
              </p>
              <p className="text-[11px] text-slate-500 dark:text-teal-300/70 font-mono">
                {PHYSIOTHERAPY_PROJECT_DATA.storyDialogue[activeStoryStep].caption}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeStoryStep === 0}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.max(0, p - 1));
                }}
                className="p-2 rounded-xl bg-teal-50 dark:bg-teal-900/40 text-slate-700 dark:text-teal-200 disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500 dark:text-teal-300">
                {activeStoryStep + 1}/{PHYSIOTHERAPY_PROJECT_DATA.storyDialogue.length}
              </span>
              <button
                disabled={activeStoryStep === PHYSIOTHERAPY_PROJECT_DATA.storyDialogue.length - 1}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.min(PHYSIOTHERAPY_PROJECT_DATA.storyDialogue.length - 1, p + 1));
                }}
                className="p-2 rounded-xl bg-teal-50 dark:bg-teal-900/40 text-slate-700 dark:text-teal-200 disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            TRANSITION BANNER FROM SWEET DELIGHT
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white border border-teal-800 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 font-mono text-xs border border-teal-500/30 font-bold">
                  CHAPTER TRANSITION
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white">
                  PLAYFUL CREATIVITY → PURPOSE-DRIVEN HEALTHCARE
                </h3>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-white/10 text-teal-200 text-xs font-mono border border-white/20 self-start">
                Clinical Management Portal
              </span>
            </div>

            <p className="text-xs sm:text-sm text-teal-100/90 max-w-3xl leading-relaxed">
              Varshini steps out of the dessert studio and into a calm, modern physiotherapy workspace. This project highlights how web engineering, human-centered UI design, and computer-vision assistants can simplify healthcare scheduling and exercise tracking.
            </p>
          </div>
        </div>

        {/* ============================================================
            HERO SECTION (LAPTOP DASHBOARD MOCKUP & CHARACTER)
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-2xl space-y-8 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Project Identity & Specs */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-600 dark:text-teal-300 text-xs font-mono font-bold">
                  {PHYSIOTHERAPY_PROJECT_DATA.category}
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold font-poppins text-slate-900 dark:text-teal-50 mt-2">
                  {PHYSIOTHERAPY_PROJECT_DATA.title}
                </h3>
                <p className="text-xs font-bold text-teal-600 dark:text-teal-400 font-mono mt-0.5">
                  Role: {PHYSIOTHERAPY_PROJECT_DATA.role}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-teal-200/80 leading-relaxed">
                {PHYSIOTHERAPY_PROJECT_DATA.description}
              </p>

              {/* Character Speech Bubble Box */}
              <div className="p-4 rounded-2xl bg-teal-50/80 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-900/60 text-xs space-y-1">
                <p className="font-bold text-teal-800 dark:text-teal-300 font-mono">
                  💬 Varshini's Note:
                </p>
                <p className="text-slate-700 dark:text-teal-200 italic">
                  "This project was a little different. I wanted technology to feel useful, transparent, and calm — not complicated."
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToSection('physio-dashboard-demo')}
                  className="px-5 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-poppins font-bold text-xs flex items-center gap-2 shadow-md transition-all"
                >
                  <Activity className="w-4 h-4" />
                  <span>Try Interactive Dashboard Demo</span>
                </button>

                <button
                  onClick={() => scrollToSection('ai-posture-assistant')}
                  className="px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-poppins font-bold text-xs flex items-center gap-2 shadow-md hover:bg-slate-800 transition-all"
                >
                  <Cpu className="w-4 h-4 text-sky-400" />
                  <span>Explore AI Posture Guide</span>
                </button>
              </div>

            </div>

            {/* Right Column: Interactive Laptop Dashboard Showcase */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-slate-900 p-3 sm:p-4 border-4 border-slate-800 shadow-2xl relative space-y-3">
                
                {/* Browser Bar */}
                <div className="flex items-center justify-between px-2 text-slate-400 text-xs font-mono border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <span className="bg-slate-800 px-4 py-1 rounded-full text-[11px] text-slate-300">
                    https://preetha-physio.clinic/dashboard
                  </span>
                  <Lock className="w-3.5 h-3.5 text-teal-400" />
                </div>

                {/* Dashboard Viewport */}
                <div className="bg-slate-950 text-slate-100 rounded-xl p-4 sm:p-5 space-y-4 font-sans min-h-[310px]">
                  
                  {/* Top Bar inside Mockup */}
                  <div className="flex justify-between items-center pb-3 border-b border-slate-800 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-teal-600 flex items-center justify-center font-bold text-white">
                        PP
                      </div>
                      <span className="font-bold text-teal-400">Preetha Physiotherapy</span>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span className="px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                        ● Clinic Online
                      </span>
                      <span>Dr. Preetha (Physiotherapist)</span>
                    </div>
                  </div>

                  {/* Dashboard Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                      <span className="text-[10px] text-slate-400 block font-mono">TODAY'S APPOINTMENTS</span>
                      <strong className="text-base text-teal-400 font-mono">8 Patients</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                      <span className="text-[10px] text-slate-400 block font-mono">ACTIVE REHAB PLANS</span>
                      <strong className="text-base text-sky-400 font-mono">24 Active</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                      <span className="text-[10px] text-slate-400 block font-mono">AVG MOBILITY INDEX</span>
                      <strong className="text-base text-emerald-400 font-mono">+18° ROM</strong>
                    </div>
                  </div>

                  {/* Sample Patient Appointment Table Preview */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 pb-1 border-b border-slate-800">
                      <span>PATIENT NAME</span>
                      <span>CONDITION</span>
                      <span>NEXT SLOT</span>
                      <span>STATUS</span>
                    </div>
                    {PHYSIOTHERAPY_PROJECT_DATA.samplePatients.slice(0, 2).map((pt) => (
                      <div key={pt.id} className="flex justify-between items-center text-[11px] font-mono py-1">
                        <span className="font-bold text-slate-200">{pt.name}</span>
                        <span className="text-slate-400">{pt.injury}</span>
                        <span className="text-teal-400">{pt.nextAppt}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px]">
                          {pt.status}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            </div>

          </div>

        </div>

        {/* ============================================================
            THE CHALLENGE & THE GOAL
        ============================================================ */}
        <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* The Challenge Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-500 border border-rose-500/20 flex items-center justify-center font-bold">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-teal-100">
                {PHYSIOTHERAPY_PROJECT_DATA.problem.title}
              </h3>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-600 dark:text-teal-200/80 leading-relaxed">
              {PHYSIOTHERAPY_PROJECT_DATA.problem.summary}
            </p>

            <ul className="space-y-2 pt-2 text-xs text-slate-700 dark:text-teal-200 font-sans">
              {PHYSIOTHERAPY_PROJECT_DATA.problem.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What I Wanted to Build */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 flex items-center justify-center font-bold">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-teal-100">
                {PHYSIOTHERAPY_PROJECT_DATA.goal.title}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-teal-200/80 leading-relaxed">
              {PHYSIOTHERAPY_PROJECT_DATA.goal.summary}
            </p>

            <ul className="space-y-2 pt-2 text-xs text-slate-700 dark:text-teal-200 font-sans">
              {PHYSIOTHERAPY_PROJECT_DATA.goal.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ============================================================
            USER ROLES VISUALIZATION
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-600 dark:text-teal-300 font-mono text-xs font-bold">
              SYSTEM USER ARCHITECTURE
            </span>
            <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-teal-100">
              Designed For Three Core User Roles
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {PHYSIOTHERAPY_PROJECT_DATA.userRoles.map((ur, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-3">
                <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold inline-block border ${ur.color}`}>
                  Role {idx + 1}: {ur.role}
                </span>
                <p className="text-xs text-slate-600 dark:text-teal-200/80 leading-relaxed">
                  {ur.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            INTERACTIVE USER JOURNEY TIMELINE
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-600 dark:text-sky-300 font-mono text-xs font-bold">
                CLINICAL WORKFLOW TIMELINE
              </span>
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-teal-100 mt-1">
                Interactive Patient & Clinician Journey
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-teal-300">
              Click steps to inspect the workflow
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {PHYSIOTHERAPY_PROJECT_DATA.userFlow.map((flow, idx) => (
              <button
                key={idx}
                onClick={() => {
                  soundFx.playClick();
                  setActiveUserJourneyStep(idx);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  activeUserJourneyStep === idx
                    ? 'bg-teal-600 text-white border-teal-600 shadow-md scale-102'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-teal-200 border-teal-200 dark:border-teal-900/50 hover:border-teal-300'
                }`}
              >
                <span className={`text-[10px] font-mono font-bold block ${activeUserJourneyStep === idx ? 'text-white' : 'text-teal-600'}`}>
                  Step {flow.step}
                </span>
                <p className="font-bold text-xs mt-0.5 truncate">{flow.label}</p>
              </button>
            ))}
          </div>

          {/* Active Step Details Box */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-teal-400">
              <span>View: {PHYSIOTHERAPY_PROJECT_DATA.userFlow[activeUserJourneyStep].screenName}</span>
              <span>Phase {activeUserJourneyStep + 1} of 5</span>
            </div>
            <p className="text-sm text-slate-200">
              {PHYSIOTHERAPY_PROJECT_DATA.userFlow[activeUserJourneyStep].desc}
            </p>
          </div>
        </div>

        {/* ============================================================
            INTERACTIVE CLINICAL DASHBOARD SANDBOX
        ============================================================ */}
        <div id="physio-dashboard-demo" className="mb-16 p-6 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-8 relative overflow-hidden">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <span className="px-3.5 py-1 rounded-full bg-teal-500/20 text-teal-300 font-mono text-xs font-bold border border-teal-500/30">
                LIVE INTERACTIVE DASHBOARD DEMO
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white mt-1">
                Explore Clinical Dashboard Views
              </h3>
            </div>

            {/* Dashboard View Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {PHYSIOTHERAPY_PROJECT_DATA.dashboardTabs.map((tb) => (
                <button
                  key={tb.id}
                  onClick={() => {
                    soundFx.playClick();
                    setActiveDashTab(tb.id as any);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeDashTab === tb.id
                      ? 'bg-teal-600 text-white shadow-md'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab 01: Clinical Overview */}
          {activeDashTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <p className="text-xs text-slate-300 font-mono">
                Showing today's clinic appointment schedule and active patient queue status.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Appointment Schedule List */}
                <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
                  <h4 className="text-sm font-bold font-mono text-teal-400 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Today's Scheduled Appointments
                  </h4>

                  <div className="space-y-2">
                    {PHYSIOTHERAPY_PROJECT_DATA.samplePatients.map((pt) => (
                      <div key={pt.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3 text-xs">
                        <div>
                          <p className="font-bold text-white">{pt.name} ({pt.age} yrs)</p>
                          <p className="text-[11px] text-slate-400">{pt.injury} • {pt.therapist}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-teal-400 font-mono font-bold block">{pt.nextAppt}</span>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px]">
                            {pt.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Rehabilitation Stats */}
                <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
                  <h4 className="text-sm font-bold font-mono text-sky-400 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" /> Weekly Mobility Gains
                  </h4>

                  <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Knee Extension ROM Index</span>
                      <strong className="text-emerald-400">+12° (88% target)</strong>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[88%]" />
                    </div>

                    <div className="flex justify-between text-slate-300 pt-2">
                      <span>Shoulder Abduction Arc</span>
                      <strong className="text-sky-400">+15° (74% target)</strong>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-sky-500 w-[74%]" />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Tab 02: Patient Directory & Joint ROM Chart */}
          {activeDashTab === 'patients' && (
            <div className="space-y-6 animate-fade-in">
              <p className="text-xs text-slate-300 font-mono">
                Click a patient below to view their simulated Range of Motion (ROM) recovery curve.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Patient Selector */}
                <div className="lg:col-span-5 space-y-2">
                  {PHYSIOTHERAPY_PROJECT_DATA.samplePatients.map((pt) => (
                    <button
                      key={pt.id}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedPatientId(pt.id);
                      }}
                      className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                        selectedPatientId === pt.id
                          ? 'bg-teal-600 text-white border-teal-500 shadow-md'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-xs">{pt.name}</p>
                        <p className="text-[11px] opacity-80">{pt.injury}</p>
                      </div>
                      <span className="font-mono text-xs font-bold">{pt.progress}% Progress</span>
                    </button>
                  ))}
                </div>

                {/* Patient Joint ROM Chart Inspection Box */}
                <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4 text-xs font-mono">
                  <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                    <div>
                      <h4 className="font-bold text-sm text-teal-400">{selectedPatient.name}'s Recovery Chart</h4>
                      <p className="text-[11px] text-slate-400">{selectedPatient.injury} • Attending: {selectedPatient.therapist}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                      Recovery Index: {selectedPatient.progress}%
                    </span>
                  </div>

                  {/* Simulated 6-Week Range of Motion Degree Bar Chart */}
                  <div className="space-y-2 pt-2">
                    <p className="text-[11px] text-slate-400">Joint Range of Motion (ROM) Extension (° degrees):</p>
                    <div className="grid grid-cols-6 gap-2 items-end h-32 pt-4">
                      {[
                        { week: 'W1', deg: 110 },
                        { week: 'W2', deg: 125 },
                        { week: 'W3', deg: 140 },
                        { week: 'W4', deg: 155 },
                        { week: 'W5', deg: 168 },
                        { week: 'W6', deg: 178 }
                      ].map((wk, i) => (
                        <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
                          <span className="text-[10px] text-teal-300">{wk.deg}°</span>
                          <div
                            className="w-full bg-gradient-to-t from-teal-800 to-teal-400 rounded-t-md transition-all duration-500"
                            style={{ height: `${(wk.deg / 180) * 100}%` }}
                          />
                          <span className="text-[10px] text-slate-400">{wk.week}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* Tab 03: Prescribed Exercises */}
          {activeDashTab === 'exercises' && (
            <div className="space-y-6 animate-fade-in">
              <p className="text-xs text-slate-300 font-mono">
                Visual rehabilitation exercise cards prescribed by clinicians.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PHYSIOTHERAPY_PROJECT_DATA.sampleExercises.map((ex) => (
                  <div key={ex.id} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3 text-xs">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-sm text-white">{ex.name}</h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-mono text-[10px]">
                        {ex.difficulty}
                      </span>
                    </div>

                    <div className="space-y-1 text-slate-300 font-mono">
                      <p>Target: <span className="text-sky-300">{ex.target}</span></p>
                      <p>Prescribed Sets: <span className="text-emerald-300">{ex.sets}</span></p>
                      <p>Target ROM Angle: <span className="text-amber-300">{ex.targetAngle}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 04: AI Posture Tracking Simulator */}
          {activeDashTab === 'ai-assist' && (
            <div id="ai-posture-assistant" className="space-y-6 animate-fade-in">
              <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
                <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-mono text-xs font-bold border border-sky-500/30">
                  COMPUTER VISION POSE ASSISTANT SIMULATOR
                </span>
                <p className="text-xs text-slate-300">
                  Adjust the knee flexion slider below to test the computer-vision angle verification simulator overlay!
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Camera Frame Viewport */}
                <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center space-y-4 relative">
                  
                  <div className="w-full h-52 rounded-xl bg-slate-900 border border-slate-800 relative flex items-center justify-center overflow-hidden">
                    
                    {/* Simulated Pose Skeleton Overlay */}
                    <div className="text-center space-y-2 z-10">
                      <div className="w-10 h-10 rounded-full border-2 border-teal-400 mx-auto flex items-center justify-center text-teal-400 text-xs font-mono font-bold">
                        HEAD
                      </div>
                      <div className="w-2 h-16 bg-teal-400 mx-auto rounded-full" />
                      <div className="w-24 h-2 bg-sky-400 mx-auto rounded-full" />
                    </div>

                    {/* Live Angle Indicator Overlay */}
                    <div className="absolute top-3 left-3 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md text-xs font-mono text-white border border-teal-500/40">
                      Angle: <strong className="text-teal-400">{kneeAngle}°</strong> (Target: 180°)
                    </div>

                    {/* Form Guidance Feedback */}
                    <div className={`absolute bottom-3 px-3 py-1.5 rounded-xl text-xs font-mono font-bold ${
                      kneeAngle >= 175 ? 'bg-emerald-500/90 text-slate-950' : 'bg-amber-500/90 text-slate-950'
                    }`}>
                      {kneeAngle >= 175 ? '✓ Target Extension Achieved!' : '▲ Gently extend leg 15° higher'}
                    </div>

                  </div>

                  {/* Interactive Slider */}
                  <div className="w-full space-y-1">
                    <div className="flex justify-between text-xs font-mono text-slate-300">
                      <span>Simulate Knee Angle:</span>
                      <span className="text-teal-400 font-bold">{kneeAngle}°</span>
                    </div>
                    <input
                      type="range"
                      min={120}
                      max={180}
                      value={kneeAngle}
                      onChange={(e) => setKneeAngle(Number(e.target.value))}
                      className="w-full accent-teal-500"
                    />
                  </div>

                </div>

                {/* AI Feature Technical Details */}
                <div className="lg:col-span-6 space-y-4 text-xs">
                  <h4 className="text-sm font-bold font-poppins text-teal-400">
                    {PHYSIOTHERAPY_PROJECT_DATA.aiFeature.title}
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    {PHYSIOTHERAPY_PROJECT_DATA.aiFeature.desc}
                  </p>

                  <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700 space-y-2 font-mono text-[11px]">
                    <p><strong className="text-teal-400">Input:</strong> {PHYSIOTHERAPY_PROJECT_DATA.aiFeature.input}</p>
                    <p><strong className="text-sky-400">Processing:</strong> {PHYSIOTHERAPY_PROJECT_DATA.aiFeature.processing}</p>
                    <p><strong className="text-emerald-400">Output:</strong> {PHYSIOTHERAPY_PROJECT_DATA.aiFeature.output}</p>
                  </div>

                  {/* Disclaimer Box */}
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-[11px] leading-relaxed">
                    ⚠️ {PHYSIOTHERAPY_PROJECT_DATA.aiFeature.note}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

        {/* ============================================================
            PRIVACY & SECURITY SECTION
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="px-3 py-0.5 rounded-full bg-teal-500/20 text-teal-600 dark:text-teal-300 font-mono text-[10px] font-bold">
                DATA PRIVACY ARCHITECTURE
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 dark:text-teal-100">
                {PHYSIOTHERAPY_PROJECT_DATA.privacy.title}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PHYSIOTHERAPY_PROJECT_DATA.privacy.points.map((pt, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-1">
                <h4 className="font-bold text-xs text-slate-900 dark:text-teal-100 flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  {pt.title}
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-teal-200/80 leading-relaxed">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            MINIATURE DESIGN SYSTEM
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-600 dark:text-teal-300 font-mono text-xs font-bold">
              DESIGN SYSTEM SPECIFICATIONS
            </span>
            <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-teal-100">
              Clinical UI Color Palette & Typography Tokens
            </h3>
          </div>

          {/* Color Tokens Grid */}
          <div className="space-y-2">
            <p className="text-xs font-mono font-bold text-slate-500 dark:text-teal-300 uppercase">
              Clinical Brand Color Tokens (Click to copy HEX):
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {PHYSIOTHERAPY_PROJECT_DATA.designSystem.colorPalette.map((col) => (
                <button
                  key={col.hex}
                  onClick={() => handleCopyHex(col.hex)}
                  className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 text-left space-y-2 hover:border-teal-500 transition-all"
                >
                  <div className="w-full h-8 rounded-xl shadow-inner border border-white/40" style={{ backgroundColor: col.hex }} />
                  <div className="text-[11px]">
                    <p className="font-bold text-slate-900 dark:text-teal-100 truncate">{col.name}</p>
                    <p className="font-mono text-[10px] text-slate-500 dark:text-teal-300/80 flex items-center justify-between">
                      <span>{col.hex}</span>
                      {copiedHex === col.hex ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Typography Spec */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-2">
            <p className="text-xs font-mono font-bold text-slate-500 dark:text-teal-300 uppercase">
              Typography Pairings:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {PHYSIOTHERAPY_PROJECT_DATA.designSystem.typography.map((ty, i) => (
                <div key={i} className="space-y-1">
                  <p className="font-bold text-slate-900 dark:text-teal-100">{ty.name} ({ty.size})</p>
                  <p className="text-teal-600 dark:text-teal-400 font-mono text-[10px]">{ty.weight} — {ty.usage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================
            FULL STACK ARCHITECTURE PIPELINE
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-2xl space-y-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 font-mono text-xs border border-teal-500/30 font-bold">
              TECHNICAL ARCHITECTURE
            </span>
            <h3 className="text-2xl font-bold font-poppins text-white">
              System Architecture & Data Layers
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            {PHYSIOTHERAPY_PROJECT_DATA.architecture.map((arch, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
                <span className="text-[10px] text-teal-400 font-bold block">0{i + 1} {arch.layer}</span>
                <p className="font-bold text-white">{arch.tech}</p>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">{arch.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            KEY FEATURES & CHALLENGES
        ============================================================ */}
        <div className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Key Features (8 cols) */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-600 dark:text-teal-300 font-mono text-xs font-bold">
                CORE CAPABILITIES
              </span>
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-teal-100">
                Key Platform Features
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PHYSIOTHERAPY_PROJECT_DATA.features.map((ft, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-1.5">
                  <h4 className="font-bold text-xs text-slate-900 dark:text-teal-100 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    {ft.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-teal-200/80 leading-relaxed">
                    {ft.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges & Solutions (4 cols) */}
          <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-6">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-600 dark:text-sky-300 font-mono text-xs font-bold">
                ENGINEERING CHALLENGES
              </span>
              <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-teal-100">
                Challenges & Solutions
              </h3>
            </div>

            <div className="space-y-4">
              {PHYSIOTHERAPY_PROJECT_DATA.challenges.map((ch, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-2 text-xs">
                  <p className="font-bold text-slate-900 dark:text-teal-100">Challenge:</p>
                  <p className="text-slate-600 dark:text-teal-200/80">{ch.challenge}</p>
                  <p className="font-bold text-teal-600 dark:text-teal-400 pt-1">Solution:</p>
                  <p className="text-slate-700 dark:text-teal-200">{ch.solution}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ============================================================
            PROJECT CASE STUDY SUMMARY & WHAT I LEARNED
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/80 border border-teal-200 dark:border-teal-900/60 shadow-xl space-y-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-600 dark:text-teal-300 font-mono text-xs font-bold">
              CASE STUDY TAKEAWAYS
            </span>
            <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-teal-100">
              What This Project Taught Me
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-1">
              <span className="font-mono text-teal-600 dark:text-teal-400 font-bold block">01 PROBLEM</span>
              <p className="text-slate-700 dark:text-teal-200">Organizing clinical scheduling and patient progress metrics.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-1">
              <span className="font-mono text-teal-600 dark:text-teal-400 font-bold block">02 SOLUTION</span>
              <p className="text-slate-700 dark:text-teal-200">Calm, WCAG AA accessible React dashboard with pose assistance.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-1">
              <span className="font-mono text-teal-600 dark:text-teal-400 font-bold block">03 TECHNOLOGY</span>
              <p className="text-slate-700 dark:text-teal-200">React, Express, MongoDB, Tailwind, and Python MediaPipe AI.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-teal-100 dark:border-teal-900/50 space-y-1">
              <span className="font-mono text-teal-600 dark:text-teal-400 font-bold block">04 WHAT I LEARNED</span>
              <p className="text-slate-700 dark:text-teal-200">Designing for trust, clarity, and practical human needs.</p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-900 to-slate-900 text-white text-center space-y-1">
            <p className="text-sm sm:text-base font-bold font-poppins">
              "Technology is a tool. Design gives it direction. Purpose gives it meaning."
            </p>
          </div>
        </div>

        {/* ============================================================
            TRANSITION BANNER TO CHAPTER 08 (LOGO GALLERY)
        ============================================================ */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-[#6C63FF]/20 text-[#6C63FF] font-mono text-xs border border-[#6C63FF]/30 font-bold">
              CHAPTER 08 PREVIEW
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-white">
              Crafting Brand Identities & Marks 🎨
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              "Different projects need different approaches. Now let's explore my brand identity work, custom logo marks, and visual design systems!"
            </p>
          </div>

          <button
            onClick={() => scrollToSection('logos')}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-teal-500 to-[#6C63FF] text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:brightness-110 transition-all shrink-0"
          >
            <span>Explore Chapter 08: Logo Designs →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
