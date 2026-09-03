import {
  StoryChapter,
  Skill,
  Project,
  LogoItem,
  Achievement,
  TimelineItem,
  EducationItem,
  ExperienceItem,
  CertificationItem,
  CareerInterestData
} from '../types';

import avatarWaving from '../assets/images/varshini_avatar_waving.jpg';
import avatarLaptop from '../assets/images/varshini_avatar_laptop.jpg';
import avatarPointing from '../assets/images/varshini_avatar_pointing.jpg';
import avatarCoffee from '../assets/images/varshini_avatar_coffee.jpg';
import avatarContact from '../assets/images/varshini_avatar_contact.jpg';
import avatarEnd from '../assets/images/varshini_avatar_end.jpg';

import blissBoutiqueLogo from '../assets/images/bliss-boutique-logo.jpeg';
import kanishuLogo from '../assets/images/kanishu-logo.jpeg';
import preethaLogo from '../assets/images/preetha-logo.jpeg';
import shakthiSriLogo from '../assets/images/shakthi-sri-logo.jpeg';
import shaviraLogo from '../assets/images/shavira-logo.jpeg';
import tedsicLogo from '../assets/images/tedsic-logo.jpeg';
import tedsicPosterLogo from '../assets/images/tedsic-poster-logo.jpeg';
import templeThreadLogo from '../assets/images/temple-thread-logo.jpeg';
import travelLogo from '../assets/images/travel-logo.jpeg';

export const AVATAR_IMAGES = {
  hero: avatarWaving,
  sitting: avatarCoffee,
  pointing: avatarPointing,
  waving: avatarWaving,
  laptop: avatarLaptop,
  coffee: avatarCoffee,
  contact: avatarContact,
  end: avatarEnd,
  real: avatarCoffee,
  avatar3d: avatarCoffee,
  vector: avatarCoffee,
  mascotStanding: avatarWaving,
  mascotLaptop: avatarLaptop,
  mascotPointing: avatarPointing,
  mascotHero: avatarWaving,
  mascotWaving: avatarWaving,
  mascotSmile: avatarCoffee,
};

export const MASCOT_BIBLE = {
  name: "Varshini Babu",
  role: "Software Developer • Storyteller • Portfolio Guide",
  outfit: "Cream white kurta, deep purple dupatta, dark blue leggings, white sneakers, smartwatch",
  characterDialogues: {
    hero: "Hi there! I'm Varshini Babu! Welcome to my little corner of the internet. I'm so happy you're here and excited to share my journey with you! 💕",
    about: "Before we dive into my projects, I'd love to tell you a little about myself and what makes my heart sing when it comes to creating beautiful things with code.",
    skills: "These are the lovely tools I enjoy working with every day - from Full-Stack Web to Android and AI/AR. Let me show you what I love to create!",
    halopath: "This project is so special to me! I combined Android with computer vision to help people who can't see navigate their world more safely. It means a lot to me. 🌸",
    fullstack: "Every web app I build is crafted with love - focusing on making it beautiful, easy to use, and built on solid foundations.",
    uiux: "I believe design should feel warm and welcoming. Here are some of my favorite mobile app designs, created with care and accessibility in mind.",
    logos: "Sometimes I start with a blank page and sketch beautiful brand identities! These are some of the lovely logos I've created for wonderful clients.",
    achievements: "Here are some sweet moments from my journey - hackathon wins, certifications, and little milestones that make me smile.",
    contact: "Thank you so much for being here with me! I'd absolutely love to chat about opportunities, collaborations, or just have a friendly conversation. 💖"
  }
};

export const PERSONAL_INFO = {
  name: "Varshini Babu",
  role: "Developer • Designer • Problem Solver",
  college: "Kingston Engineering College",
  degree: "B.Tech Information Technology",
  tagline: "I love creating beautiful digital experiences that make people's lives a little brighter and easier. 💕",
  email: "varshinibabu458@gmail.com",
  phone: "+91 98765 43210",
  location: "Vellore, India",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://x.com",
  resumeUrl: "#resume",
  coreMessage: "I create meaningful digital experiences by combining software engineering with thoughtful, warm design.",
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "hero",
    number: "01",
    title: "Welcome to My World",
    shortTitle: "Who Am I?",
    avatarPose: "waving",
    speechBubble: "Hi there! I'm Varshini Babu! Welcome to my little corner of the internet. I'm so happy you're here! Let's explore together! ✨",
    hintText: "Click 'Begin Journey' or scroll down to advance through chapters.",
  },
  {
    id: "about",
    number: "02",
    title: "The Person Behind The Code",
    shortTitle: "About Me",
    avatarPose: "laptop",
    speechBubble: "I'd love to share a little about myself - my background, what I've learned, and the values that guide me. Let me tell you my story! 💕",
    hintText: "Learn about my academic focus and problem-solving mindset.",
  },
  {
    id: "halopath",
    number: "03",
    title: "Flagship Innovation: HaloPath AR",
    shortTitle: "HaloPath AR",
    avatarPose: "pointing",
    speechBubble: "This project is so close to my heart! I created an AR navigation assistant to help visually impaired people navigate more safely. It means the world to me. 🌸",
    hintText: "Interact with the live camera & voice guidance mockup simulator!",
  },
  {
    id: "fullstack",
    number: "04",
    title: "Full-Stack Web Engineering",
    shortTitle: "Full Stack",
    avatarPose: "coffee",
    speechBubble: "I love building beautiful web applications! Using Node.js, React, and MongoDB to create experiences that feel warm and welcoming.",
    hintText: "Explore full-stack architecture and interactive live demos.",
  },
  {
    id: "uiux",
    number: "05",
    title: "Thoughtful UI/UX & Mobile Design",
    shortTitle: "UI/UX Designs",
    avatarPose: "coffee",
    speechBubble: "Design should feel like a warm hug! Here are some of my favorite mobile app designs, crafted with love and care. 💖",
    hintText: "Toggle between wireframe and interactive screen flows.",
  },
  {
    id: "sweet-delight",
    number: "06",
    title: "Sweet Delight Bakery Experience",
    shortTitle: "Sweet Delight",
    avatarPose: "pointing",
    speechBubble: "A little something sweet! I believe good design can be both useful and delightful. Let me show you something fun! 🍰",
    hintText: "Build a custom 3-layer cake or try out the interactive order status tracker!",
  },
  {
    id: "skills",
    number: "07",
    title: "What I Use to Bring Ideas to Life",
    shortTitle: "My Toolkit",
    avatarPose: "pointing",
    speechBubble: "Would you like to see what I use to create all these lovely things? Let me open my toolkit and show you my favorite tools! 💕",
    hintText: "Open the interactive toolbox, filter categories, or trace skills to real projects.",
  },
  {
    id: "logos",
    number: "08",
    title: "Where Ideas Get Their Identity",
    shortTitle: "Brand & Visual Design",
    avatarPose: "pointing",
    speechBubble: "Sometimes I start with a blank page and sketch beautiful brand identities! Let me show you the lovely logos I've created. 🎨",
    hintText: "Enter the creative design studio, explore logo transformations, typography, color swatches, and case studies.",
  },
  {
    id: "contact",
    number: "09",
    title: "Let's Build Something Amazing Together",
    shortTitle: "Let's Connect",
    avatarPose: "contact",
    speechBubble: "Thank you so much for being here with me! I'd absolutely love to chat about opportunities or just have a friendly conversation. 💖",
    hintText: "Send me a direct message or download my resume!",
  },
];

export const SKILLS_DATA: Skill[] = [
  {
    name: "Java",
    category: "Programming",
    iconName: "Code2",
    level: 90,
    experienceLabel: "Experienced",
    highlight: "Object-oriented programming, data structures, and algorithmic logic.",
    usageDescription: "Core language used for algorithm practice, object-oriented architecture, and backend logic.",
    projectCount: 3,
    projectsList: [
      { name: "HaloPath AR Core", targetId: "halopath" },
      { name: "Academic Systems", targetId: "about" }
    ],
    badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  },
  {
    name: "Python",
    category: "Programming",
    iconName: "Code2",
    level: 85,
    experienceLabel: "Working Knowledge",
    highlight: "Scripting, machine learning data preparation, and algorithm automation.",
    usageDescription: "Used for AI data processing, dataset formatting, and quick backend API prototypes.",
    projectCount: 2,
    projectsList: [
      { name: "Preetha Physio AI", targetId: "physiotherapy" },
      { name: "HaloPath Dataset Tools", targetId: "halopath" }
    ],
    badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  {
    name: "JavaScript",
    category: "Programming",
    iconName: "FileCode",
    level: 92,
    experienceLabel: "Experienced",
    highlight: "ES6+ syntax, async/await, DOM manipulation, and dynamic web applications.",
    usageDescription: "Core web scripting language powering interactive frontend components and Node APIs.",
    projectCount: 5,
    projectsList: [
      { name: "Sweet Delight Bakery", targetId: "sweet-delight" },
      { name: "Preetha Physiotherapy", targetId: "physiotherapy" },
      { name: "Full Stack Web Apps", targetId: "fullstack" }
    ],
    badgeColor: "bg-yellow-100 text-yellow-800 dark:bg-yellow-950/60 dark:text-yellow-300",
  },
  {
    name: "Kotlin",
    category: "Mobile",
    iconName: "Smartphone",
    level: 88,
    experienceLabel: "Used in Projects",
    highlight: "Native Android development, Jetpack Compose, Coroutines, and CameraX.",
    usageDescription: "Primary language for native mobile engineering and spatial camera integration.",
    projectCount: 2,
    projectsList: [
      { name: "HaloPath AR", targetId: "halopath" },
      { name: "Mobile UI Prototypes", targetId: "uiux" }
    ],
    relatedProject: { name: "HaloPath AR", targetId: "halopath" },
    badgeColor: "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    iconName: "FileSpreadsheet",
    level: 88,
    experienceLabel: "Experienced",
    highlight: "Strong typing, interface declarations, generics, and modular clean code.",
    usageDescription: "Ensures type safety across large React applications and structured data models.",
    projectCount: 4,
    projectsList: [
      { name: "Preetha Physiotherapy", targetId: "physiotherapy" },
      { name: "Sweet Delight", targetId: "sweet-delight" },
      { name: "Portfolio Hub", targetId: "hero" }
    ],
    badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
  },
  {
    name: "React",
    category: "Frontend",
    iconName: "Atom",
    level: 90,
    experienceLabel: "Used in Projects",
    highlight: "Component architecture, React Hooks, Context API, and state management.",
    usageDescription: "Building responsive single-page applications and rich interactive dashboards.",
    projectCount: 4,
    projectsList: [
      { name: "Preetha Physiotherapy", targetId: "physiotherapy" },
      { name: "Sweet Delight Bakery", targetId: "sweet-delight" },
      { name: "Full Stack Web Apps", targetId: "fullstack" }
    ],
    relatedProject: { name: "Full Stack Portals", targetId: "fullstack" },
    badgeColor: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    iconName: "Palette",
    level: 92,
    experienceLabel: "Experienced",
    highlight: "Utility-first CSS, dark mode design tokens, and responsive mobile-first layouts.",
    usageDescription: "Rapid UI layout styling with consistent spacing, typography scales, and visual design systems.",
    projectCount: 5,
    projectsList: [
      { name: "Preetha Physiotherapy", targetId: "physiotherapy" },
      { name: "Sweet Delight Bakery", targetId: "sweet-delight" },
      { name: "Logo Gallery", targetId: "logos" }
    ],
    badgeColor: "bg-teal-100 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300",
  },
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    iconName: "Layout",
    level: 95,
    experienceLabel: "Experienced",
    highlight: "Semantic markup, CSS Grid, Flexbox layouts, and custom keyframe animations.",
    usageDescription: "Foundational markup for accessible web interfaces and fluid CSS layouts.",
    projectCount: 5,
    projectsList: [
      { name: "Sweet Delight", targetId: "sweet-delight" },
      { name: "Preetha Physio", targetId: "physiotherapy" }
    ],
    badgeColor: "bg-orange-100 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
  },
  {
    name: "Node.js & Express",
    category: "Backend",
    iconName: "Server",
    level: 86,
    experienceLabel: "Used in Projects",
    highlight: "RESTful API design, Express middleware, JSON web token auth, and route controllers.",
    usageDescription: "Server-side web service architecture, backend endpoints, and data processing.",
    projectCount: 3,
    projectsList: [
      { name: "Preetha Physiotherapy API", targetId: "physiotherapy" },
      { name: "Full Stack Admin Portal", targetId: "fullstack" }
    ],
    relatedProject: { name: "Full Stack Portals", targetId: "fullstack" },
    badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  {
    name: "MongoDB",
    category: "Databases",
    iconName: "Database",
    level: 84,
    experienceLabel: "Used in Projects",
    highlight: "NoSQL document collections, Mongoose models, indexes, and queries.",
    usageDescription: "Persistent storage for user profiles, clinical records, and application data.",
    projectCount: 2,
    projectsList: [
      { name: "Preetha Physio Records", targetId: "physiotherapy" },
      { name: "Full Stack Database", targetId: "fullstack" }
    ],
    relatedProject: { name: "Full Stack Portals", targetId: "fullstack" },
    badgeColor: "bg-green-100 text-green-700 dark:bg-green-950/60 dark:text-green-300",
  },
  {
    name: "Figma",
    category: "UI/UX & Design",
    iconName: "Figma",
    level: 94,
    experienceLabel: "Experienced",
    highlight: "UI design systems, wireframes, vector logo branding, and interactive prototypes.",
    usageDescription: "Crafting pixel-perfect user journeys, mobile mockups, and brand identities.",
    projectCount: 5,
    projectsList: [
      { name: "Sweet Delight Bakery UI", targetId: "sweet-delight" },
      { name: "Preetha Physio UX", targetId: "physiotherapy" },
      { name: "Brand Logo Gallery", targetId: "logos" },
      { name: "HaloPath App Specs", targetId: "halopath" }
    ],
    relatedProject: { name: "UI/UX Case Studies", targetId: "uiux" },
    badgeColor: "bg-pink-100 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300",
  },
  {
    name: "TensorFlow Lite & YOLOv8",
    category: "AI & AR",
    iconName: "BrainCircuit",
    level: 82,
    experienceLabel: "Used in Projects",
    highlight: "On-device quantized neural networks for real-time mobile inference.",
    usageDescription: "Real-time obstacle classification running offline on mobile edge hardware.",
    projectCount: 1,
    projectsList: [
      { name: "HaloPath AR", targetId: "halopath" }
    ],
    relatedProject: { name: "HaloPath AR", targetId: "halopath" },
    badgeColor: "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300",
  },
  {
    name: "ARCore & CameraX",
    category: "AI & AR",
    iconName: "Eye",
    level: 80,
    experienceLabel: "Used in Projects",
    highlight: "Spatial depth calculation, camera feed streaming, and 3D environment raycasting.",
    usageDescription: "Measuring real-time obstacle distance in meters for audio feedback.",
    projectCount: 1,
    projectsList: [
      { name: "HaloPath AR", targetId: "halopath" }
    ],
    relatedProject: { name: "HaloPath AR", targetId: "halopath" },
    badgeColor: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
  },
  {
    name: "Git & GitHub",
    category: "Tools & Workflow",
    iconName: "GitBranch",
    level: 90,
    experienceLabel: "Comfortable",
    highlight: "Branch management, pull requests, commit history, and code repository hosting.",
    usageDescription: "Version control for all open-source and personal software projects.",
    projectCount: 6,
    projectsList: [
      { name: "All Portfolio Codebases", targetId: "hero" }
    ],
    badgeColor: "bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300",
  },
  {
    name: "VS Code & Android Studio",
    category: "Tools & Workflow",
    iconName: "Tablet",
    level: 90,
    experienceLabel: "Comfortable",
    highlight: "Developer workspace setups, extensions, debugging, and build scripts.",
    usageDescription: "Primary IDEs for web engineering and Android mobile development.",
    projectCount: 6,
    projectsList: [
      { name: "HaloPath AR", targetId: "halopath" },
      { name: "Preetha Physio", targetId: "physiotherapy" }
    ],
    badgeColor: "bg-lime-100 text-lime-800 dark:bg-lime-950/60 dark:text-lime-300",
  },
];

export const FLAGSHIP_PROJECT: Project = {
  id: "halopath-ar",
  title: "HaloPath AR ✦",
  subtitle: "AI-Powered Obstacle Detection for the Visually Impaired",
  category: "Flagship",
  description: "An Android application that uses Augmented Reality (AR) and Artificial Intelligence (AI) to detect obstacles in real-time and provides directional voice navigation assistance to visually impaired individuals.",
  tags: ["TensorFlow Lite", "YOLOv8", "ARCore", "CameraX", "OpenCV", "Kotlin"],
  highlights: [
    "Real-time object detection running on-device at 30+ FPS using YOLOv8 quantized model",
    "Spatial distance estimation using ARCore depth sensing and CameraX live feeds",
    "Intuitive directional spatial voice guidance with customizable speech feedback rate",
    "Minimalist high-contrast haptic interface tailored for accessibility"
  ],
  caseStudy: {
    problem: "Visually impaired individuals face daily navigation hazards from low-hanging obstacles, fast-approaching people, and sudden barriers that standard white canes cannot detect.",
    solution: "HaloPath AR bridges this gap by combining live camera object detection with ARCore spatial depth mapping to give immediate, hands-free voice cues.",
    architecture: [
      "CameraX Video Pipeline -> OpenCV Frame Pre-processing",
      "TensorFlow Lite (YOLOv8 Model) -> Real-time Bounding Box & Class Inference",
      "ARCore Raycasting -> Distance & Spatial Coordinates",
      "Android Text-To-Speech (TTS) + Audio Synthesizer -> Voice Navigation Prompts"
    ],
    results: [
      "94.2% detection accuracy across 15 obstacle categories",
      "<80ms latency from camera frame capture to audio alert",
      "Tested with positive feedback for intuitive directional audio prompts"
    ]
  },
  githubUrl: "https://github.com",
  liveDemoUrl: "https://example.com"
};

export const FULLSTACK_PROJECTS: Project[] = [
  {
    id: "sweet-delight",
    title: "Sweet Delights",
    subtitle: "Luxury Bakery E-Commerce Platform",
    category: "Full Stack",
    description: "A full-stack bakery e-commerce application with AI-powered features, built with React, Node.js, Express, and Firebase.",
    tags: ["React 19", "TypeScript", "Node.js", "Express", "Firebase", "Tailwind CSS", "Google Gemini"],
    highlights: [
      "Product catalog with cakes, sweets, and savouries",
      "Custom orders for special events and occasions",
      "Event planning for weddings, birthdays, and corporate events",
      "Shopping cart with coupon codes and checkout",
      "Wishlist to save favorite products",
      "Product reviews and ratings system",
      "Blog with baking tips and behind-the-scenes content",
      "AI Chatbot for instant bakery-related help",
      "Admin panel to manage products, orders, events, and coupons"
    ],
    caseStudy: {
      problem: "Bakeries need a modern e-commerce platform to manage products, orders, events, and customer interactions efficiently.",
      solution: "Built a full-stack bakery e-commerce platform with React frontend, Express backend, Firebase database, and AI-powered chatbot.",
      architecture: [
        "React 19 + TypeScript + Tailwind CSS Frontend",
        "Node.js + Express Backend",
        "Firebase (Firestore & Authentication) for database",
        "Google Gemini for AI chatbot functionality",
        "Render for deployment",
        "Helmet middleware for security headers",
        "Rate limiting and Content Security Policy"
      ],
      results: [
        "Complete e-commerce platform with AI features",
        "Admin panel for comprehensive management",
        "Secure authentication with Firebase",
        "Coupon system with multiple discount codes"
      ]
    },
    githubUrl: "https://github.com",
    liveDemoUrl: "https://sweet-delights-dc4e.onrender.com/"
  },
  {
    id: "physiotherapy-system",
    title: "Preetha Physio Clinic",
    subtitle: "Modern Physiotherapy Clinic Management System",
    category: "Full Stack",
    description: "A modern physiotherapy clinic management system with patient appointments, reviews, and simulated email functionality.",
    tags: ["React", "TypeScript", "Node.js", "Express", "Supabase", "TailwindCSS", "Framer Motion"],
    highlights: [
      "Patient Registration & Authentication with JWT",
      "Interactive calendar for appointment booking",
      "Patient and Doctor dashboards",
      "Reviews system with edit/delete functionality",
      "Simulated email inbox for appointment confirmations",
      "Treatment gallery with animated showcase",
      "Health blog with educational content"
    ],
    caseStudy: {
      problem: "Physiotherapy clinics need efficient management of patient records, appointments, and communication.",
      solution: "Built a full-stack clinic management system with React frontend, Express backend, and Supabase database.",
      architecture: [
        "React + Vite + TypeScript Frontend",
        "Node.js + Express + TypeScript Backend",
        "Supabase for database and authentication",
        "JWT-based authentication",
        "Resend for email services",
        "Render.com for permanent hosting"
      ],
      results: [
        "Migrated to Render.com for permanent hosting",
        "Fixed Supabase schema issues and improved animations",
        "Added review deletion and improved user experience"
      ]
    },
    githubUrl: "https://github.com/Varshini2619/Preethaphysio",
    liveDemoUrl: "https://preethaphysio-frontend.onrender.com"
  }
];

export const UIUX_PROJECTS: Project[] = [
  {
    id: "food-ordering-app",
    title: "Food Ordering App",
    subtitle: "UI/UX Case Study & Mobile Prototype",
    category: "UI/UX",
    description: "A mobile application design focused on effortless food discovery, customizable meal plans, diet filtering, and transparent real-time courier tracking.",
    tags: ["Mobile Apps", "Food & Delivery", "Figma", "Design System", "Prototyping"],
    tools: ["Figma", "FigJam", "Framer"],
    highlights: [
      "User flow mapping for 3-tap order completion",
      "High-contrast accessible palette meeting WCAG AA standards",
      "Custom micro-interactions for meal ingredient customization",
      "Transparent live order status timeline with courier tracking"
    ],
    figmaUrl: "https://www.figma.com/proto/ieh1o7BGhH3fI6pwEGdXc0/food-app?node-id=2-2&p=f&t=YYroJbSB7KOI8vo0-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2",
    prototypeUrl: "https://www.figma.com/proto/ieh1o7BGhH3fI6pwEGdXc0/food-app?node-id=2-2&p=f&t=YYroJbSB7KOI8vo0-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2",
    caseStudy: {
      problem: "Users experience order fatigue due to cluttered menus, hidden dietary details, and ambiguous delivery arrival times.",
      solution: "Created an intuitive card-based food ordering UI with instant dietary filters (Vegan, Gluten-Free, Keto) and clear visual order tracking.",
      goal: "Reduce average order completion time while providing complete ingredient transparency.",
      targetUser: "Busy working professionals and health-conscious food lovers ordering meals on the go.",
      userFlow: [
        { step: "01", label: "Discovery", desc: "Browse curated category carousel with diet filter toggles.", screenName: "Home Discovery" },
        { step: "02", label: "Customization", desc: "Select portion size, extra toppings, and allergy notes.", screenName: "Meal Details" },
        { step: "03", label: "Cart & Checkout", desc: "Review order breakdown, apply discount codes, and tap express pay.", screenName: "Express Checkout" },
        { step: "04", label: "Live Tracking", desc: "Follow real-time courier progress with estimated arrival timer.", screenName: "Order Tracking" }
      ],
      designDecisions: [
        {
          decision: "Dietary Badge Pills at Top of Feed",
          reason: "Health-conscious users frequently filter meals immediately upon opening the app.",
          result: "Allows instant single-tap filtering without navigating nested submenus."
        },
        {
          decision: "Bottom Sheet Meal Customizer",
          reason: "Preserves user context so they can easily swipe down to return to browsing.",
          result: "Reduced user drop-off rate during item customization."
        },
        {
          decision: "Floating Express Checkout Bar",
          reason: "Maintains clear cart subtotal and single-tap checkout action across all viewports.",
          result: "Increased cart progression clarity."
        }
      ],
      colorPalette: [
        { name: "Fresh Mint", hex: "#00C9A7", role: "Primary Brand Accent" },
        { name: "Warm Orange", hex: "#FF6B6B", role: "Secondary CTA & Highlights" },
        { name: "Crisp Charcoal", hex: "#1F2937", role: "Primary Typography" },
        { name: "Soft Porcelain", hex: "#F8FAFC", role: "Light Canvas Background" }
      ],
      typography: [
        { name: "Plus Jakarta Sans", size: "24px - 32px", weight: "Bold / Extrabold", usage: "Headings & Meal Titles" },
        { name: "Inter", size: "14px - 16px", weight: "Regular / Medium", usage: "Body Copy & Ingredient Lists" }
      ],
      components: ["Primary Buttons", "Dietary Filter Chips", "Meal Cards", "Bottom Sheet Modals", "Progress Stepper"],
      screens: [
        { id: "s1", title: "Home & Meal Discovery", category: "Browse", desc: "Hero promotional banner with sticky category pills and diet filter chips.", wireframeNotes: "Low-fi: Block layout with image placeholders and text rows." },
        { id: "s2", title: "Interactive Meal Detail", category: "Customizer", desc: "Large hero food photo, nutritional macro counters, and ingredient checkboxes.", wireframeNotes: "Low-fi: Skeleton image box with quantity stepper counter." },
        { id: "s3", title: "Cart & Express Checkout", category: "Payment", desc: "Itemized receipt card, address selector, tip picker, and slide-to-confirm button.", wireframeNotes: "Low-fi: Simple summary list with payment method radio buttons." },
        { id: "s4", title: "Live Order Tracker", category: "Status", desc: "Visual timeline stepper showing kitchen prep, courier dispatch, and arrival timer.", wireframeNotes: "Low-fi: Stepper list with estimated time container." }
      ],
      results: [
        "4.8/5 rating in simulated usability testing across 15 participants",
        "Streamlined order flow completed in under 45 seconds"
      ]
    }
  },
  {
    id: "ecommerce-app",
    title: "Ecommerce Page",
    subtitle: "UI/UX Case Study & Mobile Prototype",
    category: "UI/UX",
    description: "An elegant e-commerce design with subtle glassmorphism cards, gesture-driven product previews, one-tap express checkout, and wishlist synchronization.",
    tags: ["E-Commerce", "Web Design", "Mobile Apps", "Figma", "Design System"],
    tools: ["Figma", "Adobe XD", "FigJam"],
    highlights: [
      "3-step streamlined checkout funnel designed for high conversion",
      "Dark and light mode dynamic color token architecture",
      "Interactive micro-animations for wishlist bookmarking and cart badges",
      "Responsive grid layouts engineered for both mobile and desktop screens"
    ],
    figmaUrl: "https://www.figma.com/proto/nSam4K4SJHkUjZZReBGBUv/watch?node-id=3-92&starting-point-node-id=1%3A2&t=XgsCB8CAZbab3Mhj-1",
    prototypeUrl: "https://www.figma.com/proto/nSam4K4SJHkUjZZReBGBUv/watch?node-id=3-92&starting-point-node-id=1%3A2&t=XgsCB8CAZbab3Mhj-1",
    caseStudy: {
      problem: "E-commerce apps often suffer from high cart abandonment caused by multi-page checkouts and dense text.",
      solution: "Engineered a minimalist, visual-first e-commerce experience featuring quick-view drawers and single-screen checkout.",
      goal: "Maximize product visual appeal and eliminate checkout friction.",
      targetUser: "Style-conscious shoppers seeking a clean, fast online shopping experience.",
      userFlow: [
        { step: "01", label: "Catalog", desc: "Explore masonry grid of product cards with instant hover preview.", screenName: "Catalog Grid" },
        { step: "02", label: "Quick View", desc: "Slide out product details drawer with color swatch selector.", screenName: "Product Drawer" },
        { step: "03", label: "Wishlist", desc: "Bookmark favorite items with spring physics feedback.", screenName: "Saved Items" },
        { step: "04", label: "Express Checkout", desc: "Single-page payment with Apple Pay / Card slider.", screenName: "One-Page Checkout" }
      ],
      designDecisions: [
        {
          decision: "Masonry Grid with Asymmetric Hero Cards",
          reason: "Breaks repetitive product lists and draws eye focus to featured seasonal collections.",
          result: "Improved user engagement during catalog browsing."
        },
        {
          decision: "Slide-Out Quick View Drawer",
          reason: "Allows users to inspect sizing, colors, and add to cart without losing their scroll position.",
          result: "Reduced back-and-forth navigation clicks."
        },
        {
          decision: "Color Swatch Live Preview",
          reason: "Updates product photo color in real-time upon tapping swatch pills.",
          result: "Enhanced confidence in product selection."
        }
      ],
      colorPalette: [
        { name: "Deep Indigo", hex: "#4F46E5", role: "Primary Brand Token" },
        { name: "Rose Quartz", hex: "#EC4899", role: "Wishlist Accent & Highlights" },
        { name: "Slate Onyx", hex: "#0F172A", role: "Dark Canvas Base" },
        { name: "Pure Snow", hex: "#FFFFFF", role: "Light Canvas Base" }
      ],
      typography: [
        { name: "Outfit", size: "22px - 36px", weight: "Bold", usage: "Product Titles & Banner Headlines" },
        { name: "Inter", size: "13px - 15px", weight: "Regular", usage: "Specs, Descriptions, Prices" }
      ],
      components: ["Masonry Product Cards", "Color Swatch Selectors", "Slide-out Quick View", "Floating Sticky Cart"],
      screens: [
        { id: "e1", title: "Product Catalog Masonry", category: "Browse", desc: "Clean image-led product grid with quick wishlist heart bookmark.", wireframeNotes: "Low-fi: Grid placeholders with simple price labels." },
        { id: "e2", title: "Quick View Drawer", category: "Product", desc: "Interactive swatch picker, size grid, and add-to-bag button.", wireframeNotes: "Low-fi: Side panel layout with option boxes." },
        { id: "e3", title: "Saved Wishlist Hub", category: "Wishlist", desc: "Organized collection cards with stock availability badges.", wireframeNotes: "Low-fi: Card list with move-to-cart buttons." },
        { id: "e4", title: "One-Page Express Checkout", category: "Checkout", desc: "Compact form accordion with single-tap payment confirmation.", wireframeNotes: "Low-fi: Input fields with payment radio group." }
      ],
      results: [
        "Tested 35% faster checkout completion in user trial sessions",
        "Clean design system praised for high contrast and readability"
      ]
    }
  }
];

export const PROJECTS_BY_CATEGORY = {
  android: {
    id: "android",
    name: "Android",
    icon: "Smartphone",
    description: "Mobile applications with AI and AR capabilities",
    projects: [FLAGSHIP_PROJECT]
  },
  fullstack: {
    id: "fullstack",
    name: "Full Stack",
    icon: "Layers",
    description: "End-to-end web applications with modern tech stacks",
    projects: FULLSTACK_PROJECTS
  },
  uiux: {
    id: "uiux",
    name: "UI/UX",
    icon: "Palette",
    description: "User-centered design and interactive prototypes",
    projects: UIUX_PROJECTS
  }
};

export const SHAVIRAWORKS_BRAND_DATA: LogoItem = {
  id: "shaviraworks",
  name: "ShaviraWorks",
  subtitle: "Creative Design & Tech Studio",
  category: "Design & Tech Identity",
  iconType: "Sparkles",
  colors: ["#6C63FF", "#EC4899", "#10B981", "#0F172A"],
  description: "A signature identity blending tech precision with creative art, featuring geometric monogram curves and radiant gradient token accents.",
  brandConcept: "ShaviraWorks represents the intersection of analytical code engineering and intuitive human-centered graphic design.",
  designObjective: "Build a cohesive, versatile visual brand system that scales seamlessly across dark UI canvases, physical print stationery, vector favicons, and digital media.",
  processSteps: [
    { stage: "01", title: "Research & Identity Mapping", desc: "Exploring monogram geometry blending 'S' and 'W' vectors with modern tech aesthetics." },
    { stage: "02", title: "Grid Vector Sketching", desc: "Precision grid circles and Golden Ratio arc measurements for balanced mark geometry." },
    { stage: "03", title: "Color Spectrum & Tokens", desc: "Formulating high-contrast Indigo, Magenta, and Emerald token pairings." },
    { stage: "04", title: "Typography & Scaling", desc: "Pairing display serif headings with ultra-clean geometric sans body text." },
    { stage: "05", title: "UI System & Mockups", desc: "Extending mark into mobile app icons, dark mode UI headers, and print packaging." }
  ],
  typography: [
    { name: "Poppins / Playfair Display", role: "Primary Display", usage: "Studio Headlines & Brand Statements", sampleText: "Where Ideas Get Their Identity" },
    { name: "Inter / Plus Jakarta Sans", role: "UI Body Text", usage: "Digital Interface Labels & Documentation", sampleText: "Designing human-centered brand identities." },
    { name: "Fira Code", role: "Technical Accent", usage: "Design Token Values & Code Comments", sampleText: "hex: #6C63FF • rgb(108, 99, 255)" }
  ],
  variations: [
    { type: "primary", bg: "#0F172A", fg: "#6C63FF", label: "Primary Dark Mode Emblem" },
    { type: "secondary", bg: "#FFFFFF", fg: "#4F46E5", label: "Clean Light Mode Version" },
    { type: "monochrome", bg: "#000000", fg: "#FFFFFF", label: "High-Contrast Stamp" },
    { type: "icon", bg: "#EEF2FF", fg: "#6C63FF", label: "Favicon & Mobile App Icon" }
  ],
  mockups: [
    { title: "Digital Portfolio UI Header", type: "Web Canvas", desc: "Responsive glassmorphism navbar integrating the glowing vector mark.", previewColor: "#0F172A" },
    { title: "Studio Business Card", type: "Print Media", desc: "350gsm matte black cardstock with foil embossed indigo monogram.", previewColor: "#18181B" },
    { title: "Mobile App Splash Screen", type: "Mobile UI", desc: "Fluid vector scale animation on app launch screen.", previewColor: "#312E81" },
    { title: "Studio Packaging Sleeve", type: "Packaging", desc: "Eco-friendly craft paper wrap with brand sticker seal.", previewColor: "#1F2937" }
  ],
  toolsUsed: ["Figma", "Adobe Illustrator", "Procreate", "Tailwind CSS"],
  sketchNote: "Initial pencil sketches focused on continuous geometric loops connecting logic with creativity.",
  uiBridgeNote: "The ShaviraWorks brand tokens directly power the dark mode color palette, button focus rings, and typography hierarchy used across this entire portfolio application.",
  image: shaviraLogo
};

export const LOGO_GALLERY: LogoItem[] = [
  {
    id: "bliss-boutique",
    name: "Bliss Boutique",
    subtitle: "Fashion & Apparel",
    category: "Fashion",
    iconType: "Sparkles",
    colors: ["#583828", "#D89888", "#585028", "#F8F8E8"],
    image: blissBoutiqueLogo,
    description: "Elegant fashion boutique logo representing style, sophistication, and modern apparel trends.",
    brandConcept: "Bliss Boutique embodies contemporary fashion with a touch of elegance and timeless style.",
    designObjective: "Create a memorable fashion brand identity that resonates with modern, style-conscious consumers.",
    processSteps: [
      { stage: "01", title: "Fashion Research", desc: "Analyzing current fashion trends and boutique aesthetics." },
      { stage: "02", title: "Typography Selection", desc: "Choosing elegant fonts that convey sophistication." },
      { stage: "03", title: "Color Palette", desc: "Selecting soft pinks and bold accent colors." },
      { stage: "04", title: "Final Design", desc: "Refining the logo for various applications." }
    ],
    typography: [
      { name: "Playfair Display", role: "Primary", usage: "Brand Name & Headlines", sampleText: "Bliss Boutique" },
      { name: "Inter", role: "Secondary", usage: "Taglines & Body Text", sampleText: "Elegant Fashion for You" }
    ],
    variations: [
      { type: "primary", bg: "#1F2937", fg: "#FF69B4", label: "Dark Mode" },
      { type: "secondary", bg: "#FFFFFF", fg: "#FF1493", label: "Light Mode" },
      { type: "monochrome", bg: "#000000", fg: "#FFFFFF", label: "Black & White" }
    ],
    mockups: [
      { title: "Shopping Bag", type: "Packaging", desc: "Printed logo on boutique shopping bags.", previewColor: "#1F2937" },
      { title: "Store Signage", type: "Print", desc: "Outdoor storefront signage design.", previewColor: "#FF69B4" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator"],
    sketchNote: "Initial sketches focused on elegant typography and feminine aesthetics.",
    uiBridgeNote: "Inspired the pink accent colors used in fashion-related UI components."
  },
  {
    id: "kanishu",
    name: "Kanishu",
    subtitle: "Personal Logo Design",
    category: "Personal",
    iconType: "User",
    colors: ["#282828", "#F8F8F8"],
    image: kanishuLogo,
    description: "Personal logo design for Kanishu, representing individuality, creativity, and professional identity.",
    brandConcept: "A unique personal logo design created for Kanishu with modern, clean aesthetics.",
    designObjective: "Create a distinctive personal logo that works across professional and creative contexts.",
    processSteps: [
      { stage: "01", title: "Identity Research", desc: "Understanding personal brand values and vision." },
      { stage: "02", title: "Concept Development", desc: "Exploring various logo concepts and styles." },
      { stage: "03", title: "Color Selection", desc: "Choosing professional yet creative color palette." },
      { stage: "04", title: "Final Polish", desc: "Refining the design for versatility." }
    ],
    typography: [
      { name: "Poppins", role: "Primary", usage: "Name", sampleText: "Kanishu" },
      { name: "Inter", role: "Secondary", usage: "Taglines", sampleText: "Creative Professional" }
    ],
    variations: [
      { type: "primary", bg: "#0F172A", fg: "#6366F1", label: "Dark Canvas" },
      { type: "secondary", bg: "#FFFFFF", fg: "#4F46E5", label: "Light Canvas" },
      { type: "monochrome", bg: "#18181B", fg: "#FFFFFF", label: "Monochrome" }
    ],
    mockups: [
      { title: "Business Card", type: "Print", desc: "Professional business card design.", previewColor: "#0F172A" },
      { title: "Digital Profile", type: "Digital", desc: "Social media profile avatar.", previewColor: "#6366F1" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator"],
    sketchNote: "Explored minimalist typography and geometric shapes.",
    uiBridgeNote: "Influenced the indigo color scheme for professional sections."
  },
  {
    id: "preetha",
    name: "Preetha",
    subtitle: "Personal Logo Design",
    category: "Personal",
    iconType: "Heart",
    colors: ["#886898", "#D8B8E8", "#C8A8D8"],
    image: preethaLogo,
    description: "Personal logo design for Preetha, representing wellness, care, and professional identity.",
    brandConcept: "A personal logo design created for Preetha with a focus on healthcare and well-being.",
    designObjective: "Create a personal logo that conveys trust, care, and professionalism.",
    processSteps: [
      { stage: "01", title: "Healthcare Research", desc: "Studying medical brand aesthetics and trust factors." },
      { stage: "02", title: "Symbol Development", desc: "Creating symbols that represent care and healing." },
      { stage: "03", title: "Color Psychology", desc: "Selecting calming green tones for wellness." },
      { stage: "04", title: "Application Testing", desc: "Testing on medical stationery and digital platforms." }
    ],
    typography: [
      { name: "Poppins", role: "Primary", usage: "Name", sampleText: "Preetha" },
      { name: "Inter", role: "Secondary", usage: "Taglines", sampleText: "Care & Wellness" }
    ],
    variations: [
      { type: "primary", bg: "#064E3B", fg: "#10B981", label: "Medical Green" },
      { type: "secondary", bg: "#F0FDF4", fg: "#059669", label: "Light Wellness" },
      { type: "monochrome", bg: "#111827", fg: "#34D399", label: "Clean Medical" }
    ],
    mockups: [
      { title: "Medical Stationery", type: "Print", desc: "Prescription pads and letterheads.", previewColor: "#064E3B" },
      { title: "Clinic Signage", type: "Signage", desc: "Healthcare facility exterior signage.", previewColor: "#10B981" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator"],
    sketchNote: "Focused on symbols representing health and healing.",
    uiBridgeNote: "Inspired the green color palette for healthcare-related projects."
  },
  {
    id: "shakthi-sri",
    name: "Shakthi Sri",
    subtitle: "Personal Logo Design",
    category: "Personal",
    iconType: "Star",
    colors: ["#6818A8", "#6818B8", "#080808"],
    image: shakthiSriLogo,
    description: "Personal logo design for Shakthi Sri, representing heritage, strength, and cultural values.",
    brandConcept: "A personal logo design created for Shakthi Sri with traditional values and modern aesthetics.",
    designObjective: "Create a personal logo that honors tradition while appealing to modern audiences.",
    processSteps: [
      { stage: "01", title: "Cultural Research", desc: "Studying traditional design elements and symbolism." },
      { stage: "02", title: "Symbol Integration", desc: "Incorporating traditional motifs into modern design." },
      { stage: "03", title: "Color Selection", desc: "Choosing warm, traditional color palette." },
      { stage: "04", title: "Modern Adaptation", desc: "Balancing tradition with contemporary design." }
    ],
    typography: [
      { name: "Playfair Display", role: "Primary", usage: "Name", sampleText: "Shakthi Sri" },
      { name: "Inter", role: "Secondary", usage: "Taglines", sampleText: "Heritage & Tradition" }
    ],
    variations: [
      { type: "primary", bg: "#451A03", fg: "#F59E0B", label: "Traditional Dark" },
      { type: "secondary", bg: "#FFFBEB", fg: "#D97706", label: "Warm Light" },
      { type: "monochrome", bg: "#18181B", fg: "#FBBF24", label: "Classic Gold" }
    ],
    mockups: [
      { title: "Ceremonial Items", type: "Packaging", desc: "Traditional product packaging design.", previewColor: "#451A03" },
      { title: "Event Banner", type: "Print", desc: "Cultural event promotional materials.", previewColor: "#F59E0B" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator"],
    sketchNote: "Explored traditional motifs and cultural symbols.",
    uiBridgeNote: "Influenced warm accent colors for traditional-themed sections."
  },
  {
    id: "shavira",
    name: "Shavira",
    subtitle: "Creative Studio",
    category: "Creative",
    iconType: "Sparkles",
    colors: ["#E8B8B8", "#D8A8A8", "#281818", "#180808"],
    image: shaviraLogo,
    description: "Creative studio logo representing innovation, artistry, and design excellence.",
    brandConcept: "Shavira represents the intersection of creativity and professional design services.",
    designObjective: "Build a creative brand identity that stands out in the design industry.",
    processSteps: [
      { stage: "01", title: "Creative Research", desc: "Analyzing design studio branding trends." },
      { stage: "02", title: "Concept Development", desc: "Exploring creative and artistic logo concepts." },
      { stage: "03", title: "Color Palette", desc: "Selecting vibrant, creative color scheme." },
      { stage: "04", title: "Brand System", desc: "Creating comprehensive brand guidelines." }
    ],
    typography: [
      { name: "Poppins", role: "Primary", usage: "Studio Name", sampleText: "Shavira Studio" },
      { name: "Inter", role: "Secondary", usage: "Services", sampleText: "Creative Design Solutions" }
    ],
    variations: [
      { type: "primary", bg: "#0F172A", fg: "#6C63FF", label: "Creative Dark" },
      { type: "secondary", bg: "#FFFFFF", fg: "#EC4899", label: "Vibrant Light" },
      { type: "monochrome", bg: "#18181B", fg: "#FFFFFF", label: "Clean Studio" }
    ],
    mockups: [
      { title: "Portfolio Cover", type: "Digital", desc: "Design portfolio cover design.", previewColor: "#0F172A" },
      { title: "Business Card", type: "Print", desc: "Studio business card with creative design.", previewColor: "#6C63FF" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator", "Procreate"],
    sketchNote: "Explored abstract shapes and creative typography.",
    uiBridgeNote: "Directly inspired the portfolio's primary color theme."
  },
  {
    id: "tedsic",
    name: "Tedsic",
    subtitle: "Technology Brand",
    category: "Technology",
    iconType: "Cpu",
    colors: ["#483828", "#382818", "#E8D8C8", "#E8E8C8"],
    image: tedsicLogo,
    description: "Technology brand logo representing innovation, digital solutions, and tech expertise.",
    brandConcept: "Tedsic embodies modern technology with a focus on digital innovation.",
    designObjective: "Create a tech brand identity that conveys innovation and reliability.",
    processSteps: [
      { stage: "01", title: "Tech Research", desc: "Analyzing technology brand trends and aesthetics." },
      { stage: "02", title: "Digital Concepts", desc: "Exploring tech-inspired logo concepts." },
      { stage: "03", title: "Color Selection", desc: "Choosing professional blue color palette." },
      { stage: "04", title: "Digital Testing", desc: "Testing on digital platforms and interfaces." }
    ],
    typography: [
      { name: "Inter", role: "Primary", usage: "Brand Name", sampleText: "Tedsic Technology" },
      { name: "JetBrains Mono", role: "Secondary", usage: "Tech Specs", sampleText: "Digital Innovation" }
    ],
    variations: [
      { type: "primary", bg: "#1E3A8A", fg: "#3B82F6", label: "Tech Blue" },
      { type: "secondary", bg: "#EFF6FF", fg: "#2563EB", label: "Digital Light" },
      { type: "monochrome", bg: "#111827", fg: "#60A5FA", label: "Clean Tech" }
    ],
    mockups: [
      { title: "App Interface", type: "Digital", desc: "Mobile app interface with logo integration.", previewColor: "#1E3A8A" },
      { title: "Tech Poster", type: "Print", desc: "Technology conference poster design.", previewColor: "#3B82F6" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator"],
    sketchNote: "Focused on geometric shapes and tech-inspired elements.",
    uiBridgeNote: "Inspired the blue color scheme for technology sections."
  },
  {
    id: "temple-thread",
    name: "Temple Thread",
    subtitle: "Textile Brand",
    category: "Textile",
    iconType: "Scissors",
    colors: ["#C8A888", "#D8B898", "#382008", "#E8D8C8"],
    image: templeThreadLogo,
    description: "Textile brand logo representing craftsmanship, quality fabrics, and traditional weaving.",
    brandConcept: "Temple Thread embodies the art of textile craftsmanship and quality fabrics.",
    designObjective: "Create a textile brand identity that conveys quality and tradition.",
    processSteps: [
      { stage: "01", title: "Textile Research", desc: "Studying textile industry branding and aesthetics." },
      { stage: "02", title: "Craft Symbols", desc: "Incorporating textile and weaving symbols." },
      { stage: "03", title: "Color Selection", desc: "Choosing rich red tones for warmth and tradition." },
      { stage: "04", title: "Fabric Testing", desc: "Testing logo on fabric tags and labels." }
    ],
    typography: [
      { name: "Playfair Display", role: "Primary", usage: "Brand Name", sampleText: "Temple Thread" },
      { name: "Inter", role: "Secondary", usage: "Fabric Details", sampleText: "Quality Textiles" }
    ],
    variations: [
      { type: "primary", bg: "#450A0A", fg: "#DC2626", label: "Rich Red" },
      { type: "secondary", bg: "#FEF2F2", fg: "#B91C1C", label: "Warm Light" },
      { type: "monochrome", bg: "#18181B", fg: "#F87171", label: "Classic Textile" }
    ],
    mockups: [
      { title: "Fabric Label", type: "Packaging", desc: "Clothing fabric label design.", previewColor: "#450A0A" },
      { title: "Store Display", type: "Retail", desc: "Textile store display signage.", previewColor: "#DC2626" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator"],
    sketchNote: "Explored textile patterns and weaving motifs.",
    uiBridgeNote: "Influenced warm accent colors for textile-related content."
  },
  {
    id: "travel",
    name: "Travel",
    subtitle: "Travel Brand",
    category: "Travel",
    iconType: "Plane",
    colors: ["#082858", "#083868", "#089898", "#F8F8F8"],
    image: travelLogo,
    description: "Travel brand logo representing adventure, exploration, and journey experiences.",
    brandConcept: "Travel embodies the spirit of adventure and memorable journey experiences.",
    designObjective: "Create a travel brand identity that inspires wanderlust and adventure.",
    processSteps: [
      { stage: "01", title: "Travel Research", desc: "Analyzing travel industry branding trends." },
      { stage: "02", title: "Adventure Symbols", desc: "Incorporating travel and exploration symbols." },
      { stage: "03", title: "Color Selection", desc: "Choosing ocean blue tones for adventure." },
      { stage: "04", title: "Application Testing", desc: "Testing on travel materials and digital platforms." }
    ],
    typography: [
      { name: "Poppins", role: "Primary", usage: "Brand Name", sampleText: "Travel Adventures" },
      { name: "Inter", role: "Secondary", usage: "Taglines", sampleText: "Explore the World" }
    ],
    variations: [
      { type: "primary", bg: "#164E63", fg: "#0891B2", label: "Ocean Blue" },
      { type: "secondary", bg: "#ECFEFF", fg: "#0E7490", label: "Sky Light" },
      { type: "monochrome", bg: "#111827", fg: "#22D3EE", label: "Clean Travel" }
    ],
    mockups: [
      { title: "Luggage Tag", type: "Packaging", desc: "Travel luggage tag design.", previewColor: "#164E63" },
      { title: "Travel Brochure", type: "Print", desc: "Travel brochure and promotional materials.", previewColor: "#0891B2" }
    ],
    toolsUsed: ["Figma", "Adobe Illustrator"],
    sketchNote: "Focused on travel symbols and adventure imagery.",
    uiBridgeNote: "Inspired the blue color palette for travel-related sections."
  }
];

export const ACHIEVEMENTS: Achievement[] = [];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "edu-btech",
    degree: "B.Tech in Information Technology",
    field: "Information Technology",
    institution: "Kingston Engineering College",
    location: "Vellore, Tamil Nadu, India (Affiliated to Anna University)",
    duration: "2022 - 2026",
    cgpa: "8.5 / 10.0 CGPA",
    highlights: [
      "Consistently maintained strong academic standing with focus on Software Engineering & Data Structures.",
      "Lead developer for HaloPath AR accessibility project presented at college innovation summit.",
      "Active participant in technical symposiums, UI/UX design sprints, and hackathons."
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java)",
      "Web Technology & Cloud Computing",
      "Mobile Application Development (Kotlin/Android)",
      "Database Management Systems (SQL/NoSQL)",
      "Software Engineering & Agile Methodologies"
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-focuslogic",
    role: "Web Designing Intern",
    organization: "FocusLogic IT Services",
    location: "Chennai, India",
    workMode: "On-site",
    duration: "To be provided",
    startDate: "To be provided",
    endDate: "To be provided",
    description: "Web designing internship at FocusLogic IT Services.",
    responsibilities: [
      "To be provided"
    ],
    technologies: ["To be provided"],
    quote: "To be provided"
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [];

export const CAREER_INTERESTS_DATA: CareerInterestData = {
  preferredRoles: [
    "Frontend Developer",
    "UI/UX Designer",
    "Product Designer",
    "Junior Web Developer",
    "Junior Software Engineer",
    "Full Stack Developer"
  ],
  workModes: ["On-site", "Hybrid", "Remote", "Relocation Open"],
  locations: ["Chennai, India", "Bengaluru, India", "Hyderabad, India", "Remote (Global)"],
  coreInterests: [
    "Building intuitive React & TypeScript web interfaces",
    "Designing accessible mobile user experiences in Figma",
    "Developing creative, human-centered software solutions",
    "Continuous learning in full-stack architecture & AI integrations"
  ]
};

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "t1",
    year: "2021 - 2025",
    title: "B.Tech Information Technology",
    organization: "Kingston Engineering College (Anna Univ)",
    description: "Built strong foundations in Data Structures, Web Engineering, Java, and Mobile Development.",
    category: "Education",
    iconName: "GraduationCap",
    technologies: ["Java", "Web Tech", "DSA", "DBMS"],
    targetChapterId: "journey"
  },
  {
    id: "t2",
    year: "2023 - 2024",
    title: "HaloPath AR Development Lead",
    organization: "College Innovation Lab",
    description: "Spearheaded Android ARCore + TensorFlow Lite accessibility app for visually impaired navigation.",
    category: "Experience",
    iconName: "Smartphone",
    technologies: ["Kotlin", "ARCore", "TensorFlow Lite"],
    targetChapterId: "halopath"
  },
  {
    id: "t3",
    year: "2024",
    title: "UI/UX & Frontend Development Internships",
    organization: "Tech Solutions & Innovative Product Labs",
    description: "Designed mobile app wireframes in Figma and built responsive React components for real applications.",
    category: "Experience",
    iconName: "Briefcase",
    technologies: ["React", "TypeScript", "Figma", "Tailwind CSS"],
    targetChapterId: "journey"
  },
  {
    id: "t4",
    year: "2024",
    title: "Full-Stack Web & Design Showcase",
    organization: "Sweet Delight, Preetha Physio & FreshBite",
    description: "Engineered full-stack bakery portals, healthcare patient systems, and brand identity systems.",
    category: "Project",
    iconName: "Code2",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    targetChapterId: "fullstack"
  },
  {
    id: "t5",
    year: "2024 - Present",
    title: "Certifications & Career Ready",
    organization: "Meta, Google & AWS Certified",
    description: "Completed Meta Frontend & Google UX credentials; actively available for full-time developer & designer roles.",
    category: "Certification",
    iconName: "Award",
    technologies: ["Meta Certified", "Google Certified", "AWS Certified"],
    targetChapterId: "journey"
  }
];

export const PRESET_QA_QUESTIONS = [
  {
    question: "What inspired you to build HaloPath AR?",
    answer: "I wanted to apply technology to solve a real human challenge. Navigation for visually impaired individuals requires instant spatial awareness, so combining ARCore depth with TensorFlow Lite on-device AI was the perfect solution!"
  },
  {
    question: "What are your primary technical strengths?",
    answer: "My core strengths are React & TypeScript for web, Kotlin & ARCore for Android, Node.js/Express for APIs, and Figma for intuitive UI/UX design. I bridge code and design seamlessly!"
  },
  {
    question: "Are you available for full-time job offers?",
    answer: "Yes! I am a final-year B.Tech IT student eager to contribute as a Software Development Engineer, Frontend Developer, or Full Stack Developer."
  },
  {
    question: "How do you approach UI/UX design?",
    answer: "I follow an accessibility-first, clean visual hierarchy. Design isn't just aesthetic; every button size, color contrast ratio, and spacing decision has a mathematical and functional purpose."
  }
];

export const SWEET_DELIGHT_DATA = {
  id: "sweet-delight",
  title: "Sweet Delight",
  subtitle: "A playful digital experience built around everyone's favorite thing — desserts.",
  category: "Full Stack • Creative Web",
  role: "Full-Stack Developer & UI/UX Designer",
  targetPlatform: "Web & Responsive Mobile",
  techStack: [
    { name: "React", icon: "Atom", purpose: "Interactive component rendering & dynamic cake builder state" },
    { name: "Node.js & Express", icon: "Server", purpose: "RESTful API routes for order processing & inventory queries" },
    { name: "MongoDB", icon: "Database", purpose: "NoSQL collections for desserts, custom orders, and admin sales" },
    { name: "Tailwind CSS", icon: "Palette", purpose: "Pastel design tokens, responsive cards, and micro-interactions" },
    { name: "Framer Motion", icon: "Zap", purpose: "Smooth page transitions, spring physics, and bounce effects" },
    { name: "Web Audio API", icon: "Volume2", purpose: "Chime sound effects on dessert interactions and checkout" }
  ],
  description: "A full-stack bakery web application combining custom cake building, interactive dessert browsing, real-time order tracking, and administrative bakery analytics.",
  ideaStory: "Not every project needs to feel serious. Sometimes, building something playful is the best way to explore creativity, interactive animation, and user-delightful micro-interactions while maintaining full-stack architecture.",
  userFlow: [
    { step: "01", label: "Landing Page", desc: "Hero presentation with floating dessert illustrations and featured daily specials.", screenName: "Storefront Home" },
    { step: "02", label: "Explore Desserts", desc: "Interactive gallery with category filtering (Cakes, Cupcakes, Cookies, Donuts, Gelato).", screenName: "Dessert Menu" },
    { step: "03", label: "Custom Cake Builder", desc: "Interactive 3-layer cake builder choosing base flavour, frosting, and toppings.", screenName: "Customizer Sandbox" },
    { step: "04", label: "Add to Bakery Box", desc: "Review order breakdown, apply discount code, and slide to confirm checkout.", screenName: "Express Bakery Box" },
    { step: "05", label: "Live Order Tracker", desc: "Real-time order status timeline from kitchen baking to courier dispatch.", screenName: "Order Status Tracker" }
  ],
  desserts: [
    { id: "d1", name: "Strawberry Velvet Dream Cake", category: "Cakes", price: 28.50, calories: "380 kcal / slice", rating: 4.9, icon: "🎂", imageColor: "from-rose-400 to-pink-500", desc: "Triple-layer strawberry sponge filled with organic berry compote and whipped cream cheese frosting." },
    { id: "d2", name: "Glazed Berry Donut Stack", category: "Donuts", price: 12.00, calories: "260 kcal / donut", rating: 4.8, icon: "🍩", imageColor: "from-amber-400 to-[#FF6B6B]", desc: "Fluffy artisan yeast donuts glazed with wild blueberry glaze and rainbow sprinkles." },
    { id: "d3", name: "Matcha Choco Swirl Cupcake", category: "Cupcakes", price: 4.50, calories: "210 kcal / pc", rating: 4.9, icon: "🧁", imageColor: "from-emerald-400 to-[#00C9A7]", desc: "Uji matcha sponge topped with dark Belgian chocolate ganache and edible gold flakes." },
    { id: "d4", name: "Salted Caramel Cookie Box", category: "Cookies", price: 15.00, calories: "180 kcal / cookie", rating: 4.7, icon: "🍪", imageColor: "from-amber-600 to-yellow-500", desc: "Soft-baked chocolate chip cookies infused with gooey salted caramel centers." },
    { id: "d5", name: "Lavender Berry Gelato Scoop", category: "Ice Cream", price: 6.00, calories: "150 kcal / scoop", rating: 4.9, icon: "🍨", imageColor: "from-purple-400 to-indigo-500", desc: "Creamy artisanal gelato infused with French lavender flowers and blackberry swirl." },
    { id: "d6", name: "Mango Passion Mousse Cake", category: "Cakes", price: 24.00, calories: "310 kcal / slice", rating: 4.8, icon: "🍰", imageColor: "from-yellow-400 to-orange-500", desc: "Tropical mango mousse layered over almond dacquoise and white chocolate glaze." }
  ],
  designSystem: {
    colorPalette: [
      { name: "Pastel Rose", hex: "#FF6B6B", role: "Primary Brand Accent & CTAs" },
      { name: "Vanilla Cream", hex: "#FFF8F0", role: "Light Theme Background Base" },
      { name: "Mint Frost", hex: "#00C9A7", role: "Success States & Badges" },
      { name: "Cocoa Dark", hex: "#2D1B2D", role: "Dark Theme Base & Rich Text" },
      { name: "Soft Berry", hex: "#E056FD", role: "Secondary Accents & Highlights" },
      { name: "Warm Caramel", hex: "#F0932B", role: "Star Ratings & Warm Accents" }
    ],
    typography: [
      { name: "Outfit / Plus Jakarta Sans", size: "24px - 36px", weight: "Bold / Extrabold", usage: "Bakery Headers & Meal Titles" },
      { name: "Inter", size: "13px - 16px", weight: "Regular / Medium", usage: "Ingredient List, Descriptions & Prices" }
    ]
  },
  features: [
    { title: "Interactive Cake Customizer", desc: "Build a custom 3-layer cake live in browser, selecting flavours, frosting, and toppings.", icon: "Sparkles" },
    { title: "Responsive Storefront", desc: "Fluid card layouts engineered to adapt seamlessly across Desktop, Tablet, and Mobile devices.", icon: "Smartphone" },
    { title: "Real-Time Order Tracker", desc: "Visual timeline stepper updating order progress from baking queue to courier arrival.", icon: "Clock" },
    { title: "Admin Bakery Analytics", desc: "Full-stack dashboard tracking daily cake sales, revenue graphs, and low-inventory alerts.", icon: "BarChart3" },
    { title: "Micro-Interaction Sound FX", desc: "Light audio feedback chimes on adding items, customizer toggles, and express checkout.", icon: "Volume2" },
    { title: "WCAG AA Accessible", desc: "High contrast color palette with accessible keyboard focus rings and screen reader support.", icon: "ShieldCheck" }
  ],
  challenges: [
    {
      challenge: "Balancing playful, cute aesthetics with high performance and accessibility.",
      solution: "Used CSS keyframe transforms and vector SVGs instead of heavy raster particles, maintaining 60 FPS while keeping 4.5:1 WCAG AA contrast."
    },
    {
      challenge: "Managing dynamic state for multi-layer cake customization.",
      solution: "Engineered a React customizer hook calculating real-time cake preview layers, calories, and subtotal dynamically."
    }
  ],
  screens: [
    { id: "s1", title: "Storefront Home", category: "Landing Page", desc: "Hero presentation featuring floating dessert items, daily specials, and category carousels." },
    { id: "s2", title: "Interactive Cake Customizer", category: "Builder", desc: "Live 3-layer cake customizer with flavour toggles, frosting styles, and message piping." },
    { id: "s3", title: "Dessert Menu Grid", category: "Catalog", desc: "Interactive menu cards with category filters, calorie counters, and quick add-to-box actions." },
    { id: "s4", title: "Bakery Box & Express Checkout", category: "Cart", desc: "Itemized receipt drawer with promo code apply field and slide-to-confirm payment." },
    { id: "s5", title: "Live Order Status Tracker", category: "Status", desc: "Animated stepper tracking order progression through kitchen baking to doorstep delivery." },
    { id: "s6", title: "Bakery Admin Dashboard", category: "Analytics", desc: "Full-stack admin metrics with revenue graphs, active kitchen queue, and stock manager." }
  ],
  storyDialogue: [
    { step: "01", pose: "hero", speech: "Okay... enough screens for now.", caption: "Varshini closes her design sketchbook." },
    { step: "02", pose: "sitting", speech: "Let's make something a little sweeter!", caption: "Walking down the road into a dessert-themed workspace." },
    { step: "03", pose: "pointing", speech: "Welcome to Sweet Delight! Here, design, code, and playful product experience come together.", caption: "Presenting the interactive bakery experience." },
    { step: "04", pose: "hero", speech: "I wanted this project to feel as enjoyable as the things it represents — good design can be useful, beautiful, and fun!", caption: "Highlighting creative web engineering." },
    { step: "05", pose: "pointing", speech: "Try building a custom 3-layer cake or placing a simulated order below!", caption: "Inviting interactive exploration." },
    { step: "06", pose: "sitting", speech: "That was fun! Now, let's look at something built around a different kind of experience.", caption: "Preparing to transition to Chapter 07: Physiotherapy Project." }
  ],
  liveUrl: "https://example.com/sweet-delight",
  githubUrl: "https://github.com/varshinibabu/sweet-delight-bakery"
};

export const PHYSIOTHERAPY_PROJECT_DATA = {
  id: "physiotherapy",
  title: "Preetha Physiotherapy",
  subtitle: "AI-Powered Healthcare Management System",
  chapterTagline: "Technology With a Purpose",
  supportingLine: "Designing a digital experience for a more organized and user-friendly physiotherapy environment.",
  category: "Full Stack • Healthcare & AI System",
  role: "Full-Stack Developer & Lead UI/UX Designer",
  targetPlatform: "Web & Responsive Mobile / Tablet",
  techStack: [
    { name: "React & TypeScript", icon: "Atom", purpose: "Responsive clinical dashboard, patient portal, and interactive charts" },
    { name: "Node.js & Express", icon: "Server", purpose: "RESTful API services for appointments, patient profiles, and medical records" },
    { name: "MongoDB", icon: "Database", purpose: "Document store for patient histories, appointment slots, and therapy routines" },
    { name: "Tailwind CSS", icon: "Palette", purpose: "Calm clinical theme tokens (Teal/Slate), accessible components, and WCAG AA contrast" },
    { name: "Python / MediaPipe", icon: "Cpu", purpose: "Computer vision pose detection helper for guided posture & exercise form logging" },
    { name: "Recharts & D3", icon: "BarChart3", purpose: "Joint range of motion (ROM) graphs & rehabilitation progress visualization" }
  ],
  description: "A digital solution designed to bring structure, accessibility, and a calm, user-friendly digital experience to physiotherapy clinical workflows, patient appointment scheduling, and exercise tracking.",
  ideaStory: "Not every project starts with a blank canvas. Sometimes it starts with a real-world need: simplifying patient record organization, providing clear exercise visual guides, and supporting clinicians with organized digital tools.",
  problem: {
    title: "The Challenge",
    summary: "Traditional paper-based charts and fragmented scheduling systems often result in administrative overhead, missed appointment tracking, and poor patient engagement with home exercise routines.",
    points: [
      "Fragmented appointment records and manual patient chart updates.",
      "Difficulty for patients in remembering exact exercise techniques and angles prescribed at the clinic.",
      "Lack of clear visual progress indicators for joint mobility and recovery over time."
    ]
  },
  goal: {
    title: "What I Wanted to Build",
    summary: "Create a calm, highly organized digital healthcare management ecosystem where clinicians can manage schedules efficiently and patients can track their recovery with confidence.",
    points: [
      "Streamline clinical appointments and patient record organization.",
      "Provide accessible visual exercise guides with computer-vision pose assist.",
      "Display clear joint mobility recovery graphs for patient motivation.",
      "Ensure high security, data privacy, and intuitive WCAG AA accessibility."
    ]
  },
  userRoles: [
    {
      role: "Clinician / Physiotherapist",
      desc: "Manages appointment calendar, prescribes exercise routines, updates range-of-motion metrics, and reviews patient progress.",
      icon: "UserCheck",
      color: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30"
    },
    {
      role: "Patient",
      desc: "Views upcoming therapy appointments, accesses video exercise guidance with AI pose feedback, and logs recovery feedback.",
      icon: "HeartPulse",
      color: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/30"
    },
    {
      role: "Clinic Administrator",
      desc: "Oversees therapist schedules, manages patient registration, handles billing summaries, and monitors facility capacity.",
      icon: "ShieldCheck",
      color: "bg-[#6C63FF]/10 text-[#6C63FF] border-[#6C63FF]/30"
    }
  ],
  userFlow: [
    { step: "01", label: "Secure Authentication", desc: "Role-based sign-in for clinicians, patients, and clinic administrators.", screenName: "Portal Login" },
    { step: "02", label: "Clinical Dashboard", desc: "Overview of today's appointment schedule, active patient queue, and alerts.", screenName: "Main Dashboard" },
    { step: "03", label: "Patient Directory & Chart", desc: "Access comprehensive patient history, injury notes, and joint mobility metrics.", screenName: "Patient Record Chart" },
    { step: "04", label: "AI Posture Exercise Guide", desc: "Interactive exercise routine guide with camera pose assist for angle verification.", screenName: "AI Exercise Assistant" },
    { step: "05", label: "Recovery Progress Analytics", desc: "Visualize range of motion (ROM) improvements on interactive line graphs.", screenName: "Mobility Analytics" }
  ],
  dashboardTabs: [
    { id: "overview", label: "Clinical Overview", desc: "Today's appointments, quick stats, and upcoming rehabilitation sessions." },
    { id: "patients", label: "Patient Directory", desc: "Active patient charts, treatment plans, and joint range of motion (ROM) logs." },
    { id: "exercises", label: "Prescribed Exercises", desc: "Interactive therapy routines with step-by-step visual posture guides." },
    { id: "ai-assist", label: "AI Posture Tracking", desc: "Computer-vision assisted pose analysis simulator for exercise angle feedback." }
  ],
  samplePatients: [
    { id: "p1", name: "Ananya Ramesh", age: 34, injury: "Post-ACL Knee Rehab", progress: 78, status: "Improving", nextAppt: "Today, 2:30 PM", therapist: "Dr. Preetha" },
    { id: "p2", name: "Karthik Subramanian", age: 52, injury: "Cervical Spondylosis", progress: 62, status: "Active Care", nextAppt: "Tomorrow, 10:00 AM", therapist: "Dr. Preetha" },
    { id: "p3", name: "Meera Krishnan", age: 28, injury: "Shoulder Impingement", progress: 91, status: "Final Stage", nextAppt: "Thu, 11:15 AM", therapist: "Dr. Preetha" },
    { id: "p4", name: "Rajesh Kumar", age: 45, injury: "Lumbar Disc Recovery", progress: 45, status: "Ongoing", nextAppt: "Fri, 4:00 PM", therapist: "Dr. Preetha" }
  ],
  sampleExercises: [
    { id: "e1", name: "Seated Knee Extension", target: "Quadriceps & Knee Joint", targetAngle: "180°", sets: "3 Sets x 12 Reps", difficulty: "Beginner", icon: "Activity" },
    { id: "e2", name: "Shoulder Pendulum Swings", target: "Rotator Cuff Mobility", targetAngle: "45° Arc", sets: "2 Sets x 15 Reps", difficulty: "Gentle", icon: "RefreshCw" },
    { id: "e3", name: "Cervical Neck Retractions", target: "Cervical Spine Alignment", targetAngle: "Hold 5s", sets: "3 Sets x 10 Reps", difficulty: "Mild", icon: "CheckCircle2" },
    { id: "e4", name: "Cat-Cow Spine Flexion", target: "Lumbar Flexibility", targetAngle: "Full Range", sets: "2 Sets x 10 Reps", difficulty: "Beginner", icon: "Zap" }
  ],
  designSystem: {
    colorPalette: [
      { name: "Clinical Teal", hex: "#0D9488", role: "Primary Accent & Trust Color" },
      { name: "Healing Sky Blue", hex: "#0284C7", role: "Secondary Accent & Progress Highlights" },
      { name: "Calm Canvas", hex: "#F8FAFC", role: "Light Background Base" },
      { name: "Deep Slate", hex: "#0F172A", role: "Dark Canvas & Primary Typography" },
      { name: "Soft Mint", hex: "#10B981", role: "Success & Recovery Milestones" },
      { name: "Amber Warmth", hex: "#F59E0B", role: "Alerts & Pending Appointments" }
    ],
    typography: [
      { name: "Plus Jakarta Sans", size: "20px - 32px", weight: "Bold / Extrabold", usage: "Dashboard Titles & Patient Names" },
      { name: "Inter", size: "13px - 15px", weight: "Regular / Medium", usage: "Clinical Notes, Timestamps & ROM Degrees" }
    ]
  },
  aiFeature: {
    title: "AI Motion & Posture Assistance",
    subtitle: "Computer-Vision Guided Exercise Feedback",
    desc: "To help patients maintain correct form during prescribed home exercise routines, the system incorporates a lightweight computer-vision model (MediaPipe Pose) that estimates joint angles in real time.",
    input: "Webcam live stream or video frame upload of patient performing prescribed exercise.",
    processing: "MediaPipe landmark vector analysis computing knee/shoulder joint angle flexions.",
    output: "Live visual angle indicator overlay (e.g., 'Knee Flexion: 165° — Target: 180°') with gentle posture guidance tips.",
    note: "Note: This AI tool is designed strictly as a form-check assistant for patient convenience and does not provide automated clinical diagnosis or medical treatment decisions."
  },
  privacy: {
    title: "Designed With Privacy & Security in Mind",
    points: [
      { title: "Role-Based Access Control (RBAC)", desc: "Strict permission separation ensuring clinicians, staff, and patients only access relevant records." },
      { title: "Protected API Endpoints", desc: "JWT session tokens and encrypted HTTPS request payloads for all patient data mutations." },
      { title: "Anonymized Demo Datasets", desc: "All patient metrics shown in live portfolio previews are 100% synthetic demo records." },
      { title: "Sanitized Data Input", desc: "Comprehensive server-side validation preventing injection vulnerabilities and data leakage." }
    ]
  },
  architecture: [
    { layer: "Frontend Layer", tech: "React + TypeScript + Tailwind CSS", desc: "Renders real-time clinical dashboard, joint mobility charts, and camera feed." },
    { layer: "API Gateway", tech: "Express.js REST Service", desc: "Handles authentication, route protection, and clinic appointment scheduling logic." },
    { layer: "AI Pose Engine", tech: "Python / MediaPipe Landmark Model", desc: "Calculates joint angles from pose keypoints and returns angle feedback JSON." },
    { layer: "Database Persistence", tech: "MongoDB Collections", desc: "Stores patient profiles, appointment slots, exercise logs, and ROM progress data." }
  ],
  features: [
    { title: "Clinical Appointment Calendar", desc: "Interactive drag-and-drop appointment scheduling with real-time slot conflict detection.", icon: "Calendar" },
    { title: "Joint Mobility (ROM) Tracker", desc: "Interactive range-of-motion line graphs charting patient recovery degrees across treatment weeks.", icon: "Activity" },
    { title: "AI Posture Assistant", desc: "Computer-vision guided exercise form check assisting patients during home rehabilitation.", icon: "Cpu" },
    { title: "Digital Patient Records", desc: "Centralized chart storage for injury histories, treatment notes, and therapist observations.", icon: "FileText" },
    { title: "Prescribed Exercise Routines", desc: "Visual step-by-step exercise cards with rep counters, set instructions, and video guides.", icon: "Layers" },
    { title: "WCAG AA Accessible UI", desc: "High-contrast clinical palette with clear focus rings, large touch targets, and clean spacing.", icon: "ShieldCheck" }
  ],
  challenges: [
    {
      challenge: "Structuring complex clinical data (ROM degrees, appointments, notes) into a simple dashboard for non-technical users.",
      solution: "Designed a clean card-based layout with visual status badges, tabbed filtering, and subtle teal/slate color hierarchy."
    },
    {
      challenge: "Running real-time pose estimation in browser without causing UI frame drops.",
      solution: "Offloaded MediaPipe landmark calculations to Web Workers and optimized canvas rendering loops to maintain a steady 60 FPS."
    }
  ],
  screens: [
    { id: "s1", title: "Clinical Overview Dashboard", category: "Dashboard", desc: "Main clinic dashboard with today's appointments, active patient queue, and quick stat widgets." },
    { id: "s2", title: "Patient Record Chart & ROM Graph", category: "Records", desc: "Detailed patient history profile showing joint mobility degree progress charts over 6 weeks." },
    { id: "s3", title: "AI Exercise Pose Guide", category: "AI Assistant", desc: "Interactive posture analysis view with live joint angle overlays and target angle indicators." },
    { id: "s4", title: "Prescribed Exercise Catalog", category: "Therapy", desc: "Visual library of rehabilitation exercises categorized by body region (Knee, Shoulder, Spine)." },
    { id: "s5", title: "Appointment Scheduler", category: "Calendar", desc: "Interactive time-slot selector for patient bookings and therapist shift management." }
  ],
  storyDialogue: [
    { step: "01", pose: "hero", speech: "That was fun...", caption: "Varshini steps out of the Sweet Delight bakery workspace." },
    { step: "02", pose: "sitting", speech: "But not every project is about fun. Some projects are about solving practical, real-world problems.", caption: "Walking down the road toward a clean healthcare building." },
    { step: "03", pose: "pointing", speech: "Welcome to Preetha Physiotherapy — an AI-Powered Healthcare Management System designed for clarity and purpose.", caption: "Presenting Chapter 07: Preetha Physiotherapy." },
    { step: "04", pose: "pointing", speech: "I wanted this system to feel calm, organized, and trustworthy — helping clinicians manage schedules and patients track recovery.", caption: "Highlighting clinical UI and accessibility." },
    { step: "05", pose: "hero", speech: "Where AI is used, it acts as a motion analysis assistant for exercise posture form check during home rehabilitation.", caption: "Explaining the AI pose engine." },
    { step: "06", pose: "sitting", speech: "Technology is a tool. Design gives it direction. Purpose gives it meaning.", caption: "Wrapping up Chapter 07." }
  ],
  liveUrl: "https://example.com/preetha-physiotherapy",
  githubUrl: "https://github.com/varshinibabu/preetha-physiotherapy"
};


