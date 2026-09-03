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
                hero: "Hi there! I'm Varshini Babu! Welcome to my little corner of the internet. I'm so happy you're here! Let's explore together!",
                about: "I'd love to share a little about myself - my background, what I've learned, and the values that guide me. Let me tell you my story!",
                halopath: "This project is so close to my heart! I created an AR navigation assistant to help visually impaired people navigate more safely. It means the world to me.",
                fullstack: "I love building beautiful web applications! Using Node.js, React, and MongoDB to create experiences that feel warm and welcoming.",
                uiux: "Design should feel like a warm hug! Here are some of my favorite mobile app designs, crafted with love and care.",
                'sweet-delight': "A little something sweet! I believe good design can be both useful and delightful. Let me show you something fun!",
                skills: "Would you like to see what I use to create all these lovely things? Let me open my toolkit and show you my favorite tools!",
                logos: "Sometimes I start with a blank page and sketch beautiful brand identities! Let me show you the lovely logos I've created.",
                achievements: "Here are some sweet moments from my journey - hackathon wins, certifications, and little milestones that make me smile.",
                contact: "Thank you so much for being here with me! I'd absolutely love to chat about opportunities or just have a friendly conversation."
              };
              
              if (dialogues[id] && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(dialogues[id]);
                utterance.rate = 0.95;
                utterance.pitch = 1.05;

                const voices = window.speechSynthesis.getVoices();
                const preferredVoice = voices.find(
                  (v) => v.lang.startsWith('en') && (v.name.includes('Samantha') || v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Zira') || v.name.includes('Natural'))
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
