import React, { useState } from 'react';
import { FLAGSHIP_PROJECT } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { soundFx } from '../utils/soundEffects';
import {
  Sparkles,
  Camera,
  Mic,
  Settings,
  Volume2,
  ShieldAlert,
  Cpu,
  Eye,
  ArrowRight,
  Play,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  X,
  ExternalLink,
  GitBranch,
  Smartphone,
  Layers,
  Compass,
  BrainCircuit,
  Scan,
  Vibrate,
  RotateCcw,
  Check,
  BookOpen,
  Sliders,
  Maximize2
} from 'lucide-react';

export const HaloPathARSection: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<'camera' | 'detection' | 'voice' | 'settings'>('detection');
  const [distanceVal, setDistanceVal] = useState(1.4);
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [isVibrating, setIsVibrating] = useState(false);
  const [viewMode, setViewMode] = useState<'standard' | 'guided'>('standard');
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);
  const [demoDetectionRunning, setDemoDetectionRunning] = useState(true);

  // Settings states
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [sensitivity, setSensitivity] = useState<'Low' | 'Medium' | 'High'>('High');
  const [detectionRange, setDetectionRange] = useState('3.0 Meters');

  const playVoicePrompt = () => {
    soundFx.playChime();
    setVoicePlaying(true);
    setIsVibrating(true);
    setTimeout(() => {
      setVoicePlaying(false);
      setIsVibrating(false);
    }, 2800);
  };

  const scrollToSection = (id: string) => {
    soundFx.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const screens = [
    { id: 'camera' as const, label: '01 Camera Feed', icon: Camera },
    { id: 'detection' as const, label: '02 AI Obstacle Detection', icon: BrainCircuit },
    { id: 'voice' as const, label: '03 Voice Guidance', icon: Mic },
    { id: 'settings' as const, label: '04 Preferences', icon: Settings },
  ];

  const journeySteps = [
    {
      step: "01",
      title: "Open HaloPath AR",
      description: "App launches on Android device and initializes high-speed CameraX video capture feed.",
      dialogue: "When the user opens HaloPath AR, CameraX immediately prepares the frame pipeline.",
    },
    {
      step: "02",
      title: "Camera Scans Surroundings",
      description: "Live camera stream captures surroundings at 30+ frames per second.",
      dialogue: "The camera continuously observes the path ahead without requiring user manual alignment.",
    },
    {
      step: "03",
      title: "Real-Time AI Detection",
      description: "TensorFlow Lite runs quantized YOLOv8n to identify obstacles, people, chairs, and hazards.",
      dialogue: "YOLOv8n identifies objects instantly right on the device — completely offline!",
    },
    {
      step: "04",
      title: "Spatial Distance & Angle",
      description: "ARCore raycasting calculates exact obstacle distance and 3D spatial position.",
      dialogue: "ARCore measures whether an obstacle is 1 meter or 3 meters away.",
    },
    {
      step: "05",
      title: "Multimodal Voice & Haptic Cue",
      description: "System generates directional voice prompts and subtle tactile vibrations.",
      dialogue: "The app tells the user: 'Person ahead at 1.4 meters — Move slightly left.'",
    },
    {
      step: "06",
      title: "Safe Guided Navigation",
      description: "User navigates around obstacles with hands-free confidence and continuous spatial feedback.",
      dialogue: "The goal is to empower independent mobility with intuitive technology.",
    },
  ];

  const features = [
    {
      icon: Camera,
      title: "CameraX Pipeline",
      description: "High-throughput Android camera stream with automated exposure and focus balancing.",
      color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      icon: BrainCircuit,
      title: "YOLOv8n + TFLite",
      description: "Quantized neural network model executing 30+ FPS object detection on mobile edge hardware.",
      color: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    },
    {
      icon: Volume2,
      title: "Directional Voice Guidance",
      description: "Text-to-Speech spatial cues providing immediate directional instructions.",
      color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
    },
    {
      icon: Vibrate,
      title: "Tactile Haptic Feedback",
      description: "Cadenced vibration pulses that signal obstacle proximity silently.",
      color: "text-[#00C9A7] bg-[#00C9A7]/10 border-[#00C9A7]/20",
    },
    {
      icon: Eye,
      title: "ARCore Spatial Depth",
      description: "Augmented Reality plane detection and raycasting for millimeter-accurate distance tracking.",
      color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    },
    {
      icon: ShieldAlert,
      title: "Privacy & Offline Mode",
      description: "100% on-device AI inference ensures zero camera data or personal imagery leaves the phone.",
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  const techStack = [
    { name: "Kotlin", role: "Native Android Language", desc: "Coroutines, Jetpack Architecture" },
    { name: "Android SDK", role: "Mobile Platform", desc: "CameraX, Vibrator API, TTS" },
    { name: "TensorFlow Lite", role: "On-Device Inference", desc: "Quantized INT8 Model Execution" },
    { name: "YOLOv8n", role: "Computer Vision", desc: "Real-time Object Classification" },
    { name: "ARCore", role: "Spatial Tracking", desc: "Depth Mapping & Raycasting" },
    { name: "OpenCV", role: "Frame Preprocessing", desc: "Contrast Normalization & Resizing" },
  ];

  const challenges = [
    {
      issue: "Mobile Inference Latency",
      problem: "Initial computer vision models ran too slowly on mobile processors, causing audio lag.",
      solution: "Quantized YOLOv8n model to INT8 precision and utilized TFLite GPU Delegate, achieving <80ms processing pipeline.",
    },
    {
      issue: "Low-Light False Positives",
      problem: "Camera feeds in dim hallways produced noisy bounding boxes.",
      solution: "Integrated OpenCV frame pre-processing with adaptive histogram equalization before inference.",
    },
    {
      issue: "Non-Intrusive Accessibility Cues",
      problem: "Constant audio alerts caused user fatigue during long walking sessions.",
      solution: "Designed a multi-stage alert system: subtle haptic pulses for distant items, voice prompts only for imminent hazards.",
    },
  ];

  return (
    <section id="halopath" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Background AR Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#6C63FF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#00C9A7]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Mascot Header Presenter */}
        <SectionMascotPresenter
          sectionId="halopath"
          sectionTitle="Chapter 03: Flagship Innovation — HaloPath AR"
          defaultPose="pointing"
        />

        {/* Section Identity Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-slate-800">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] text-white font-mono font-bold text-xs tracking-wider shadow-sm">
                CHAPTER 03
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#00C9A7] font-mono">
                FLAGSHIP INNOVATION
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-white flex items-center gap-3">
              HaloPath AR <Sparkles className="w-7 h-7 text-[#00C9A7] animate-pulse" />
            </h2>

            <p className="text-base sm:text-lg font-semibold text-slate-300 max-w-2xl">
              Technology with a purpose.
            </p>

            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              An Android-based real-time obstacle detection and navigation assistant designed to help visually impaired users better understand their surroundings through on-device computer vision, spatial AR, and voice guidance.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-800/80 border border-slate-700 shadow-sm self-start lg:self-auto">
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('standard');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'standard'
                  ? 'bg-[#6C63FF] text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Standard Case Study
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setViewMode('guided');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'guided'
                  ? 'bg-[#00C9A7] text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Guided Story Mode
            </button>
          </div>
        </div>

        {/* Guided Story Dialogue Banner */}
        {viewMode === 'guided' && (
          <div className="mb-12 p-6 rounded-3xl bg-slate-800/90 border border-slate-700 shadow-2xl relative overflow-hidden flex flex-col sm:flex-row items-center gap-5 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6C63FF] to-[#00C9A7] p-1 shrink-0 shadow-lg flex items-center justify-center">
              <Smartphone className="w-8 h-8 text-white animate-pulse" />
            </div>

            <div className="space-y-1.5 flex-1">
              <span className="text-[10px] font-mono text-[#00C9A7] uppercase tracking-wider">
                Varshini's Project Storytelling
              </span>
              <p className="text-sm sm:text-base font-medium text-slate-200 italic leading-relaxed">
                "{journeySteps[activeJourneyStep].dialogue}"
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeJourneyStep === 0}
                onClick={() => {
                  soundFx.playClick();
                  setActiveJourneyStep((p) => Math.max(0, p - 1));
                }}
                className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-xs text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-400">
                {activeJourneyStep + 1}/{journeySteps.length}
              </span>
              <button
                disabled={activeJourneyStep === journeySteps.length - 1}
                onClick={() => {
                  soundFx.playClick();
                  setActiveJourneyStep((p) => Math.min(journeySteps.length - 1, p + 1));
                }}
                className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-xs text-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            MAIN INTERACTIVE CENTERPIECE: FLAGSHIP PHONE & PIPELINE
        ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          
          {/* Left Column: Phone Screen Controller & Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs border border-purple-500/30">
                INTERACTIVE APPLICATION SIMULATOR
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold font-poppins text-white">
                Explore the Mobile Experience
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Interact with the simulated Android interface to test real-time object detection, obstacle distance thresholds, and spatial voice cues.
              </p>
            </div>

            {/* Screen Selector Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {screens.map((screen) => {
                const Icon = screen.icon;
                const isActive = activeScreen === screen.id;
                return (
                  <button
                    key={screen.id}
                    onClick={() => {
                      soundFx.playClick();
                      setActiveScreen(screen.id);
                    }}
                    className={`p-3 rounded-2xl text-xs font-bold text-left transition-all border flex items-center gap-2.5 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#6C63FF] to-[#5b52e0] text-white border-purple-400/50 shadow-lg shadow-[#6C63FF]/30'
                        : 'bg-slate-800/80 text-slate-300 border-slate-700/80 hover:border-slate-600'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#00C9A7]'}`} />
                    <span>{screen.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Contextual Info Card Based on Selected Screen */}
            <div className="p-5 rounded-2xl bg-slate-800/90 border border-slate-700/80 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#00C9A7]">
                <span className="font-bold uppercase tracking-wider">
                  {activeScreen === 'camera' && 'CameraX Feed Active'}
                  {activeScreen === 'detection' && 'YOLOv8 On-Device Inference'}
                  {activeScreen === 'voice' && 'Android Speech Synthesizer'}
                  {activeScreen === 'settings' && 'User Accessibility Controls'}
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                  30+ FPS
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {activeScreen === 'camera' && 'CameraX manages high-speed video frames with zero buffer blocking, feeding raw bitmap images into OpenCV pre-processing.'}
                {activeScreen === 'detection' && 'TensorFlow Lite evaluates bounding boxes in under 80ms. Drag the distance slider on the phone to test real-time proximity alerts.'}
                {activeScreen === 'voice' && 'Spatial voice synthesis provides directional prompts like "Person ahead at 1.4m — Move left", reducing visual cognitive load.'}
                {activeScreen === 'settings' && 'Users can customize vibration strength, alert sensitivity, and voice speed according to personal preferences.'}
              </p>

              <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between">
                <button
                  onClick={playVoicePrompt}
                  className="px-4 py-2 rounded-xl bg-[#00C9A7] hover:bg-[#00b394] text-slate-950 font-bold text-xs flex items-center gap-2 shadow-sm transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{voicePlaying ? 'Playing Audio...' : 'Test Voice Cue'}</span>
                </button>

                <button
                  onClick={() => {
                    soundFx.playChime();
                    setCaseStudyOpen(true);
                  }}
                  className="text-xs text-[#6C63FF] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>Full Tech Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Realistic Android Smartphone Mockup */}
          <div className="lg:col-span-7 flex justify-center">
            <div className={`relative w-full max-w-sm aspect-[9/18] rounded-[42px] bg-slate-950 border-[6px] border-slate-800 shadow-2xl p-4 overflow-hidden transition-all duration-300 ${isVibrating ? 'animate-bounce' : ''}`}>
              
              {/* Android Bezel & Punch Hole Camera */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-slate-900 rounded-full flex items-center justify-center z-30">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-700" />
              </div>

              {/* Top Android Status Bar */}
              <div className="pt-5 pb-2 px-2 flex justify-between items-center text-[10px] font-mono text-slate-400 z-20 relative">
                <span>HaloPath AR v1.2</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  32 FPS
                </span>
              </div>

              {/* Phone Inner Screen Display */}
              <div className="relative h-[calc(100%-60px)] rounded-[28px] bg-slate-900 border border-slate-800 overflow-hidden flex flex-col justify-between p-3">
                
                {/* SCREEN 01: CAMERA VIEW */}
                {activeScreen === 'camera' && (
                  <div className="relative h-full flex flex-col justify-between p-2">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950/80 pointer-events-none z-10" />
                    
                    {/* Camera Frame Simulation */}
                    <div className="relative flex-1 rounded-2xl bg-slate-800/80 border border-slate-700 flex flex-col items-center justify-center p-4">
                      <Camera className="w-10 h-10 text-cyan-400 mb-2 animate-pulse" />
                      <p className="text-xs font-mono font-bold text-white">CameraX Video Feed Active</p>
                      <p className="text-[10px] text-slate-400 text-center mt-1">
                        Capturing live outdoor path at 1080p / 30 FPS
                      </p>

                      {/* Animated Scanning Grid Reticle */}
                      <div className="w-24 h-24 mt-4 border-2 border-dashed border-cyan-400/60 rounded-2xl flex items-center justify-center relative">
                        <div className="w-full h-0.5 bg-cyan-400/80 animate-pulse" />
                      </div>
                    </div>

                    <div className="relative z-20 pt-2 text-center text-[10px] font-mono text-slate-400">
                      Camera pipeline ready → Feeding frame analysis
                    </div>
                  </div>
                )}

                {/* SCREEN 02: OBSTACLE DETECTION (MAIN SCREEN) */}
                {activeScreen === 'detection' && (
                  <div className="relative h-full flex flex-col justify-between p-2 space-y-2">
                    {/* Simulated Outdoor Path Background */}
                    <div className="relative flex-1 rounded-2xl bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 border border-slate-800 overflow-hidden p-3 flex flex-col justify-between">
                      
                      {/* Bounding Box 1: Person */}
                      <div className={`p-2 rounded-xl border-2 transition-all ${
                        distanceVal < 1.0 ? 'border-red-500 bg-red-500/20' : distanceVal < 2.0 ? 'border-amber-400 bg-amber-400/20' : 'border-emerald-400 bg-emerald-400/20'
                      }`}>
                        <div className="flex justify-between items-center font-mono text-[10px]">
                          <span className="font-bold text-white">Person Detected</span>
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            distanceVal < 1.0 ? 'bg-red-500 text-white' : 'bg-emerald-400 text-slate-950'
                          }`}>
                            {distanceVal.toFixed(1)}m Distance
                          </span>
                        </div>
                        <p className="text-[9px] text-slate-300 mt-1">
                          YOLOv8 Confidence: 94%
                        </p>
                      </div>

                      {/* Bounding Box 2: Static Chair/Barrier */}
                      <div className="p-2 rounded-xl border border-cyan-400/80 bg-cyan-500/10 font-mono text-[10px]">
                        <div className="flex justify-between items-center text-cyan-300 font-bold">
                          <span>Low Barrier</span>
                          <span>2.4m</span>
                        </div>
                        <p className="text-[9px] text-slate-400">ARCore Spatial Raycast</p>
                      </div>

                      {/* Distance Warning Banner */}
                      <div className={`p-2 rounded-xl text-center text-[10px] font-mono font-bold ${
                        distanceVal < 1.0 ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-800 text-slate-200'
                      }`}>
                        {distanceVal < 1.0 ? '🚨 WARNING: IMMINENT OBSTACLE! MOVE LEFT' : 'Path Status: Clear Ahead'}
                      </div>
                    </div>

                    {/* Interactive Obstacle Distance Slider */}
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-slate-300">
                        <span>Simulate Obstacle Distance</span>
                        <span className="text-[#00C9A7] font-bold">{distanceVal.toFixed(1)}m</span>
                      </div>
                      <input
                        type="range"
                        min="0.4"
                        max="4.0"
                        step="0.1"
                        value={distanceVal}
                        onChange={(e) => setDistanceVal(parseFloat(e.target.value))}
                        className="w-full accent-[#00C9A7] h-1.5 bg-slate-800 rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {/* SCREEN 03: VOICE GUIDANCE */}
                {activeScreen === 'voice' && (
                  <div className="relative h-full flex flex-col items-center justify-center p-4 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#00C9A7]/20 border border-[#00C9A7] flex items-center justify-center text-[#00C9A7] shadow-lg shadow-[#00C9A7]/20">
                      <Mic className={`w-7 h-7 ${voicePlaying ? 'animate-bounce' : ''}`} />
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] font-mono text-[#00C9A7]">TEXT-TO-SPEECH VOICE CUE</p>
                      <p className="text-xs font-bold font-poppins text-white max-w-xs">
                        "{voicePlaying ? 'Person detected 1.4m ahead. Move slightly left.' : 'Listening for spatial obstacle triggers...'}"
                      </p>
                    </div>

                    {/* Audio Waveform Bars */}
                    <div className="flex items-center gap-1 h-8">
                      {[12, 22, 34, 18, 28, 38, 16, 24, 14].map((h, i) => (
                        <div
                          key={i}
                          className="w-1.5 rounded-full bg-gradient-to-t from-[#6C63FF] to-[#00C9A7] transition-all"
                          style={{ height: voicePlaying ? `${Math.sin(i + Date.now()) * 14 + 18}px` : `${h}px` }}
                        />
                      ))}
                    </div>

                    <button
                      onClick={playVoicePrompt}
                      className="px-4 py-2 rounded-xl bg-[#00C9A7] text-slate-950 font-bold text-xs"
                    >
                      {voicePlaying ? 'Speaking...' : 'Trigger Voice Prompt'}
                    </button>
                  </div>
                )}

                {/* SCREEN 04: SETTINGS */}
                {activeScreen === 'settings' && (
                  <div className="relative h-full flex flex-col justify-between p-2 space-y-2 font-mono text-[11px]">
                    <p className="font-bold text-slate-300 pb-1 border-b border-slate-800 text-[10px]">ACCESSIBILITY PREFERENCES</p>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800">
                        <span>Voice Output</span>
                        <button
                          onClick={() => setVoiceEnabled(!voiceEnabled)}
                          className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${voiceEnabled ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
                        >
                          {voiceEnabled ? 'ON' : 'OFF'}
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800">
                        <span>Haptic Vibrations</span>
                        <button
                          onClick={() => setVibrationEnabled(!vibrationEnabled)}
                          className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${vibrationEnabled ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}
                        >
                          {vibrationEnabled ? 'ON' : 'OFF'}
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800">
                        <span>Sensitivity</span>
                        <span className="text-[#6C63FF] font-bold">{sensitivity}</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-xl bg-slate-950 border border-slate-800">
                        <span>Detection Range</span>
                        <span className="text-[#00C9A7] font-bold">{detectionRange}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        soundFx.playChime();
                        setActiveScreen('detection');
                      }}
                      className="w-full py-2 rounded-xl bg-[#6C63FF] text-white font-bold text-xs"
                    >
                      Save Preferences
                    </button>
                  </div>
                )}

              </div>

            </div>
          </div>

        </div>

        {/* ============================================================
            TECHNICAL ARCHITECTURE PIPELINE
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-slate-800/80 border border-slate-700 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs border border-cyan-500/30">
              COMPUTER VISION PIPELINE
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-poppins text-white">
              Technical Architecture & AI Workflow
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              How camera frames pass through pre-processing, quantized neural networks, and spatial depth calculation to trigger voice alerts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-mono font-bold text-xs">
                01
              </div>
              <h4 className="font-bold text-sm text-white flex items-center gap-2">
                <Camera className="w-4 h-4 text-cyan-400" /> CameraX Capture
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Captures high-speed camera frames on Android at 1080p without dropping frame rates.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-mono font-bold text-xs">
                02
              </div>
              <h4 className="font-bold text-sm text-white flex items-center gap-2">
                <Scan className="w-4 h-4 text-purple-400" /> Frame Pre-Processing
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Resizes bitmap frames to 640x640 and normalizes pixel values using OpenCV algorithms.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-mono font-bold text-xs">
                03
              </div>
              <h4 className="font-bold text-sm text-white flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-rose-400" /> TFLite + YOLOv8n
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                On-device quantized neural network executes object bounding box detection in &lt;80ms.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-[#00C9A7]/20 text-[#00C9A7] flex items-center justify-center font-mono font-bold text-xs">
                04
              </div>
              <h4 className="font-bold text-sm text-white flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#00C9A7]" /> Spatial Feedback
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                ARCore estimates raycast depth while Android Text-to-Speech triggers spatial voice prompts.
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================
            USER JOURNEY (6-STEP INTERACTIVE FLOW)
        ============================================================ */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-slate-800/80 border border-slate-700 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs border border-amber-500/30">
              ACCESSIBLE NAVIGATION FLOW
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-poppins text-white">
              End-to-End User Experience Journey
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Click any step to inspect how a visually impaired user experiences HaloPath AR during daily navigation.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {journeySteps.map((step, idx) => {
              const isActive = activeJourneyStep === idx;
              return (
                <button
                  key={step.step}
                  onClick={() => {
                    soundFx.playClick();
                    setActiveJourneyStep(idx);
                  }}
                  className={`p-3.5 rounded-2xl text-left border transition-all flex flex-col justify-between ${
                    isActive
                      ? 'bg-gradient-to-b from-[#6C63FF] to-[#5b52e0] text-white border-purple-400 shadow-lg'
                      : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <span className="font-mono font-extrabold text-xs text-[#00C9A7]">
                    Step {step.step}
                  </span>
                  <p className="font-bold text-xs mt-2 line-clamp-2">{step.title}</p>
                </button>
              );
            })}
          </div>

          {/* Active Step Highlight Card */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-left">
              <span className="text-[10px] font-mono text-[#00C9A7] uppercase font-bold">
                Step {journeySteps[activeJourneyStep].step}: {journeySteps[activeJourneyStep].title}
              </span>
              <p className="text-sm font-semibold text-white">
                {journeySteps[activeJourneyStep].description}
              </p>
            </div>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveJourneyStep((p) => (p + 1) % journeySteps.length);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white shrink-0 border border-slate-700"
            >
              Next Step →
            </button>
          </div>
        </div>

        {/* ============================================================
            FEATURE SHOWCASE GRID
        ============================================================ */}
        <div className="mb-16 space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs border border-emerald-500/30">
              CORE CAPABILITIES
            </span>
            <h3 className="text-2xl font-bold font-poppins text-white">
              Engineered Accessibility Features
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-[#6C63FF] transition-all space-y-3"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${feat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base text-white">{feat.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{feat.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================
            TECHNOLOGY STACK BADGES & CHALLENGES
        ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Tech Stack List */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-800/80 border border-slate-700 space-y-4">
            <h3 className="font-bold font-poppins text-lg text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#00C9A7]" /> Verified Technology Stack
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {techStack.map((tech) => (
                <div key={tech.name} className="p-3 rounded-xl bg-slate-900 border border-slate-700/80 space-y-1">
                  <p className="font-bold text-xs text-white">{tech.name}</p>
                  <p className="text-[10px] font-mono text-[#00C9A7]">{tech.role}</p>
                  <p className="text-[10px] text-slate-400">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-800/80 border border-slate-700 space-y-4">
            <h3 className="font-bold font-poppins text-lg text-white flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-rose-400" /> Engineering Challenges & Solutions
            </h3>

            <div className="space-y-3">
              {challenges.map((c) => (
                <div key={c.issue} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-700 space-y-1.5 text-xs">
                  <p className="font-bold text-rose-400">{c.issue}</p>
                  <p className="text-slate-300"><span className="text-slate-400 font-bold">Issue:</span> {c.problem}</p>
                  <p className="text-emerald-300"><span className="text-slate-400 font-bold">Solution:</span> {c.solution}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ============================================================
            TRANSITION BANNER TO CHAPTER 04: FULL STACK PROJECTS
        ============================================================ */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs border border-emerald-500/30">
              NEXT CHAPTER PREVIEW
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-poppins text-white">
              Explore Varshini's Full-Stack Web Projects
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              "That was one of my most meaningful projects. Next, explore my web applications built with React, Node.js, Express, and MongoDB!"
            </p>
          </div>

          <button
            onClick={() => scrollToSection('fullstack')}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#6C63FF] to-[#00C9A7] text-white font-bold text-xs flex items-center gap-2 shadow-lg hover:brightness-110 transition-all shrink-0"
          >
            <span>Proceed to Chapter 04: Full Stack Projects</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Case Study Full Modal */}
      {caseStudyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 text-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 border border-slate-700 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setCaseStudyOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[#00C9A7] font-mono text-xs font-bold uppercase mb-2">
              <Sparkles className="w-4 h-4" /> Comprehensive Case Study
            </div>
            <h3 className="text-2xl font-extrabold font-poppins mb-4">
              HaloPath AR Technical Deep Dive
            </h3>

            <div className="space-y-6 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/60">
                <h4 className="font-bold text-purple-300 mb-1">Problem Statement</h4>
                <p className="text-slate-300">{FLAGSHIP_PROJECT.caseStudy?.problem}</p>
              </div>

              <div className="p-4 rounded-2xl bg-teal-950/40 border border-teal-800/60">
                <h4 className="font-bold text-[#00C9A7] mb-1">Engineered Solution</h4>
                <p className="text-slate-300">{FLAGSHIP_PROJECT.caseStudy?.solution}</p>
              </div>

              <div>
                <h4 className="font-bold font-poppins text-white mb-2">Technical Pipeline Architecture</h4>
                <div className="space-y-2 font-mono text-xs">
                  {FLAGSHIP_PROJECT.caseStudy?.architecture.map((step, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-[#6C63FF] text-white flex items-center justify-center font-bold text-[10px]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold font-poppins text-white mb-2">Performance Benchmark Results</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-2xl bg-slate-800">
                    <p className="text-xl font-bold text-[#6C63FF]">94.2%</p>
                    <p className="text-[10px] text-slate-400">Detection Precision</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-800">
                    <p className="text-xl font-bold text-[#00C9A7]">&lt;80ms</p>
                    <p className="text-[10px] text-slate-400">Pipeline Latency</p>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-800">
                    <p className="text-xl font-bold text-amber-400">15</p>
                    <p className="text-[10px] text-slate-400">Obstacle Classes</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-right">
              <button
                onClick={() => setCaseStudyOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-[#6C63FF] text-white font-semibold text-xs"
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
