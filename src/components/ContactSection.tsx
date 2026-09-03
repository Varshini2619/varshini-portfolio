import React, { useState } from 'react';
import { PERSONAL_INFO, AVATAR_IMAGES, STORY_CHAPTERS } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { soundFx } from '../utils/soundEffects';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Linkedin,
  Github,
  FileText,
  Sparkles,
  ArrowUp,
  MessageSquare,
  Briefcase,
  HelpCircle,
  Clock,
  Heart,
  Globe,
  Compass,
  Code2,
  Smartphone,
  PenTool,
  Layers,
  Award,
  BookOpen,
  User,
  AlertCircle,
  Smile,
  Zap
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [activeField, setActiveField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Form Field Validation
  const validateForm = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = "I'd love to know your name so I can address you properly! 💕";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Could you share your email with me? I'd love to hear from you!";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Hmm, that email looks a little off. Could you double-check it for me? 💖";
    }

    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = "I'd love to hear more from you! Could you write a little bit more in your message? ✨";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      soundFx.playClick();
      return;
    }

    soundFx.playChime();
    setIsSending(true);

    // EmailJS configuration
    const SERVICE_ID = 'service_sns4y9f';
    const TEMPLATE_ID = 'template_mssb3dj';
    const PUBLIC_KEY = '2R9LzZNFy8DR7Cqc2';

    // Initialize EmailJS with public key
    emailjs.init(PUBLIC_KEY);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_email: PERSONAL_INFO.email,
    };

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then((result) => {
        console.log('Email sent successfully:', result.text);
        setIsSending(false);
        setSubmitted(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#6C63FF', '#00C9A7', '#FF6B6B', '#FFB800'],
        });
      })
      .catch((error) => {
        console.error('Email send failed:', error.text);
        setIsSending(false);
        alert('Failed to send message. Please try again or contact directly via email.');
      });
  };

  const focusField = (fieldId: string) => {
    soundFx.playClick();
    const el = document.getElementById(fieldId);
    if (el) el.focus();
  };

  const scrollToTop = () => {
    soundFx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Chapter Memories to display on the transition road
  const chapterMemories = [
    { label: '01 Intro & Story', icon: User, color: 'from-purple-500 to-indigo-500' },
    { label: '02 HaloPath AR', icon: Smartphone, color: 'from-indigo-500 to-blue-500' },
    { label: '03 Full-Stack Web', icon: Code2, color: 'from-blue-500 to-teal-500' },
    { label: '04 Sweet Delight', icon: Sparkles, color: 'from-teal-500 to-emerald-500' },
    { label: '05 Preetha Physio', icon: Heart, color: 'from-emerald-500 to-green-500' },
    { label: '06 Skills Toolkit', icon: Layers, color: 'from-amber-500 to-orange-500' },
    { label: '07 Branding & Logos', icon: PenTool, color: 'from-orange-500 to-pink-500' },
    { label: '08 Achievements', icon: Award, color: 'from-pink-500 to-rose-500' },
    { label: '09 About Me', icon: BookOpen, color: 'from-rose-500 to-purple-500' },
    { label: '10 Resume & Career', icon: FileText, color: 'from-indigo-600 to-purple-600' },
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50/90 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800 relative overflow-hidden">
      
      {/* Background Soft Glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* STORY ROAD TRANSITION BANNER FROM CHAPTER 11 TO CHAPTER 12 */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white shadow-2xl border border-indigo-500/30 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            {/* Header Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold border border-indigo-500/40">
                  CHAPTER 11 ➔ CHAPTER 12
                </span>
                <span className="text-xs text-slate-400 font-mono">The Story Road Continues</span>
              </div>
              <span className="text-xs font-mono text-indigo-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Final Chapter
              </span>
            </div>

            {/* Transition Dialogue & Memories */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white leading-tight">
                  "That's quite a journey... But the road doesn't really end here." 🛣️✨
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed font-sans">
                  Varshini reaches the end of the illustrated portfolio path, looking back at all the projects, designs, skills, and milestones created along the way. She turns forward with a warm smile.
                </p>

                <p className="text-base font-serif italic text-indigo-200">
                  "Maybe the next chapter can be something we build together."
                </p>
              </div>

              {/* Character Dialogue Box */}
              <div className="lg:col-span-5 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 flex items-center gap-4 shadow-xl">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-indigo-400 shrink-0 shadow-lg bg-indigo-900">
                  <img src={AVATAR_IMAGES.mascotHero} alt="Varshini Mascot Hero" className="w-full h-full object-cover object-top" />
                </div>
                <div className="space-y-1 text-xs">
                  <p className="font-mono font-bold text-indigo-300">VARSHINI BABU</p>
                  <p className="text-slate-200 leading-snug">
                    "Have an idea, a project, an opportunity, or just want to say hello? My inbox is always open!"
                  </p>
                </div>
              </div>

            </div>

            {/* Visual Memories Badges along the Road */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                Visual Memories Along the Portfolio Road:
              </p>
              <div className="flex flex-wrap gap-2">
                {chapterMemories.map((mem, i) => {
                  const MemIcon = mem.icon;
                  return (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-sm border border-white/10 text-[11px] text-slate-200 font-sans flex items-center gap-1.5"
                    >
                      <MemIcon className="w-3 h-3 text-indigo-300" /> {mem.label}
                    </span>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="contact"
          sectionTitle="Chapter 12: Let's Build Something Together"
          defaultPose="standing"
        />

        {/* HERO CALL TO ACTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 font-mono text-xs font-bold border border-indigo-200 dark:border-indigo-800 shadow-sm">
            <Send className="w-3.5 h-3.5" /> CHAPTER 12 • LET'S CONNECT
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-white tracking-tight">
            Let's Build Something <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Together</span> 🤝
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
            Whether it's a full-time role, a freelance design project, a technical collaboration, or simply a conversation about technology and creativity — I'd love to hear from you.
          </p>

          {/* Quick CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => focusField('contact-form')}
              className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Me a Message →
            </button>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs hover:border-indigo-500 transition-all flex items-center gap-2 shadow-sm"
            >
              <Mail className="w-4 h-4 text-pink-500" /> Email Me →
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs hover:border-indigo-500 transition-all flex items-center gap-2 shadow-sm"
            >
              <Linkedin className="w-4 h-4 text-blue-600" /> LinkedIn →
            </a>
          </div>
        </div>

        {/* THREE INTERACTIVE INTENT CARDS (PROJECT / OPPORTUNITY / SAY HI) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          
          {/* Card 01: Have a Project */}
          <div
            onClick={() => {
              setFormData((prev) => ({ ...prev, subject: 'Project Inquiry' }));
              focusField('message-field');
            }}
            className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-lg font-mono group-hover:scale-110 transition-transform shadow-xs">
              01
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white">
                Have a Project?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Let's turn your web or mobile idea into a clean, functional digital reality with React, TypeScript, or Figma.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span>Start a Conversation</span>
              <span>→</span>
            </div>
          </div>

          {/* Card 02: Have an Opportunity */}
          <div
            onClick={() => {
              setFormData((prev) => ({ ...prev, subject: 'Full-Time / Career Opportunity' }));
              focusField('message-field');
            }}
            className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:border-purple-500 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-lg font-mono group-hover:scale-110 transition-transform shadow-xs">
              02
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white">
                Have an Opportunity?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                I'm actively seeking entry-level Frontend Developer, UI/UX Designer, or Junior Software Engineer roles.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-purple-600 dark:text-purple-400">
              <span>Get in Touch</span>
              <span>→</span>
            </div>
          </div>

          {/* Card 03: Just Want to Say Hi */}
          <div
            onClick={() => {
              setFormData((prev) => ({ ...prev, subject: 'Just Saying Hello!' }));
              focusField('message-field');
            }}
            className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 hover:border-pink-500 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400 flex items-center justify-center font-bold text-lg font-mono group-hover:scale-110 transition-transform shadow-xs">
              03
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white">
                Just Want to Say Hi?
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Whether you want to chat about UI trends, tech stacks, or coffee — feedback and connection are always welcome!
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-pink-600 dark:text-pink-400">
              <span>Say Hello</span>
              <span>→</span>
            </div>
          </div>

        </div>

        {/* MAIN CONTACT GRID: CHARACTER DESK SCENE + INTERACTIVE FORM */}
        <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          
          {/* Left Column: Desk Character Scene & Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Illustrated Desk Scene */}
            <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 text-white rounded-3xl p-6 sm:p-8 border border-indigo-500/30 shadow-xl relative overflow-hidden space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-indigo-400 shrink-0 shadow-md bg-indigo-900">
                  <img src={AVATAR_IMAGES.mascotLaptop} alt="Varshini at Desk" className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <h4 className="font-bold font-poppins text-lg text-white">Varshini's Desk 💻</h4>
                  <p className="text-xs text-indigo-300 font-mono">Laptop • Notebook • Sketchbook</p>
                </div>
              </div>

              {/* Notification Speech Bubble */}
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 text-xs text-slate-200 space-y-1">
                <p className="font-bold text-indigo-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> "Oh! Someone's here... Let's talk!"
                </p>
                <p className="text-slate-300 leading-relaxed">
                  I usually respond within 24 hours. Send me a message using the form, or reach out through email or LinkedIn.
                </p>
              </div>

              {/* Availability Chips */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <p className="text-[10px] font-mono uppercase text-indigo-300 font-bold">Currently Open To:</p>
                <div className="flex flex-wrap gap-1.5">
                  {['Full-Time Roles', 'Frontend Dev', 'UI/UX Design', 'Remote / On-site'].map((item, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-md bg-white/10 text-xs font-mono text-slate-200 border border-white/10">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Info Cards */}
            <div className="space-y-3">
              {/* Email Card */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 shadow-sm transition-all flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="truncate">
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase">Direct Email</p>
                  <p className="font-poppins font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate group-hover:text-indigo-600">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase">Location</p>
                  <p className="font-poppins font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              {/* Social Link Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs flex items-center justify-center gap-2 hover:border-indigo-500 transition-all shadow-xs"
                >
                  <Linkedin className="w-4 h-4 text-blue-600" /> LinkedIn
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-xs flex items-center justify-center gap-2 hover:border-indigo-500 transition-all shadow-xs"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form with Character Reactive Avatars */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl relative">
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Mascot Reactive Avatar State Header */}
                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 mb-2">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-indigo-400 shrink-0 bg-indigo-900">
                      <img
                        src={
                          activeField === 'name'
                            ? AVATAR_IMAGES.mascotWaving
                            : activeField === 'email'
                            ? AVATAR_IMAGES.mascotPointing
                            : activeField === 'message'
                            ? AVATAR_IMAGES.mascotLaptop
                            : AVATAR_IMAGES.mascotSmile
                        }
                        alt="Reactive Mascot Avatar"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="text-xs">
                      <p className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                        {activeField === 'name' && "Nice to meet you! What's your name?"}
                        {activeField === 'email' && "Where should I send my reply?"}
                        {activeField === 'message' && "I'm listening! Tell me all about your idea or project."}
                        {!activeField && "Fill out the fields below to get in touch!"}
                      </p>
                    </div>
                  </div>

                  <h4 className="font-poppins font-extrabold text-xl text-slate-900 dark:text-white">
                    Send Me a Message 💬
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Input */}
                    <div>
                      <label className="block text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 mb-1">Your Name *</label>
                      <input
                        id="name-field"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onFocus={() => setActiveField('name')}
                        onBlur={() => setActiveField(null)}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border text-xs font-medium text-slate-900 dark:text-white focus:outline-none transition-colors ${
                          errors.name ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-indigo-600'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3 shrink-0" /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div>
                      <label className="block text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 mb-1">Your Email *</label>
                      <input
                        id="email-field"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onFocus={() => setActiveField('email')}
                        onBlur={() => setActiveField(null)}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border text-xs font-medium text-slate-900 dark:text-white focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-indigo-600'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3 shrink-0" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="Opportunity / Project Collaboration / Saying Hello"
                      value={formData.subject}
                      onFocus={() => setActiveField('message')}
                      onBlur={() => setActiveField(null)}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:border-indigo-600"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 mb-1">Message *</label>
                    <textarea
                      id="message-field"
                      rows={4}
                      placeholder="Tell me about your project, role, or idea..."
                      value={formData.message}
                      onFocus={() => setActiveField('message')}
                      onBlur={() => setActiveField(null)}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border text-xs font-medium text-slate-900 dark:text-white focus:outline-none transition-colors ${
                        errors.message ? 'border-red-500 focus:border-red-500' : 'border-slate-200 dark:border-slate-700 focus:border-indigo-600'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-500 mt-1 flex items-center gap-1 font-mono">
                        <AlertCircle className="w-3 h-3 shrink-0" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-poppins font-bold text-xs shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isSending ? (
                      <span>Sending Envelope...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success Scene */
                <div className="text-center py-8 space-y-5 animate-fade-in">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <h4 className="text-2xl font-extrabold font-poppins text-slate-900 dark:text-white">
                      Message Received! ✉️
                    </h4>

                    {/* Character Envelope Speech Bubble */}
                    <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                      <p className="font-bold text-indigo-600 dark:text-indigo-400">Varshini says:</p>
                      <p className="italic font-serif">"Got it! I'll get back to you soon. Thanks for reaching out!"</p>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Thank you <strong className="text-indigo-600">{formData.name}</strong>! A copy has been routed. You can also send a direct mail to <span className="font-mono">{PERSONAL_INFO.email}</span>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Connection')}&body=${encodeURIComponent(formData.message)}`}
                      className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs hover:bg-indigo-700 transition-colors flex items-center gap-1.5"
                    >
                      <Mail className="w-4 h-4" /> Open Mail Client Fallback
                    </a>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs hover:bg-slate-200"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* FINAL STORY ENDING ROAD & HORIZON VISUAL */}
        <div className="mt-16 pt-12 border-t border-slate-200/80 dark:border-slate-800 text-center space-y-8 relative">
          
          {/* Continuous Hand-Drawn Road Illustration into Horizon */}
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-indigo-500 shadow-xl bg-indigo-900">
              <img src={AVATAR_IMAGES.mascotWaving} alt="Varshini Waving at Horizon" className="w-full h-full object-cover object-top" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-bold">
                THE ROAD CONTINUES
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-slate-900 dark:text-white">
                "Every project starts with an idea."
              </h3>

              <p className="text-sm font-serif italic text-indigo-600 dark:text-indigo-400">
                "Maybe the next one starts here. Thanks for taking the journey through my little world!" 🌟
              </p>
            </div>
          </div>

          {/* Action Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => focusField('contact-form')}
              className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/20 hover:scale-102 transition-all flex items-center gap-2"
            >
              Let's Build Something →
            </button>

            <button
              onClick={onOpenResume}
              className="px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-sm hover:border-indigo-500 transition-all shadow-sm flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-indigo-500" /> View Formal Resume
            </button>

            <button
              onClick={scrollToTop}
              className="px-6 py-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm hover:bg-indigo-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
            >
              <ArrowUp className="w-4 h-4" /> Back to Beginning ↺
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
