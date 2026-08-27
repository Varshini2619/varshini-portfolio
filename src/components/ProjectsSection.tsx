import React, { useState } from 'react';
import { PROJECTS_BY_CATEGORY } from '../data/portfolioData';
import { Project } from '../types';
import { Smartphone, Layers, Palette, ChevronRight, ExternalLink, Github, X, ArrowRight } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = Object.values(PROJECTS_BY_CATEGORY);

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedProject(null);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setSelectedProject(null);
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold font-poppins text-slate-900 dark:text-white mb-4">
            My Projects
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Explore my work across different domains - from Android apps to full-stack web applications and UI/UX designs.
          </p>
        </div>

        {/* Category Selection */}
        {!selectedCategory && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category) => {
              const Icon = category.icon === 'Smartphone' ? Smartphone : 
                          category.icon === 'Layers' ? Layers : Palette;
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className="group relative p-8 rounded-3xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-2 border-slate-200 dark:border-slate-700 hover:border-[#6C63FF] dark:hover:border-[#6C63FF] transition-all duration-300 hover:shadow-xl hover:shadow-[#6C63FF]/10 hover:-translate-y-1"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#6C63FF]/10 dark:bg-[#6C63FF]/20 flex items-center justify-center group-hover:bg-[#6C63FF] group-hover:text-white transition-all duration-300">
                      <Icon className="w-8 h-8 text-[#6C63FF] group-hover:text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-poppins text-slate-900 dark:text-white mb-2">
                        {category.name}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {category.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-[#6C63FF] font-semibold text-sm group-hover:gap-3 transition-all">
                      <span>View Projects</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Projects List */}
        {selectedCategory && !selectedProject && (
          <div>
            <button
              onClick={handleBackToCategories}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] mb-8 transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span className="font-medium">Back to Categories</span>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS_BY_CATEGORY[selectedCategory as keyof typeof PROJECTS_BY_CATEGORY]?.projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectClick(project)}
                  className="group text-left p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200 dark:border-slate-700 hover:border-[#6C63FF] dark:hover:border-[#6C63FF] transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold font-poppins text-slate-900 dark:text-white mb-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-[#6C63FF] group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-[#6C63FF]/10 dark:bg-[#6C63FF]/20 text-[#6C63FF] dark:text-purple-300 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-1 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-xs font-medium">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Project Details */}
        {selectedProject && (
          <div>
            <button
              onClick={handleBackToProjects}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-[#6C63FF] dark:hover:text-[#6C63FF] mb-8 transition-colors"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              <span className="font-medium">Back to Projects</span>
            </button>

            <div className="bg-white dark:bg-slate-800 rounded-3xl border-2 border-slate-200 dark:border-slate-700 overflow-hidden">
              {/* Project Header */}
              <div className="p-8 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-3xl font-extrabold font-poppins text-slate-900 dark:text-white mb-2">
                      {selectedProject.title}
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    {selectedProject.githubUrl && selectedProject.githubUrl !== "https://github.com" && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-[#6C63FF] hover:text-white dark:hover:bg-[#6C63FF] transition-colors"
                        title="View GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {selectedProject.liveDemoUrl && selectedProject.liveDemoUrl !== "https://example.com" && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-[#6C63FF] hover:text-white dark:hover:bg-[#6C63FF] transition-colors"
                        title="View Live Demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    {(selectedProject as any).figmaUrl && (selectedProject as any).figmaUrl !== "https://figma.com" && (
                      <a
                        href={(selectedProject as any).figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-[#6C63FF] hover:text-white dark:hover:bg-[#6C63FF] transition-colors"
                        title="View Figma Prototype"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                    {(selectedProject as any).prototypeUrl && (selectedProject as any).prototypeUrl !== "https://figma.com" && (
                      <a
                        href={(selectedProject as any).prototypeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-[#6C63FF] hover:text-white dark:hover:bg-[#6C63FF] transition-colors"
                        title="View Prototype"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              {/* Tags */}
              <div className="p-8 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white mb-4">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-[#6C63FF]/10 dark:bg-[#6C63FF]/20 text-[#6C63FF] dark:text-purple-300 text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="p-8 border-b border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white mb-4">
                  Key Features
                </h3>
                <ul className="space-y-3">
                  {selectedProject.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                      <div className="w-2 h-2 rounded-full bg-[#6C63FF] mt-2 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Case Study */}
              {selectedProject.caseStudy && (
                <div className="p-8">
                  <h3 className="text-lg font-bold font-poppins text-slate-900 dark:text-white mb-6">
                    Case Study
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">
                        Problem
                      </h4>
                      <p className="text-slate-700 dark:text-slate-300">
                        {selectedProject.caseStudy.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">
                        Solution
                      </h4>
                      <p className="text-slate-700 dark:text-slate-300">
                        {selectedProject.caseStudy.solution}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">
                        Architecture
                      </h4>
                      <ul className="space-y-2">
                        {selectedProject.caseStudy.architecture?.map((item, index) => (
                          <li key={index} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00C9A7] mt-2 shrink-0" />
                            <span className="text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2 uppercase tracking-wider">
                        Results
                      </h4>
                      <ul className="space-y-2">
                        {selectedProject.caseStudy.results?.map((result, index) => (
                          <li key={index} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00C9A7] mt-2 shrink-0" />
                            <span className="text-sm">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
