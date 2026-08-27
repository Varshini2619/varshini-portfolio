import React, { useState } from 'react';
import { STORY_CHAPTERS, PRESET_QA_QUESTIONS, AVATAR_IMAGES } from '../data/portfolioData';
import { ViewMode, ChatMessage } from '../types';
import { soundFx } from '../utils/soundEffects';
import { MessageSquare, Sparkles, ChevronRight, X, Send, Bot, User, Volume2 } from 'lucide-react';

interface GuidedStoryWidgetProps {
  viewMode: ViewMode;
  activeChapterId: string;
  onAdvanceChapter: () => void;
}

export const GuidedStoryWidget: React.FC<GuidedStoryWidgetProps> = ({
  viewMode,
  activeChapterId,
  onAdvanceChapter,
}) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'varshini',
      text: "Hi! I'm Varshini Babu. Feel free to ask me anything about my projects, technical stack, or career goals!",
      timestamp: 'Just now',
    },
  ]);
  const [inputVal, setInputVal] = useState('');

  if (viewMode !== 'guided') return null;

  const currentChapter = STORY_CHAPTERS.find((c) => c.id === activeChapterId) || STORY_CHAPTERS[0];

  const handleAskQuestion = (q: string, a: string) => {
    soundFx.playSpeechPop();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: q,
      timestamp: 'Now',
    };
    const varshiniMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: 'varshini',
      text: a,
      timestamp: 'Now',
    };
    setMessages((prev) => [...prev, userMsg, varshiniMsg]);
  };

  const handleCustomSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    soundFx.playClick();
    const text = inputVal;
    setInputVal('');

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: 'Now',
    };

    let reply = "Thank you for asking! I love connecting with fellow developers and recruiters. Feel free to download my resume or drop me a direct message in the contact section below!";
    if (text.toLowerCase().includes('halopath') || text.toLowerCase().includes('ar') || text.toLowerCase().includes('ai')) {
      reply = "HaloPath AR is my flagship project! It uses TensorFlow Lite on-device YOLOv8 object detection with ARCore spatial raycasting to provide real-time audio cues for visually impaired navigation.";
    } else if (text.toLowerCase().includes('tech') || text.toLowerCase().includes('react') || text.toLowerCase().includes('kotlin')) {
      reply = "I work primarily with React, TypeScript, and Tailwind CSS for full-stack web, Kotlin and ARCore for Android, and Figma for UI/UX prototyping.";
    }

    const varshiniMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: 'varshini',
      text: reply,
      timestamp: 'Now',
    };

    setMessages((prev) => [...prev, userMsg, varshiniMsg]);
  };

  return (
    <>
      {/* Floating Storyline Bar at Bottom Right */}
      <div className="fixed bottom-6 right-6 z-40 max-w-sm w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl p-4 rounded-3xl border-2 border-[#6C63FF] shadow-2xl animate-fade-in space-y-3">
        
        {/* Top Chapter Indicator Bar */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00C9A7] animate-ping" />
            <span className="text-[10px] font-mono font-bold text-[#6C63FF] uppercase tracking-wider">
              GUIDED STORY • CHAPTER {currentChapter.number}
            </span>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              setChatOpen(!chatOpen);
            }}
            className="flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:text-[#6C63FF]"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#6C63FF]" />
            <span>Ask Varshini</span>
          </button>
        </div>

        {/* Character Avatar & Speech Bubble */}
        <div className="flex items-start gap-3">
          <div className="relative shrink-0">
            <img
              src={AVATAR_IMAGES.mascotPointing}
              alt="Varshini Story Mascot Guide"
              className="w-12 h-12 rounded-2xl object-cover border-2 border-[#6C63FF] shadow-sm"
            />
            <span className="absolute -bottom-1 -right-1 p-0.5 rounded-full bg-[#00C9A7] text-white text-[8px] font-bold">
              ✓
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold font-poppins text-slate-900 dark:text-white">
                {currentChapter.title}
              </p>
              
              {/* TTS Voice Narration Button */}
              <button
                onClick={() => {
                  if (!('speechSynthesis' in window)) return;
                  window.speechSynthesis.cancel();
                  const ut = new SpeechSynthesisUtterance(currentChapter.speechBubble);
                  ut.rate = 1.0;
                  ut.pitch = 1.1;
                  window.speechSynthesis.speak(ut);
                  soundFx.playChime();
                }}
                title="Speak Narration"
                className="p-1 rounded-md text-[#6C63FF] hover:bg-[#6C63FF]/10"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug italic">
              "{currentChapter.speechBubble}"
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-[10px] font-inter text-slate-400">
            {currentChapter.hintText}
          </span>

          <button
            onClick={() => {
              soundFx.playChime();
              onAdvanceChapter();
            }}
            className="px-3 py-1.5 rounded-xl bg-[#6C63FF] hover:bg-[#5b52e0] text-white font-bold text-xs flex items-center gap-1 shadow-sm shrink-0"
          >
            <span>Next Chapter</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* "Ask Varshini" Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-3xl max-w-md w-full p-5 border border-slate-200 dark:border-slate-800 shadow-2xl relative flex flex-col h-[520px]">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <img
                  src={AVATAR_IMAGES.sitting}
                  alt="Varshini Avatar"
                  className="w-9 h-9 rounded-xl object-cover border border-purple-300"
                />
                <div>
                  <h4 className="font-poppins font-bold text-sm">Ask Varshini ✨</h4>
                  <p className="text-[10px] text-slate-500 font-inter">Interactive Portfolio Assistant</p>
                </div>
              </div>

              <button
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Message List */}
            <div className="flex-1 overflow-y-auto py-3 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-2 text-xs ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'varshini' && (
                    <div className="w-6 h-6 rounded-full bg-[#6C63FF]/20 text-[#6C63FF] flex items-center justify-center shrink-0 mt-1">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      m.sender === 'user'
                        ? 'bg-[#6C63FF] text-white rounded-tr-none'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
                    }`}
                  >
                    <p>{m.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Suggested Questions */}
            <div className="py-2 border-t border-slate-100 dark:border-slate-800">
              <p className="text-[10px] font-mono text-slate-400 mb-1">Suggested Questions:</p>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {PRESET_QA_QUESTIONS.map((qa, i) => (
                  <button
                    key={i}
                    onClick={() => handleAskQuestion(qa.question, qa.answer)}
                    className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#6C63FF]/10 text-slate-700 dark:text-slate-300 text-[10px] font-medium whitespace-nowrap border border-slate-200 dark:border-slate-700"
                  >
                    {qa.question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleCustomSend} className="flex gap-2 pt-2">
              <input
                type="text"
                placeholder="Ask Varshini a question..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-[#6C63FF]"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-[#6C63FF] text-white hover:bg-[#5b52e0]"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        </div>
      )}

    </>
  );
};
