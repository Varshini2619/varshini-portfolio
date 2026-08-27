import React, { useState, useEffect } from 'react';
import {
  PERSONAL_INFO,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  CERTIFICATIONS_DATA,
  CAREER_INTERESTS_DATA,
  TIMELINE_ITEMS,
  AVATAR_IMAGES
} from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { CertificationItem, ExperienceItem, TimelineItem } from '../types';
import { soundFx } from '../utils/soundEffects';
import {
  GraduationCap,
  Briefcase,
  Award,
  FileText,
  Download,
  Printer,
  X,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  ZoomIn,
  ZoomOut,
  Maximize2,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  ArrowRight,
  Building2,
  Calendar,
  Compass,
  Code2,
  Laptop,
  Layers,
  BookOpen,
  Send,
  Eye,
  Check,
  Globe,
  Smile
} from 'lucide-react';

interface ProfessionalJourneySectionProps {
  onOpenResumeModal?: () => void;
}

export const ProfessionalJourneySection: React.FC<ProfessionalJourneySectionProps> = ({
  onOpenResumeModal
}) => {
  // Active Section Tab
  const [activeTab, setActiveTab] = useState<'all' | 'timeline' | 'education' | 'experience' | 'certifications' | 'career'>('all');

  // Presentation Mode Stage (0: Education, 1: Learning, 2: Internships, 3: Projects, 4: Certifications, 5: Career Ready)
  const [guidedScene, setGuidedScene] = useState<number>(0);

  // Selected Certificate Modal State
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  // Embedded Resume Viewer State
  const [isResumeEmbedOpen, setIsResumeEmbedOpen] = useState<boolean>(false);
  const [resumeZoom, setResumeZoom] = useState<number>(100);
  const [resumePage, setResumePage] = useState<number>(1);

  // Hovered College Scene State
  const [isCollegeHovered, setIsCollegeHovered] = useState<boolean>(false);

  const handleCopy = (text: string, label: string) => {
    soundFx.playChime();
    navigator.clipboard.writeText(text);
    alert(`Copied ${label}: ${text}`);
  };

  const openResumeViewer = () => {
    soundFx.playChime();
    if (onOpenResumeModal) {
      onOpenResumeModal();
    } else {
      setIsResumeEmbedOpen(true);
    }
  };

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="journey" className="py-20 bg-slate-50/90 dark:bg-slate-900/90 border-y border-slate-200/80 dark:border-slate-800 relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* STORY ROAD TRANSITION BANNER FROM CHAPTER 10 (ACHIEVEMENTS) */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white shadow-2xl border border-indigo-500/20 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold border border-indigo-500/30">
                  CHAPTER 10 ➔ CHAPTER 11
                </span>
                <span className="text-xs text-slate-400 font-mono">Story Road Transition</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-bold font-poppins text-white">
                "That's me... Now let's look at what I have done and where I am going." 🛣️
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Varshini stands on the illustrated road. She notices signboards along the path marked <span className="text-indigo-300 font-semibold">Education</span>, <span className="text-purple-300 font-semibold">Internships</span>, and <span className="text-pink-300 font-semibold">Career Goals</span>.
              </p>
            </div>

            {/* Character Dialogue Box */}
            <div className="flex items-center gap-4 bg-white/10 dark:bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-indigo-400 shrink-0 shadow-md">
                <img src={AVATAR_IMAGES.mascotPointing} alt="Varshini Mascot" className="w-full h-full object-cover object-top" />
              </div>
              <div className="text-xs text-slate-200">
                <p className="font-semibold text-indigo-300 mb-0.5">Varshini says:</p>
                <p className="italic font-serif text-sm text-white">"Well... here's the more formal version!" 😊</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="journey"
          sectionTitle="Chapter 11: The Professional Side of My Journey"
          defaultPose="pointing"
        />

        {/* Section Title Header & Navigation Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs tracking-wider shadow-sm">
                CHAPTER 11
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                RESUME & CAREER TIMELINE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-white tracking-tight">
              The Professional Side <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">of My Journey</span> 🎓
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              "Every project, internship, course, and challenge has been another step forward." Explore my formal education, hands-on internships, certifications, and career aspirations.
            </p>
          </div>

          {/* Section Filter Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm self-start lg:self-auto overflow-x-auto max-w-full">
            {[
              { id: 'all', label: 'Overview', icon: Layers },
              { id: 'timeline', label: 'Timeline', icon: Compass },
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'experience', label: 'Experience', icon: Briefcase },
              { id: 'certifications', label: 'Certifications', icon: Award },
              { id: 'career', label: 'Career Focus', icon: Send },
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { soundFx.playClick(); setActiveTab(tab.id as any); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5" /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* HERO PROFESSIONAL SUMMARY & RESUME CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Professional Hero Card */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-md">
                  VB
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                    {PERSONAL_INFO.degree} • {PERSONAL_INFO.college}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                "Developer and designer interested in building thoughtful digital experiences through technology, design, and creativity. Focused on Full-Stack Web Development, UI/UX Design, and Android applications."
              </div>

              {/* Quick Contact & Info Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span className="truncate">{PERSONAL_INFO.email}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-pink-500 shrink-0" />
                  <span className="truncate">{PERSONAL_INFO.location}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <GraduationCap className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="truncate">2021 - 2025</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-mono">Status: Available for Full-Time Roles</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={openResumeViewer}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" /> View Formal CV
                </button>
              </div>
            </div>
          </div>

          {/* Prominent Resume Callout Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-950 text-white rounded-3xl p-6 sm:p-8 border border-indigo-500/30 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-10 -top-10 w-48 h-48 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 text-indigo-300">
                <FileText className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-bold font-poppins text-white">
                  Want the complete story? 📄
                </h3>
                <p className="text-xs text-indigo-200 leading-relaxed">
                  Take a closer look at my education, internships, technical skills, and client projects in a clean, recruiter-friendly format.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs font-mono space-y-1.5 text-slate-300">
                <p className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> B.Tech Information Technology</p>
                <p className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Web Development & UI/UX Internships</p>
                <p className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Meta & Google Certified</p>
              </div>
            </div>

            <div className="pt-6 flex items-center gap-3 relative z-10">
              <button
                onClick={openResumeViewer}
                className="flex-1 py-3 px-4 rounded-xl bg-white text-slate-900 font-bold text-xs hover:bg-indigo-50 transition-colors shadow-md flex items-center justify-center gap-1.5"
              >
                <Eye className="w-4 h-4 text-indigo-600" /> View Resume
              </button>
              <button
                onClick={() => { soundFx.playChime(); window.print(); }}
                className="py-3 px-4 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-500 transition-colors shadow-md flex items-center justify-center gap-1.5"
                title="Print / Save PDF"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>
          </div>

        </div>

        {/* THREE-STAGE PROFESSIONAL GROWTH: LEARNING ➔ BUILDING ➔ GROWING */}
        <div className="mb-12 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-md">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
            <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-mono font-bold">
              CAREER EVOLUTION PIPELINE
            </span>
            <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
              Learning ➔ Building ➔ Growing
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              A visual progression communicating continuous learning, practical building, and professional readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            
            {/* Stage 1: LEARNING */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm font-mono shadow-sm">
                01
              </div>
              <h4 className="text-base font-bold font-poppins text-slate-900 dark:text-white">LEARNING</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Mastered computer science foundations, Java object-oriented logic, web engineering, and UI/UX design fundamentals through coursework and specialized certifications.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['B.Tech IT', 'Data Structures', 'Meta Frontend', 'Google UX'].map((tag, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[10px] font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Stage 2: BUILDING */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold text-sm font-mono shadow-sm">
                02
              </div>
              <h4 className="text-base font-bold font-poppins text-slate-900 dark:text-white">BUILDING</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Applied knowledge to solve real problems: engineered HaloPath AR, Sweet Delight full-stack bakery, Preetha Physiotherapy portal, and client brand identities.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['HaloPath AR', 'Sweet Delight', 'Physio Portal', 'Logo Gallery'].map((tag, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[10px] font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Stage 3: GROWING */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 relative">
              <div className="w-10 h-10 rounded-xl bg-pink-600 text-white flex items-center justify-center font-bold text-sm font-mono shadow-sm">
                03
              </div>
              <h4 className="text-base font-bold font-poppins text-slate-900 dark:text-white">GROWING</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Gained hands-on experience through web and design internships, refining collaborative workflows, code readability, and user empathy for full-time career roles.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['Full-Time Ready', 'Agile Workflows', 'Client Projects', 'Impact Driven'].map((tag, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 text-[10px] font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* SECTION CONTENT BASED ON ACTIVE TABS */}
        {(activeTab === 'all' || activeTab === 'education') && (
          <div className="mb-12 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Education & Academic Background
              </h3>
              <span className="text-xs text-slate-500 font-mono">Kingston Engineering College</span>
            </div>

            {/* ILLUSTRATED COLLEGE SCENE VISUAL */}
            <div
              onMouseEnter={() => setIsCollegeHovered(true)}
              onMouseLeave={() => setIsCollegeHovered(false)}
              className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left: Illustrated College Building Graphic & Mascot */}
                <div className="lg:col-span-5 p-6 rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white border border-indigo-500/30 text-center relative space-y-4">
                  <div className="w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-indigo-400 shadow-lg bg-indigo-900">
                    <img src={AVATAR_IMAGES.mascotLaptop} alt="Varshini at College" className="w-full h-full object-cover object-top" />
                  </div>

                  <div className="space-y-1">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-[10px] font-bold border border-indigo-400/30">
                      INFORMATION TECHNOLOGY
                    </span>
                    <h4 className="text-lg font-bold font-poppins text-white">Kingston Engineering College</h4>
                    <p className="text-xs text-slate-300">Affiliated to Anna University, Chennai</p>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-indigo-300">
                    <span>Degree: B.Tech IT</span>
                    <span className="text-emerald-400 font-bold">{EDUCATION_DATA[0].cgpa}</span>
                  </div>
                </div>

                {/* Right: Detailed Coursework & Highlights */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <h4 className="text-xl font-extrabold font-poppins text-slate-900 dark:text-white">
                        {EDUCATION_DATA[0].degree}
                      </h4>
                      <span className="px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-bold">
                        {EDUCATION_DATA[0].duration}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {EDUCATION_DATA[0].location}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">Academic Highlights:</p>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {EDUCATION_DATA[0].highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                    <p className="text-xs font-mono font-bold uppercase text-slate-500">Core Coursework Modules:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {EDUCATION_DATA[0].coursework.map((course, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-sans">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {(activeTab === 'all' || activeTab === 'experience') && (
          <div className="mb-12 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Internship & Practical Experience
              </h3>
              <span className="text-xs text-slate-500 font-mono">Hands-on Client & Lab Work</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {EXPERIENCE_DATA.map((exp) => (
                <div
                  key={exp.id}
                  className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-[10px] font-mono font-bold border border-indigo-200 dark:border-indigo-800">
                        {exp.workMode}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">{exp.duration}</span>
                    </div>

                    <div>
                      <h4 className="text-base font-bold font-poppins text-slate-900 dark:text-white">
                        {exp.role}
                      </h4>
                      <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 font-mono">
                        {exp.organization} • {exp.location}
                      </p>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-1">
                      <p className="text-[10px] font-mono font-bold uppercase text-slate-400">Key Contributions:</p>
                      <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                        {exp.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-indigo-500 font-bold">•</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {exp.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    {exp.quote && (
                      <p className="text-[10px] italic font-serif text-slate-500 dark:text-slate-400 border-l-2 border-indigo-500 pl-2">
                        "{exp.quote}"
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'all' || activeTab === 'certifications') && (
          <div className="mb-12 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Certifications & Learning Credentials
              </h3>
              <span className="text-xs text-slate-500 font-mono">Verified Skills Credentials</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CERTIFICATIONS_DATA.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => { soundFx.playChime(); setSelectedCert(cert); }}
                  className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-xs" style={{ backgroundColor: cert.previewColor || '#6C63FF' }}>
                        <Award className="w-4 h-4" />
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">{cert.date}</span>
                    </div>

                    <h4 className="text-sm font-bold font-poppins text-slate-900 dark:text-white line-clamp-2">
                      {cert.name}
                    </h4>

                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{cert.issuer}</p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {cert.skills.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-mono">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-end gap-1 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                    View Certificate Details <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(activeTab === 'all' || activeTab === 'career') && (
          <div className="mb-12 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-md space-y-6">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-bold">
                CAREER DIRECTION
              </span>
              <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                What I'm Looking For 🎯
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Roles and work opportunities where I can contribute code, design, and problem-solving skills.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Preferred Roles */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
                <h4 className="text-xs font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">Target Roles:</h4>
                <div className="flex flex-wrap gap-2">
                  {CAREER_INTERESTS_DATA.preferredRoles.map((role, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-sm">
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Work Preferences */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
                <h4 className="text-xs font-mono font-bold uppercase text-purple-600 dark:text-purple-400">Open To Work Modes & Locations:</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {CAREER_INTERESTS_DATA.workModes.map((mode, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-mono text-xs">
                        {mode}
                      </span>
                    ))}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 pt-1">
                    Locations: <span className="font-semibold">{CAREER_INTERESTS_DATA.locations.join(' • ')}</span>
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* CERTIFICATE DETAILS MODAL */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: selectedCert.previewColor || '#6C63FF' }}>
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-bold text-base font-poppins">{selectedCert.issuer}</h4>
                  <p className="text-[10px] text-slate-400 font-mono">Issued {selectedCert.date}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-extrabold font-poppins text-slate-900 dark:text-white">
                {selectedCert.name}
              </h3>

              <div className="space-y-2">
                <p className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase">Skills & Competencies Verified:</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((skill, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-sans text-slate-700 dark:text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Close
              </button>
              <a
                href={selectedCert.certificateUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition-colors flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" /> View Certificate
              </a>
            </div>

          </div>
        </div>
      )}

      {/* EMBEDDED RESUME DOCUMENT VIEWER MODAL */}
      {isResumeEmbedOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto flex flex-col justify-between space-y-6">
            
            {/* Document Controls Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <div>
                  <h4 className="font-bold text-base font-poppins">{PERSONAL_INFO.name} – Curriculum Vitae</h4>
                  <p className="text-xs text-slate-400 font-mono">B.Tech Information Technology • Official CV Document</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setResumeZoom(Math.max(75, resumeZoom - 10))}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-500">{resumeZoom}%</span>
                <button
                  onClick={() => setResumeZoom(Math.min(150, resumeZoom + 10))}
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                <button
                  onClick={() => { soundFx.playChime(); window.print(); }}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-1 hover:bg-indigo-700"
                >
                  <Printer className="w-3.5 h-3.5" /> Download / Print
                </button>

                <button
                  onClick={() => setIsResumeEmbedOpen(false)}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Document Viewer Canvas */}
            <div
              className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-6 overflow-x-auto transition-transform duration-200"
              style={{ transform: `scale(${resumeZoom / 100})`, transformOrigin: 'top center' }}
            >
              <div className="border-b border-slate-200 dark:border-slate-800 pb-4 space-y-1">
                <h2 className="text-2xl font-bold font-poppins">{PERSONAL_INFO.name}</h2>
                <p className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">{PERSONAL_INFO.degree} • {PERSONAL_INFO.college}</p>
                <p className="text-xs text-slate-500">{PERSONAL_INFO.email} • {PERSONAL_INFO.location}</p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">Education</h4>
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                  <p className="font-bold">{EDUCATION_DATA[0].degree}</p>
                  <p className="text-slate-500">{EDUCATION_DATA[0].institution} • {EDUCATION_DATA[0].duration}</p>
                  <p className="text-emerald-500 font-bold">CGPA: {EDUCATION_DATA[0].cgpa}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400">Internship Experience</h4>
                {EXPERIENCE_DATA.map((exp) => (
                  <div key={exp.id} className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                    <p className="font-bold">{exp.role} – {exp.organization}</p>
                    <p className="text-slate-500">{exp.duration} • {exp.workMode}</p>
                    <p className="text-slate-600 dark:text-slate-300">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setIsResumeEmbedOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs"
              >
                Close Resume Viewer
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FINAL STORY STATEMENT & CHAPTER 12 TRANSITION BUTTON */}
      <div className="mt-16 pt-10 border-t border-slate-200/80 dark:border-slate-800 text-center space-y-6 max-w-4xl mx-auto px-4">
        <div className="space-y-3">
          <h3 className="text-2xl font-extrabold font-poppins text-slate-900 dark:text-white">
            "So that's the formal version... But honestly..." 🌟
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Varshini reaches the end of the illustrated road, smiles, and points toward the destination ahead.
          </p>
          <p className="text-sm italic font-serif text-indigo-600 dark:text-indigo-400">
            "I'm still learning, and I'm excited about what's next. Maybe the next chapter can be something we build together!"
          </p>
        </div>

        {/* Action Buttons to Chapter 12: Let's Connect */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/20 hover:scale-102 transition-all flex items-center gap-2 group"
          >
            Let's Build Something — Continue to Chapter 12: Let's Connect ➔
          </button>
        </div>
      </div>

    </section>
  );
};
