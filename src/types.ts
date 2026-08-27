export type ViewMode = 'standard' | 'guided';

export type StoryChapter = {
  id: string;
  title: string;
  shortTitle: string;
  number: string;
  avatarPose: 'hero' | 'sitting' | 'pointing' | 'waving' | 'laptop' | 'coffee' | 'contact' | 'end';
  speechBubble: string;
  hintText: string;
  bgGradient?: string;
};

export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Android'
  | 'Databases'
  | 'UI/UX & Design'
  | 'Tools & Workflow'
  | 'AI & AR';

export interface Skill {
  name: string;
  category: string;
  iconName: string; // Lucide icon or key
  level: number; // 0 to 100
  experienceLabel?: 'Comfortable' | 'Experienced' | 'Working Knowledge' | 'Used in Projects' | 'Exploring';
  highlight: string;
  usageDescription?: string;
  projectCount?: number;
  projectsList?: { name: string; targetId: string }[];
  relatedProject?: {
    name: string;
    targetId: string;
  };
  badgeColor?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Flagship' | 'Full Stack' | 'UI/UX' | 'Logo Design';
  description: string;
  tags: string[];
  image?: string;
  highlights: string[];
  tools?: string[];
  caseStudy?: {
    problem: string;
    solution: string;
    architecture?: string[];
    results: string[];
    goal?: string;
    targetUser?: string;
    userFlow?: { step: string; label: string; desc: string; screenName?: string }[];
    designDecisions?: { decision: string; reason: string; result: string }[];
    colorPalette?: { name: string; hex: string; role: string }[];
    typography?: { name: string; size: string; weight: string; usage: string }[];
    components?: string[];
    screens?: { id: string; title: string; category: string; desc: string; wireframeNotes: string }[];
  };
  liveDemoUrl?: string;
  githubUrl?: string;
  figmaUrl?: string;
  prototypeUrl?: string;
}

export interface LogoItem {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  iconType: string;
  colors: string[];
  description: string;
  image?: string;
  brandConcept?: string;
  designObjective?: string;
  processSteps?: { stage: string; title: string; desc: string }[];
  typography?: { name: string; role: string; usage: string; sampleText?: string }[];
  variations?: { type: string; bg: string; fg: string; label: string }[];
  mockups?: { title: string; type: string; desc: string; previewColor: string }[];
  toolsUsed?: string[];
  sketchNote?: string;
  uiBridgeNote?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  badge: string;
  icon: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  duration: string;
  cgpa?: string;
  highlights: string[];
  coursework: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  workMode: 'Remote' | 'On-site' | 'Hybrid';
  duration: string;
  startDate: string;
  endDate: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  relatedProjectId?: string;
  quote?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  skills: string[];
  certificateUrl?: string;
  verificationUrl?: string;
  previewColor?: string;
}

export interface CareerInterestData {
  preferredRoles: string[];
  workModes: string[];
  locations: string[];
  coreInterests: string[];
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  category: 'Education' | 'Experience' | 'Project' | 'Certification';
  iconName?: string;
  technologies?: string[];
  targetChapterId?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'varshini';
  text: string;
  timestamp: string;
  suggestedQuestions?: string[];
}
