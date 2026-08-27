import React, { useState, useEffect } from 'react';
import { ViewMode } from './types';
import { Navbar } from './components/Navbar';
import { WelcomeScreen } from './components/WelcomeScreen';
import { HeroSection } from './components/HeroSection';
import { JourneyMap } from './components/JourneyMap';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { LogoGallerySection } from './components/LogoGallerySection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';
import { soundFx } from './utils/soundEffects';
import { Eye, Compass, Sparkles } from 'lucide-react';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('guided');
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);

  // Check saved mode on mount
  useEffect(() => {
    const savedMode = localStorage.getItem('portfolioMode') as ViewMode | null;
    if (savedMode && (savedMode === 'standard' || savedMode === 'guided')) {
      setViewMode(savedMode);
    }
  }, []);

  // Section observer for active navbar highlighting & storyteller chapter tracking
  useEffect(() => {
    const sectionIds = ['hero', 'journey', 'about', 'skills', 'halopath', 'fullstack', 'uiux', 'sweet-delight', 'logos', 'achievements', 'contact'];
    let lastSpokenSection = '';
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            
            // Auto-speak in guided mode when scrolling to a new section
            if (viewMode === 'guided' && id !== lastSpokenSection && isSoundEnabled) {
              lastSpokenSection = id;
              const dialogues: Record<string, string> = {
                hero: "Hi there! I'm Varshini Babu! Welcome to my interactive portfolio journey. Let's explore together!",
                about: "I love turning ideas into real-world solutions. Here's a glimpse into my background, education, and values!",
                halopath: "My flagship project! AI plus AR obstacle detection to empower visually impaired individuals with real-time audio guidance.",
                fullstack: "Building scalable web portals with Node.js, Express, React, and MongoDB databases.",
                uiux: "Design isn't just how it looks, it's how it works! Explore my mobile app case studies.",
                'sweet-delight': "A little something sweet! Not every project needs to feel serious. Good design can be useful, beautiful, and fun!",
                skills: "So... what do I actually use to build all of this? Let me unpack my developer and design toolkit for you!",
                logos: "Technology is one part of what I create... But sometimes, I start with a blank page and sketch a visual identity!",
                achievements: "A snapshot of hackathon awards, academic certifications, and milestones along my career path.",
                contact: "Thank you for being here! I'm always open to discussing new opportunities or having a friendly chat."
              };
              
              if (dialogues[id] && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(dialogues[id]);
                utterance.rate = 1.0;
                utterance.pitch = 1.1;
                
                const voices = window.speechSynthesis.getVoices();
                const preferredVoice = voices.find(
                  (v) => v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('Natural'))
                );
                if (preferredVoice) {
                  utterance.voice = preferredVoice;
                }
                
                window.speechSynthesis.speak(utterance);
              }
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewMode, isSoundEnabled]);

  const handleAdvanceChapter = () => {
    const chapters = ['hero', 'about', 'halopath', 'fullstack', 'uiux', 'sweet-delight', 'skills', 'logos', 'achievements', 'contact'];
    const currentIndex = chapters.indexOf(activeSection);
    const nextIndex = currentIndex < chapters.length - 1 ? currentIndex + 1 : 0;
    const nextId = chapters[nextIndex];
    
    setActiveSection(nextId);
    const element = document.getElementById(nextId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1F2937] font-['Inter',sans-serif] transition-colors duration-300 relative">
      
      {/* Full Glassmorphism Welcome Screen Overlay */}
      <WelcomeScreen
        isOpen={showWelcomeModal}
        onSelectMode={(mode) => {
          setViewMode(mode);
          setShowWelcomeModal(false);
        }}
        onClose={() => setShowWelcomeModal(false)}
        currentMode={viewMode}
      />

      {/* Main Content - Only shown after welcome screen is closed */}
      {!showWelcomeModal && (
        <>
          {/* Navbar */}
          <Navbar
            viewMode={viewMode}
            setViewMode={setViewMode}
            isSoundEnabled={isSoundEnabled}
            setIsSoundEnabled={setIsSoundEnabled}
            activeSection={activeSection}
            onOpenResume={() => setResumeOpen(true)}
            onOpenWelcomeScreen={() => setShowWelcomeModal(true)}
          />

          {/* Main Content Area */}
          <main>
            {/* Hero Section */}
            <HeroSection
              viewMode={viewMode}
              onBeginJourney={() => {
                const journeyEl = document.getElementById('journey');
                if (journeyEl) journeyEl.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenResume={() => setResumeOpen(true)}
              onContactClick={() => {
                const contactEl = document.getElementById('contact');
                if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
              }}
              onSwitchToStandard={() => setViewMode('standard')}
            />

            {/* Journey Map Section */}
            <JourneyMap
              activeChapterId={activeSection}
              onSelectChapter={(id) => setActiveSection(id)}
            />

            {/* About Me Section */}
            <AboutSection />

            {/* Projects Section - Android, Full Stack, UI/UX */}
            <ProjectsSection />

            {/* Chapter 07: What I Use to Bring Ideas to Life — My Toolkit */}
            <SkillsSection onOpenResume={() => setResumeOpen(true)} />

            {/* Chapter 08: Where Ideas Get Their Identity — Brand & Visual Design */}
            <LogoGallerySection />

            {/* Achievements & Timeline */}
            <AchievementsSection />

            {/* Chapter 09: Contact Section */}
            <ContactSection onOpenResume={() => setResumeOpen(true)} />
          </main>

          {/* Footer */}
          <Footer />
        </>
      )}

      {/* Formal Printable Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

    </div>
  );
}
