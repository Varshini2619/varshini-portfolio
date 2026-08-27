import React from 'react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { SectionMascotPresenter } from './SectionMascotPresenter';
import { GraduationCap, Calendar } from 'lucide-react';

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Official Mascot Presenter Header */}
        <SectionMascotPresenter
          sectionId="achievements"
          sectionTitle="Chapter 07: Education"
          defaultPose="standing"
        />

        {/* Education Section */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="px-3 py-1 rounded-full bg-[#6C63FF] text-white font-mono font-bold text-xs">
              07
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-poppins text-slate-900 dark:text-white">
              EDUCATION �
            </h2>
          </div>

          <div className="max-w-3xl">
            {EDUCATION_DATA.map((edu) => (
              <div
                key={edu.id}
                className="glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] flex items-center justify-center">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-lg font-semibold text-[#6C63FF] mt-1">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-mono text-slate-500">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.duration}</span>
                    </div>

                    <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-inter">
                      Built strong foundations in Data Structures, Web Engineering, Java, and Mobile Development.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
