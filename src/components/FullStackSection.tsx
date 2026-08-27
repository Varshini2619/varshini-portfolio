import React, { useState, useMemo } from 'react';
import { FULLSTACK_PROJECTS } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { Project } from '../types';
import { soundFx } from '../utils/soundEffects';
import {
  Layers,
  ExternalLink,
  Github,
  CheckCircle2,
  ShoppingBag,
  Calendar,
  BarChart3,
  Users,
  Plus,
  X,
  ArrowRight,
  Search,
  Filter,
  Sparkles,
  Server,
  Database,
  Globe,
  Code2,
  Terminal,
  Cpu,
  Monitor,
  Laptop,
  Smartphone,
  Workflow,
  ShieldCheck,
  Zap,
  Bot,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Check,
  RefreshCw,
  PackageCheck,
  AlertTriangle,
  FileCode2,
  Lock,
  Boxes
} from 'lucide-react';

export const FullStackSection: React.FC = () => {
  // Navigation & View Mode State
  const [viewMode, setViewMode] = useState<'standard' | 'guided'>('standard');
  const [activeStoryStep, setActiveStoryStep] = useState(0);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTechTag, setSelectedTechTag] = useState<string | null>(null);

  // Active Modals & Selected Projects
  const [activeCaseStudyProject, setActiveCaseStudyProject] = useState<Project | null>(null);
  const [activeSimulatorProject, setActiveSimulatorProject] = useState<Project | null>(null);
  const [selectedArchLayer, setSelectedArchLayer] = useState<'user' | 'frontend' | 'api' | 'backend' | 'database'>('frontend');

  // Interactive Simulator States

  // 1. Sweet Delight Bakery State
  const [bakeryCart, setBakeryCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: 'b1', name: 'Chocolate Velvet Cake', price: 28, qty: 1 },
    { id: 'b2', name: 'Artisan Croissant Box', price: 16, qty: 2 },
  ]);
  const [bakeryOrderStatus, setBakeryOrderStatus] = useState<'Pending' | 'Baking' | 'Out for Delivery' | 'Completed'>('Baking');

  // 2. Physiotherapy Portal State
  const [appointments, setAppointments] = useState([
    { id: 'a1', name: 'Sarah Jenkins', time: '10:00 AM', status: 'Confirmed', therapist: 'Dr. Varshini', angleProgress: 85 },
    { id: 'a2', name: 'Michael Chen', time: '02:30 PM', status: 'Pending', therapist: 'Dr. Varshini', angleProgress: 60 },
  ]);
  const [newPatientName, setNewPatientName] = useState('');

  // 3. Smart Inventory State
  const [stockItems, setStockItems] = useState([
    { id: 'i1', name: 'Organic Flour 25kg', qty: 14, minThreshold: 10, category: 'Ingredients', status: 'Optimal' },
    { id: 'i2', name: 'Vanilla Extract 1L', qty: 4, minThreshold: 5, category: 'Ingredients', status: 'Low Stock' },
    { id: 'i3', name: 'Pastry Boxes (100pk)', qty: 32, minThreshold: 15, category: 'Packaging', status: 'Optimal' },
  ]);
  const [scanMessage, setScanMessage] = useState<string | null>(null);

  // Category Options
  const categories = ['All', 'Full Stack', 'Web Development', 'Frontend', 'Backend'];

  // Guided Story Dialogue Steps
  const storySteps = [
    {
      step: '01',
      dialogue: 'HaloPath AR was an incredible Android adventure! But my engineering journey also spans complete full-stack web applications.',
      caption: 'Varshini steps out from the AR lab into a modern web development studio.',
    },
    {
      step: '02',
      dialogue: 'Here, I build responsive interfaces in React, connect them to Node.js & Express REST APIs, and manage structured databases in MongoDB.',
      caption: 'Pointing towards floating browser windows displaying live web applications.',
    },
    {
      step: '03',
      dialogue: 'Let’s explore how the frontend, backend logic, APIs, and databases work together seamlessly!',
      caption: 'Interactive architecture workspace ready for exploration.',
    },
  ];

  // Development Process Timeline
  const processSteps = [
    { num: '01', title: 'Understand', desc: 'Identify core business problem and user pain points.' },
    { num: '02', title: 'Plan', desc: 'Structure data schemas, REST API contracts, and component hierarchy.' },
    { num: '03', title: 'Design', desc: 'Craft Figma wireframe layouts and responsive design tokens.' },
    { num: '04', title: 'Develop', desc: 'Build modular React components and Node/Express controllers.' },
    { num: '05', title: 'Integrate', desc: 'Connect frontend API handlers to MongoDB database collections.' },
    { num: '06', title: 'Test', desc: 'Verify API responses, edge-case form validation, and responsiveness.' },
    { num: '07', title: 'Refine', desc: 'Optimize database indexes and UI transition physics.' },
    { num: '08', title: 'Deploy', desc: 'Launch on cloud platforms with continuous deployment pipelines.' },
  ];

  // Filtered Projects Computation
  const filteredProjects = useMemo(() => {
    return FULLSTACK_PROJECTS.filter((proj) => {
      // Category match
      const matchesCategory =
        selectedCategory === 'All' ||
        (selectedCategory === 'Full Stack' && proj.category === 'Full Stack') ||
        (selectedCategory === 'Web Development' && (proj.category === 'Full Stack' || proj.tags.includes('React'))) ||
        (selectedCategory === 'Frontend' && proj.tags.some((t) => ['React', 'Tailwind CSS', 'JavaScript'].includes(t))) ||
        (selectedCategory === 'Backend' && proj.tags.some((t) => ['Node.js', 'Express.js', 'MongoDB'].includes(t)));

      // Tech Tag match
      const matchesTech = !selectedTechTag || proj.tags.includes(selectedTechTag);

      // Search Query match
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        proj.title.toLowerCase().includes(q) ||
        proj.subtitle.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q) ||
        proj.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesTech && matchesSearch;
    });
  }, [selectedCategory, selectedTechTag, searchQuery]);

  // Handler functions
  const handleAddBakeryItem = (name: string, price: number) => {
    soundFx.playClick();
    setBakeryCart((prev) => [...prev, { id: Date.now().toString(), name, price, qty: 1 }]);
  };

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName.trim()) return;
    soundFx.playChime();
    setAppointments((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: newPatientName,
        time: '04:00 PM',
        status: 'Confirmed',
        therapist: 'Dr. Varshini',
        angleProgress: 75,
      },
    ]);
    setNewPatientName('');
  };

  const handleSimulateRestock = (id: string) => {
    soundFx.playChime();
    setStockItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 10, status: 'Optimal' } : item))
    );
  };

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="fullstack" className="py-20 bg-slate-50/70 dark:bg-slate-900/60 border-y border-slate-200/80 dark:border-slate-800 relative overflow-hidden">
      
      {/* Background Decorative Web Nodes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="fullstack"
          sectionTitle="Chapter 04: Full-Stack Applications"
          defaultPose="pointing"
        />

        {/* Section Identity Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#00C9A7] text-slate-950 font-mono font-extrabold text-xs tracking-wider shadow-sm">
                CHAPTER 04
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00C9A7] font-mono">
                FROM IDEA TO WORKING PRODUCT
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-slate-900 dark:text-white flex items-center gap-3">
              Full-Stack Projects <span className="text-[#00C9A7] font-normal text-2xl sm:text-3xl">💻</span>
            </h2>

            <p className="text-base sm:text-lg font-semibold text-slate-700 dark:text-slate-300 max-w-2xl">
              "Design it. Build it. Connect it. Make it work."
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
              Building complete digital experiences doesn't stop at the interface. These projects explore how the frontend, backend, REST APIs, and databases come together into seamless, responsive web applications.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm self-start lg:self-auto">
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('standard');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'standard'
                  ? 'bg-[#00C9A7] text-slate-950 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Standard Showcase
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('guided');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'guided'
                  ? 'bg-[#6C63FF] text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Guided Story Mode
            </button>
          </div>
        </div>

        {/* Guided Story Mode Dialogue Banner */}
        {viewMode === 'guided' && (
          <div className="mb-12 p-6 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-5 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#00C9A7] to-[#6C63FF] p-1 shrink-0 shadow-lg flex items-center justify-center text-slate-950">
              <Laptop className="w-8 h-8 text-white animate-pulse" />
            </div>

            <div className="space-y-1 flex-1">
              <span className="text-[10px] font-mono text-[#00C9A7] uppercase tracking-wider font-bold">
                Varshini's Project Storytelling — Step {storySteps[activeStoryStep].step}
              </span>
              <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 italic leading-relaxed">
                "{storySteps[activeStoryStep].dialogue}"
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                {storySteps[activeStoryStep].caption}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeStoryStep === 0}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.max(0, p - 1));
                }}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-white disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500">
                {activeStoryStep + 1}/{storySteps.length}
              </span>
              <button
                disabled={activeStoryStep === storySteps.length - 1}
                onClick={() => {
                  soundFx.playClick();
                  setActiveStoryStep((p) => Math.min(storySteps.length - 1, p + 1));
                }}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-white disabled:opacity-40"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            VISUAL ILLUSTRATED WEB WORKSPACE ENVIRONMENT BANNER
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs border border-cyan-500/30">
                FULL-STACK ARCHITECTURE WORKSPACE
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white">
                From Interface to Infrastructure
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Varshini's development process connects intuitive React user interfaces to scalable Node.js server logic, RESTful API endpoint controllers, and secure document databases.
              </p>

              {/* Architecture Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
                  <Monitor className="w-5 h-5 text-cyan-400 mx-auto" />
                  <p className="font-bold text-xs">01 Frontend</p>
                  <p className="text-[10px] text-slate-400 font-mono">React, Tailwind</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
                  <Workflow className="w-5 h-5 text-purple-400 mx-auto" />
                  <p className="font-bold text-xs">02 REST API</p>
                  <p className="text-[10px] text-slate-400 font-mono">JSON Endpoints</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
                  <Server className="w-5 h-5 text-emerald-400 mx-auto" />
                  <p className="font-bold text-xs">03 Backend</p>
                  <p className="text-[10px] text-slate-400 font-mono">Node / Express</p>
                </div>
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-center space-y-1">
                  <Database className="w-5 h-5 text-amber-400 mx-auto" />
                  <p className="font-bold text-xs">04 Database</p>
                  <p className="text-[10px] text-slate-400 font-mono">MongoDB Store</p>
                </div>
              </div>
            </div>

            {/* Illustrated Workspace Elements Display */}
            <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 text-[11px]">
                <span className="flex items-center gap-1.5 font-bold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  API Gateway Active
                </span>
                <span>port 3000 / express</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 space-y-1 text-[11px]">
                <p className="text-purple-400 font-bold">// Sample Express API Route Handler</p>
                <p className="text-cyan-300">app.post('/api/orders', async (req, res) =&gt; &#123;</p>
                <p className="pl-3 text-slate-400">const newOrder = await Order.create(req.body);</p>
                <p className="pl-3 text-emerald-400">res.status(201).json(&#123; success: true, order: newOrder &#125;);</p>
                <p className="text-cyan-300">&#125;);</p>
              </div>

              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                <span>⚡ Response Time: &lt;45ms</span>
                <span>🔐 JWT Auth Enabled</span>
              </div>
            </div>

          </div>
        </div>

        {/* ============================================================
            INTERACTIVE ARCHITECTURE LAYER INSPECTOR
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#00C9A7]/20 text-[#00C9A7] font-mono text-xs border border-[#00C9A7]/30 font-bold">
              INTERACTIVE ARCHITECTURE FLOW
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 dark:text-white">
              How the Full-Stack Pipeline Works
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Click any layer to inspect the specific technologies, code execution logic, and data flow.
            </p>
          </div>

          {/* Interactive Layer Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { id: 'user', label: '01 User Action', icon: Users, color: 'text-blue-500' },
              { id: 'frontend', label: '02 React SPA', icon: Monitor, color: 'text-cyan-500' },
              { id: 'api', label: '03 REST API', icon: Workflow, color: 'text-purple-500' },
              { id: 'backend', label: '04 Express Server', icon: Server, color: 'text-emerald-500' },
              { id: 'database', label: '05 MongoDB', icon: Database, color: 'text-amber-500' },
            ].map((layer) => {
              const Icon = layer.icon;
              const isActive = selectedArchLayer === layer.id;
              return (
                <button
                  key={layer.id}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedArchLayer(layer.id as any);
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    isActive
                      ? 'bg-slate-900 text-white border-[#00C9A7] shadow-lg scale-[1.02]'
                      : 'bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-1.5 ${layer.color}`} />
                  <p className="font-bold text-xs">{layer.label}</p>
                </button>
              );
            })}
          </div>

          {/* Layer Detail Inspector */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-[#00C9A7]">
              <span className="font-bold uppercase tracking-wider">
                {selectedArchLayer === 'user' && 'User Interaction Layer'}
                {selectedArchLayer === 'frontend' && 'Client-Side React SPA'}
                {selectedArchLayer === 'api' && 'RESTful API Integration'}
                {selectedArchLayer === 'backend' && 'Node.js & Express Business Logic'}
                {selectedArchLayer === 'database' && 'MongoDB NoSQL Document Store'}
              </span>
              <span className="text-[10px] text-slate-400">Execution Phase</span>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed font-sans">
              {selectedArchLayer === 'user' && 'The user submits a form, places a bakery order, or books a therapy appointment on the responsive frontend.'}
              {selectedArchLayer === 'frontend' && 'React state triggers an asynchronous fetch request with custom headers, passing sanitized JSON payload.'}
              {selectedArchLayer === 'api' && 'REST endpoint route /api/orders receives POST request, running express route middleware and JWT session validation.'}
              {selectedArchLayer === 'backend' && 'Express controller executes business validation logic, calculates subtotals, and queries Mongoose ODM models.'}
              {selectedArchLayer === 'database' && 'MongoDB persists the document in BSON format with automated timestamps and indexed fields, returning status 201.'}
            </p>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-emerald-400">
              {selectedArchLayer === 'user' && '→ User clicks "Submit Order" button on responsive mobile or desktop viewport.'}
              {selectedArchLayer === 'frontend' && '→ const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(orderData) });'}
              {selectedArchLayer === 'api' && '→ POST /api/orders HTTP/1.1 201 Created — Response Headers: application/json; charset=utf-8'}
              {selectedArchLayer === 'backend' && '→ const createdRecord = await OrderModel.create(validatedPayload);'}
              {selectedArchLayer === 'database' && '→ Collection: "orders" | Document ID: 64f1a2b8e9c... | Indexed Field: status: "Baking"'}
            </div>
          </div>
        </div>

        {/* ============================================================
            PROJECT CATEGORY FILTER, SEARCH & CLICKABLE TECH TAGS
        ============================================================ */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Filter Category Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all border ${
                    selectedCategory === cat
                      ? 'bg-[#00C9A7] text-slate-950 border-[#00C9A7] shadow-md'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by project or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#00C9A7]"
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

          {/* Active Tech Filter Tag Badge */}
          {selectedTechTag && (
            <div className="flex items-center gap-2 animate-fade-in">
              <span className="text-xs text-slate-500 font-mono">Filtered by Technology:</span>
              <span className="px-3 py-1 rounded-full bg-[#6C63FF] text-white text-xs font-bold font-mono flex items-center gap-1.5 shadow-sm">
                <span>{selectedTechTag}</span>
                <button onClick={() => setSelectedTechTag(null)} className="hover:opacity-80">
                  <X className="w-3 h-3" />
                </button>
              </span>
              <button
                onClick={() => setSelectedTechTag(null)}
                className="text-xs text-[#00C9A7] hover:underline font-semibold"
              >
                Clear Tag Filter
              </button>
            </div>
          )}
        </div>

        {/* ============================================================
            FEATURED PROJECT CARD SHOWCASE
        ============================================================ */}
        {FULLSTACK_PROJECTS.length > 0 && (
          <div className="mb-16">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white via-slate-50 to-teal-50/30 dark:from-slate-900 dark:via-slate-800/90 dark:to-teal-950/20 border-2 border-[#00C9A7]/40 shadow-2xl relative overflow-hidden">
              
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00C9A7] uppercase mb-4">
                <Sparkles className="w-4 h-4" /> FEATURED FULL-STACK SHOWCASE
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left: Interactive Browser Frame Mockup */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
                    
                    {/* Browser Address Bar */}
                    <div className="px-4 py-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      </div>
                      <span className="text-slate-300">https://sweetdelight-bakery.web.app</span>
                      <Globe className="w-3.5 h-3.5 text-[#00C9A7]" />
                    </div>

                    {/* Simulated Web App Hero Interface */}
                    <div className="p-5 bg-slate-900 text-white space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                        <span className="font-bold text-[#00C9A7]">🍰 Sweet Delight Bakery Portal</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                          REST API Connected
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-bold text-white">Chocolate Velvet Cake</p>
                          <p className="text-slate-400 text-[10px]">Freshly Baked • In Stock</p>
                        </div>
                        <span className="font-bold text-[#00C9A7]">$28.00</span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-bold text-white">Artisan Croissant Box</p>
                          <p className="text-slate-400 text-[10px]">French Butter • 6 Pack</p>
                        </div>
                        <span className="font-bold text-[#00C9A7]">$16.00</span>
                      </div>

                      <div className="pt-2 flex justify-between items-center text-[11px] font-mono text-slate-400">
                        <span>Database: MongoDB Atlas</span>
                        <span>State: React Context</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right: Detailed Information & Actions */}
                <div className="lg:col-span-6 space-y-4">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-[#00C9A7]/20 text-[#00C9A7] text-xs font-mono font-bold">
                      {FULLSTACK_PROJECTS[0].category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-slate-900 dark:text-white mt-2">
                      {FULLSTACK_PROJECTS[0].title}
                    </h3>
                    <p className="text-xs font-semibold text-[#00C9A7] font-mono mt-0.5">
                      {FULLSTACK_PROJECTS[0].subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {FULLSTACK_PROJECTS[0].description}
                  </p>

                  {/* Tech Badges (Clickable to filter) */}
                  <div className="flex flex-wrap gap-2">
                    {FULLSTACK_PROJECTS[0].tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => {
                          soundFx.playClick();
                          setSelectedTechTag(tag);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono hover:border-[#00C9A7] transition-colors"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                    {FULLSTACK_PROJECTS[0].highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#00C9A7] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        soundFx.playChime();
                        setActiveSimulatorProject(FULLSTACK_PROJECTS[0]);
                      }}
                      className="px-5 py-2.5 rounded-2xl bg-[#00C9A7] hover:bg-[#00b395] text-slate-950 font-poppins font-bold text-xs flex items-center gap-2 shadow-md transition-all"
                    >
                      <Zap className="w-4 h-4 fill-current" />
                      <span>Launch Live Interactive Simulator</span>
                    </button>

                    <button
                      onClick={() => {
                        soundFx.playChime();
                        setActiveCaseStudyProject(FULLSTACK_PROJECTS[0]);
                      }}
                      className="px-5 py-2.5 rounded-2xl bg-slate-900 text-white font-poppins font-bold text-xs flex items-center gap-2 shadow-md hover:bg-slate-800 transition-all"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>View Technical Case Study</span>
                    </button>
                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

        {/* ============================================================
            PROJECT CARDS GRID
        ============================================================ */}
        <div className="mb-16">
          <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white mb-6 flex items-center gap-2">
            <Boxes className="w-5 h-5 text-[#00C9A7]" /> Full-Stack Projects Portfolio
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-slate-800/90 rounded-3xl border border-slate-200 dark:border-slate-700/80 shadow-xl p-6 flex flex-col justify-between hover:border-[#00C9A7] transition-all duration-300 group"
              >
                <div className="space-y-4">
                  
                  {/* Category & GitHub Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#00C9A7]/10 text-[#00C9A7] text-xs font-mono font-bold">
                      {project.category}
                    </span>
                    <button
                      onClick={() => {
                        soundFx.playClick();
                        window.open(project.githubUrl, '_blank');
                      }}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-[#00C9A7]"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <h4 className="text-xl font-extrabold font-poppins text-slate-900 dark:text-white group-hover:text-[#00C9A7] transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#00C9A7] font-mono mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Clickable Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => {
                          soundFx.playClick();
                          setSelectedTechTag(tag);
                        }}
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] font-mono transition-colors ${
                          selectedTechTag === tag
                            ? 'bg-[#6C63FF] text-white'
                            : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:border-[#00C9A7]'
                        }`}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                    {project.highlights.slice(0, 2).map((h, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00C9A7] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{h}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Card Actions */}
                <div className="pt-6 space-y-2">
                  <button
                    onClick={() => {
                      soundFx.playChime();
                      setActiveSimulatorProject(project);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#00C9A7] hover:bg-[#00b395] text-slate-950 font-poppins font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span>Launch Interactive Simulator</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      soundFx.playChime();
                      setActiveCaseStudyProject(project);
                    }}
                    className="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center justify-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>View Case Study</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="p-8 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-sm font-bold text-slate-500">No projects found matching current filter.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTechTag(null);
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-[#00C9A7] text-slate-950 text-xs font-bold"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* ============================================================
            DEVELOPMENT PROCESS TIMELINE (01 to 08)
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#6C63FF]/20 text-[#6C63FF] dark:text-purple-300 font-mono text-xs border border-[#6C63FF]/30 font-bold">
              END-TO-END METHODOLOGY
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-poppins text-slate-900 dark:text-white">
              The 8-Step Full-Stack Development Cycle
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              How Varshini transforms initial ideas into scalable, production-ready applications.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"
              >
                <span className="font-mono font-extrabold text-xs text-[#00C9A7]">
                  Step {step.num}
                </span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{step.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================
            TRANSITION BANNER TO CHAPTER 05: UI/UX PROJECTS
        ============================================================ */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 font-mono text-xs border border-pink-500/30">
              NEXT CHAPTER PREVIEW
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-white">
              More Than Just Code — Designing Experiences
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              "Some projects begin with code. Others begin with an experience. Explore my mobile UI/UX case studies, Figma prototypes, and visual design assets next!"
            </p>
          </div>

          <button
            onClick={() => scrollToSection('uiux')}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#00C9A7] to-[#6C63FF] text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:brightness-110 transition-all shrink-0"
          >
            <span>Explore Chapter 05: UI/UX Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* ============================================================
          INTERACTIVE SIMULATOR MODALS
      ============================================================ */}
      {activeSimulatorProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveSimulatorProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[#00C9A7] font-mono text-xs font-bold uppercase mb-1">
              <Zap className="w-4 h-4" /> Live Interactive Application Simulator
            </div>
            <h3 className="text-2xl font-extrabold font-poppins mb-4">
              {activeSimulatorProject.title}
            </h3>

            {/* SIMULATOR 1: SWEET DELIGHT BAKERY */}
            {activeSimulatorProject.id === 'sweet-delight' && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm font-poppins flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-[#00C9A7]" /> Bakery Storefront & Live Order Queue
                    </h4>
                    <span className="text-xs font-mono font-bold text-[#00C9A7]">
                      Cart Items: {bakeryCart.length}
                    </span>
                  </div>

                  {/* Menu Items Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs">
                      <div>
                        <p className="font-bold">Strawberry Tart</p>
                        <p className="text-slate-500">$12.00</p>
                      </div>
                      <button
                        onClick={() => handleAddBakeryItem('Strawberry Tart', 12)}
                        className="px-3 py-1 rounded-lg bg-[#00C9A7] text-slate-950 font-bold text-xs"
                      >
                        + Add
                      </button>
                    </div>

                    <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs">
                      <div>
                        <p className="font-bold">Eclair Box</p>
                        <p className="text-slate-500">$22.00</p>
                      </div>
                      <button
                        onClick={() => handleAddBakeryItem('Eclair Box', 22)}
                        className="px-3 py-1 rounded-lg bg-[#00C9A7] text-slate-950 font-bold text-xs"
                      >
                        + Add
                      </button>
                    </div>
                  </div>

                  {/* Live Order Tracker */}
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                    <div className="flex justify-between items-center font-mono">
                      <span className="font-bold text-slate-500">Kitchen Order Progression Status:</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-500 font-bold">
                        {bakeryOrderStatus}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      {(['Pending', 'Baking', 'Out for Delivery', 'Completed'] as const).map((st) => (
                        <button
                          key={st}
                          onClick={() => {
                            soundFx.playClick();
                            setBakeryOrderStatus(st);
                          }}
                          className={`flex-1 py-1 rounded text-[10px] font-mono font-bold transition-all ${
                            bakeryOrderStatus === st
                              ? 'bg-[#00C9A7] text-slate-950'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Order Summary Queue */}
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1 font-mono">
                    <p className="font-bold text-slate-400">Database Cart Payload:</p>
                    {bakeryCart.map((item, i) => (
                      <div key={i} className="flex justify-between text-slate-700 dark:text-slate-300">
                        <span>{item.name}</span>
                        <span>${item.price}.00</span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between font-bold text-slate-900 dark:text-white">
                      <span>Total Amount</span>
                      <span>${bakeryCart.reduce((sum, item) => sum + item.price, 0)}.00</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATOR 2: PHYSIOTHERAPY PORTAL */}
            {activeSimulatorProject.id === 'physiotherapy-system' && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm font-poppins flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#6C63FF]" /> Appointment Scheduler & Patient Records
                    </h4>
                    <span className="text-xs font-mono font-bold text-[#6C63FF]">
                      Patients: {appointments.length}
                    </span>
                  </div>

                  <form onSubmit={handleAddAppointment} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter new patient name..."
                      value={newPatientName}
                      onChange={(e) => setNewPatientName(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-[#6C63FF] text-white font-bold text-xs"
                    >
                      Book Session
                    </button>
                  </form>

                  <div className="space-y-2 text-xs">
                    {appointments.map((apt) => (
                      <div key={apt.id} className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{apt.name}</p>
                            <p className="text-slate-500 text-[10px]">{apt.therapist} • {apt.time}</p>
                          </div>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            {apt.status}
                          </span>
                        </div>
                        
                        {/* Joint Mobility Progress Bar */}
                        <div className="pt-1">
                          <div className="flex justify-between text-[10px] text-slate-500">
                            <span>Joint Angle Mobility Recovery</span>
                            <span className="font-bold text-[#6C63FF]">{apt.angleProgress}° / 120°</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mt-0.5">
                            <div
                              className="h-full bg-[#6C63FF] rounded-full"
                              style={{ width: `${(apt.angleProgress / 120) * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SIMULATOR 3: SMART INVENTORY HUB */}
            {activeSimulatorProject.id === 'smart-inventory-hub' && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm font-poppins flex items-center gap-2">
                      <PackageCheck className="w-4 h-4 text-emerald-500" /> Supply Chain & Stock Metrics
                    </h4>
                    <span className="text-xs font-mono font-bold text-emerald-500">
                      Live Warehouse Feed
                    </span>
                  </div>

                  <div className="space-y-2">
                    {stockItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex justify-between items-center text-xs"
                      >
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{item.name}</p>
                          <p className="text-slate-500 text-[10px] font-mono">Category: {item.category}</p>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="font-bold">{item.qty} units</p>
                            <p className={`text-[10px] font-bold ${item.qty <= item.minThreshold ? 'text-rose-500' : 'text-emerald-500'}`}>
                              {item.status}
                            </p>
                          </div>

                          {item.qty <= item.minThreshold && (
                            <button
                              onClick={() => handleSimulateRestock(item.id)}
                              className="px-2.5 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-bold"
                            >
                              Restock +10
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setActiveSimulatorProject(null)}
                className="px-5 py-2.5 rounded-xl bg-[#00C9A7] text-slate-950 font-bold text-xs"
              >
                Close Simulator
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ============================================================
          TECHNICAL CASE STUDY MODAL
      ============================================================ */}
      {activeCaseStudyProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 text-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-slate-700 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveCaseStudyProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[#00C9A7] font-mono text-xs font-bold uppercase mb-1">
              <BookOpen className="w-4 h-4" /> Comprehensive Case Study
            </div>
            <h3 className="text-2xl font-extrabold font-poppins mb-4">
              {activeCaseStudyProject.title} — Technical Deep Dive
            </h3>

            <div className="space-y-6 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/60">
                <h4 className="font-bold text-purple-300 mb-1">The Problem</h4>
                <p className="text-slate-300">{activeCaseStudyProject.caseStudy?.problem}</p>
              </div>

              <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-800/60">
                <h4 className="font-bold text-[#00C9A7] mb-1">Engineered Solution</h4>
                <p className="text-slate-300">{activeCaseStudyProject.caseStudy?.solution}</p>
              </div>

              <div>
                <h4 className="font-bold font-poppins text-white mb-2">Architecture Pipeline</h4>
                <div className="space-y-2 font-mono text-xs">
                  {activeCaseStudyProject.caseStudy?.architecture.map((step, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#00C9A7] text-slate-950 flex items-center justify-center font-bold text-[10px]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold font-poppins text-white mb-2">Verified Results</h4>
                <div className="space-y-2">
                  {activeCaseStudyProject.caseStudy?.results.map((res, i) => (
                    <div key={i} className="flex items-start gap-2 text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 text-right">
              <button
                onClick={() => setActiveCaseStudyProject(null)}
                className="px-6 py-2.5 rounded-xl bg-[#00C9A7] text-slate-950 font-semibold text-xs"
              >
                Close Case Study
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
