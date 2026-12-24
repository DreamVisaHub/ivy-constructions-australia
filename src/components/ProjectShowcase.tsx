import React, { useState } from 'react';
import { ArrowUpRight, ChevronRight, ChevronLeft } from 'lucide-react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';

interface ProjectShowcaseProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
  onViewAllProjects: () => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  projects,
  onSelectProject,
  onViewAllProjects
}) => {
  const [scrollIndex, setScrollIndex] = useState(0);

  // Selected projects to highlight in the storytelling showcase
  const highlightProjects = projects.slice(0, 6);

  const scrollLeft = () => {
    const container = document.getElementById('project-horizontal-reel');
    if (container) {
      container.scrollBy({ left: -420, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    const container = document.getElementById('project-horizontal-reel');
    if (container) {
      container.scrollBy({ left: 420, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full space-y-10">
      {/* Header controls for the horizontal narrative reel */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#E0D8C8] pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353] block mb-2">
            Selected Commissions
          </span>
          <p className="font-editorial text-2xl sm:text-3xl font-light text-[#1C1C1A]">
            Architectural Stewardship & Complex Works
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={scrollLeft}
              aria-label="Scroll projects left"
              className="w-10 h-10 border border-[#D9D2C3] flex items-center justify-center text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={scrollRight}
              aria-label="Scroll projects right"
              className="w-10 h-10 border border-[#D9D2C3] flex items-center justify-center text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            id="showcase-view-all-projects-btn"
            onClick={onViewAllProjects}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1C1A] text-[#FBF9F5] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#3B4237] transition-colors cursor-pointer"
          >
            <span>View All ({projects.length})</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Cinematic Scroll Track */}
      <div
        id="project-horizontal-reel"
        className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-none no-scrollbar -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {highlightProjects.map((project) => (
          <div
            key={project.id}
            className="w-[280px] sm:w-[360px] md:w-[420px] shrink-0 snap-start h-full"
          >
            <ProjectCard
              project={project}
              onClick={onSelectProject}
              aspect="portrait"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
