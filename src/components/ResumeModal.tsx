import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundFx } from '../utils/soundEffects';
import { FileText, Download, Printer, X, CheckCircle2, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [focusMode, setFocusMode] = useState<'All' | 'Full Stack' | 'Software Developer' | 'UI/UX'>('All');

  if (!isOpen) return null;

  const handlePrint = () => {
    soundFx.playChime();
    window.print();
  };

  const handleDownload = (resumeType: string) => {
    soundFx.playChime();
    const resumeFiles: Record<string, string> = {
      'Full Stack': '/resumes/varshinibabu_fullstack_.pdf',
      'Software Developer': '/resumes/Varshinibabu_softwaredeveloper_.pdf',
      'UI/UX': '/resumes/varshinibabu_uiux_.pdf',
      'All': '/resumes/Varshinibabu_softwaredeveloper_.pdf'
    };
    const fileUrl = resumeFiles[resumeType] || resumeFiles['All'];
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileUrl.split('/').pop() || 'resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white text-slate-900 rounded-3xl max-w-4xl w-full p-6 sm:p-10 border border-slate-200 shadow-2xl relative max-h-[90vh] overflow-y-auto font-inter">
        
        {/* Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-poppins font-bold text-lg">Varshini Babu – Curriculum Vitae</h3>
              <p className="text-xs text-slate-500 font-mono">Official PDF Resume Document</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Download Resume Button */}
            <button
              onClick={() => handleDownload(focusMode)}
              className="px-4 py-2 rounded-xl bg-[#6C63FF] text-white font-bold text-xs flex items-center gap-1.5 hover:bg-[#5A5AE8]"
            >
              <Download className="w-4 h-4" /> Download Resume
            </button>

            {/* Filter Focus */}
            <div className="hidden sm:flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              {(['All', 'Full Stack', 'Software Developer', 'UI/UX'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    soundFx.playClick();
                    setFocusMode(mode);
                  }}
                  className={`px-3 py-1 rounded-lg transition-colors ${focusMode === mode ? 'bg-white text-[#6C63FF] shadow-xs' : 'text-slate-600'}`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-slate-800"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Canvas */}
        <div className="pt-8 space-y-6 text-slate-800" id="resume-printable">
          
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row justify-between items-start border-b border-slate-200 pb-6 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold font-poppins text-slate-900">{PERSONAL_INFO.name}</h1>
              <p className="text-sm font-semibold text-[#6C63FF] font-mono mt-0.5">{PERSONAL_INFO.role}</p>
              <p className="text-xs text-slate-600 mt-2 max-w-xl">
                {PERSONAL_INFO.coreMessage}
              </p>
            </div>

            <div className="text-xs font-mono space-y-1 text-slate-600">
              <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#6C63FF]" /> {PERSONAL_INFO.email}</p>
              <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-[#00C9A7]" /> {PERSONAL_INFO.phone}</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#FF6B6B]" /> {PERSONAL_INFO.location}</p>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#6C63FF] mb-2">Education</h2>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex justify-between items-start">
              <div>
                <h3 className="font-poppins font-bold text-sm text-slate-900">{PERSONAL_INFO.degree}</h3>
                <p className="text-xs text-slate-600">{PERSONAL_INFO.college}</p>
                <p className="text-xs text-slate-500 mt-1">Core Focus: Software Engineering, Data Structures, Mobile Computing, Web Technologies.</p>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-purple-100 text-[#6C63FF] font-mono text-[10px] font-bold">2021 - Present</span>
            </div>
          </div>

          {/* Core Technical Skills */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#6C63FF] mb-2">Technical Skills</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-slate-900 font-sans font-bold">Languages</strong>
                <span className="text-slate-600">Java, Kotlin, JavaScript, TypeScript, HTML/CSS</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-slate-900 font-sans font-bold">Frameworks</strong>
                <span className="text-slate-600">React, Node.js, Express.js, Tailwind CSS</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-slate-900 font-sans font-bold">AI & AR Edge</strong>
                <span className="text-slate-600">TensorFlow Lite, YOLOv8, ARCore, OpenCV</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <strong className="block text-slate-900 font-sans font-bold">Databases & Tools</strong>
                <span className="text-slate-600">MongoDB, Git, GitHub, Figma, Android Studio</span>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-[#6C63FF] mb-2">Projects & Engineering Achievements</h2>
            <div className="space-y-3">
              
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-poppins font-bold text-sm text-slate-900">HaloPath AR ✦ (Flagship Project)</h3>
                  <span className="px-2 py-0.5 rounded bg-purple-100 text-[#6C63FF] text-[10px] font-mono font-bold">Android • AI • AR</span>
                </div>
                <p className="text-xs text-slate-600">
                  Engineered an AI & AR obstacle detection Android application for visually impaired individuals running YOLOv8 object classification at 30+ FPS with ARCore raycasting.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-poppins font-bold text-sm text-slate-900">Sweet Delight – Bakery Management System</h3>
                  <span className="px-2 py-0.5 rounded bg-teal-100 text-[#00C9A7] text-[10px] font-mono font-bold">Full Stack Web</span>
                </div>
                <p className="text-xs text-slate-600">
                  Built a React & Node.js web application for managing bakery orders, product catalog, customer cart checkout, and real-time admin inventory tracking.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-poppins font-bold text-sm text-slate-900">FreshBite & Aura – UI/UX Case Studies</h3>
                  <span className="px-2 py-0.5 rounded bg-rose-100 text-[#FF6B6B] text-[10px] font-mono font-bold">Figma • Mobile UX</span>
                </div>
                <p className="text-xs text-slate-600">
                  Designed accessibility-compliant mobile app design systems in Figma with user wireframes and interactive micro-animations.
                </p>
              </div>

            </div>
          </div>

        </div>

        <div className="mt-8 text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#6C63FF] text-white font-bold text-xs"
          >
            Done Viewing Resume
          </button>
        </div>

      </div>
    </div>
  );
};
