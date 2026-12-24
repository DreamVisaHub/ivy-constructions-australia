import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin, ArrowUpRight } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/siteData';
import { Project, ProjectCategory } from '../../types';
import { ProjectCard } from '../ProjectCard';

interface ProjectsPageProps {
  onSelectProject: (project: Project) => void;
  onNavigate: (page: string) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onSelectProject, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: ProjectCategory[] = [
    'All',
    'Heritage Restoration',
    'Refurbishment & Remediation',
    'Commercial Construction',
    'Display Suites & Interiors'
  ];

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="w-full pt-28 pb-20 md:pb-28">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-12 md:mb-16">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#6E7364]"></span>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353]">
              Portfolio of Works
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1C1C1A] leading-[1.08]">
            Selected Commissions & Architectural Case Studies
          </h1>

          <p className="text-lg sm:text-xl text-[#4A4742] font-light leading-relaxed">
            Every project represents a tailored partnership between architects, heritage authorities, clients, and Ivy’s dedicated site teams.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E3DED4]">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  id={`filter-cat-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-xs border ${
                    isActive
                      ? 'bg-[#1F1E1B] text-[#F7F5F0] border-[#1F1E1B] font-semibold shadow-xs'
                      : 'bg-[#EFECE6] text-[#4A463E] border-[#E3DED4] hover:bg-[#E6E1D7] hover:border-[#CFC8BC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box & Counter */}
          <div className="flex items-center gap-4">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C867A]" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#FAF8F5] border border-[#E3DED4] text-xs text-[#1F1E1B] placeholder-[#9E978C] focus:outline-hidden focus:border-[#1F1E1B] rounded-xs"
              />
            </div>
            <span className="text-xs font-mono text-[#8C867A] shrink-0">
              Showing {filteredProjects.length} of {PROJECTS_DATA.length}
            </span>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center space-y-4 bg-[#FAF8F5] border border-[#E3DED4] rounded-xs">
            <p className="font-editorial text-2xl text-[#1C1C1A]">No matching projects found</p>
            <p className="text-xs text-[#736E65]">Try adjusting your search criteria or category filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#1C1C1A] text-white text-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={onSelectProject}
                aspect="portrait"
              />
            ))}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-20 p-8 sm:p-12 bg-[#F4EFE6] border border-[#E0D8C8] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1C1C1A]">
              Planning a commercial or heritage build in Victoria?
            </h3>
            <p className="text-xs sm:text-sm text-[#5C574F] mt-1">
              Ivy Constructions provides value engineering, feasibility assessments, and full head contractor services.
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 bg-[#1C1C1A] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#3B4237] transition-colors shrink-0"
          >
            Discuss Your Project Brief
          </button>
        </div>
      </section>
    </div>
  );
};
