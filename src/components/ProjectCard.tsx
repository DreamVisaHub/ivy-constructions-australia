import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
  aspect?: 'portrait' | 'landscape' | 'wide';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onClick,
  aspect = 'portrait'
}) => {
  const aspectClasses = {
    portrait: 'aspect-4/5 sm:aspect-3/4',
    landscape: 'aspect-4/3',
    wide: 'aspect-16/10'
  };

  return (
    <article
      id={`project-card-${project.slug}`}
      onClick={() => onClick(project)}
      className={`group relative cursor-pointer overflow-hidden border border-[#E0D8C8] hover:border-[#8C867A] transition-all duration-300 shadow-xs hover:shadow-md w-full h-full ${aspectClasses[aspect]} bg-[#1C1C1A]`}
    >
      <div className="w-full h-full min-h-full overflow-hidden relative bg-[#1C1C1A]">
        <img
          src={project.heroImage}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg";
          }}
        />
        {/* Soft bottom scrim only behind text - upper photo has zero dark overlay */}
        <div className="absolute bottom-0 inset-x-0 h-3/5 bg-gradient-to-t from-[#121210]/90 via-[#121210]/35 to-transparent pointer-events-none transition-opacity duration-300" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
          <span className="px-2.5 py-1 bg-[#141412]/80 backdrop-blur-md text-[10px] uppercase font-mono tracking-widest text-[#E8E2D5] border border-white/15 shadow-xs">
            {project.category}
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#FBF9F5] group-hover:text-[#141412] group-hover:scale-110 transition-all duration-300 shadow-xs border border-white/20">
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Bottom Content Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-[#C8C2B5] tracking-wide font-mono">
            <MapPin className="w-3 h-3 text-[#A2B596] shrink-0" />
            <span className="truncate">{project.location}</span>
          </div>

          <h3 className="font-editorial text-lg sm:text-xl md:text-2xl font-light text-[#FBF9F5] group-hover:text-white transition-colors leading-snug">
            {project.title}
          </h3>

          <p className="text-xs text-[#DDD8CE] font-light line-clamp-2 leading-relaxed">
            {project.shortDescription}
          </p>
        </div>
      </div>
    </article>
  );
};
