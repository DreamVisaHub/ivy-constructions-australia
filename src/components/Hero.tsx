import React from 'react';
import { ArrowDown, ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

interface HeroProps {
  onExploreWork: () => void;
  onStartProject: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onStartProject }) => {
  const scrollToNext = () => {
    const nextSection = document.getElementById('introduction-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[92vh] lg:min-h-screen flex items-end justify-start overflow-hidden bg-[#141412] pt-24 pb-16 md:pb-20"
    >
      {/* Background Architectural Photography with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={COMPANY_INFO.heroImage}
          alt="Architectural heritage building restoration by Ivy Constructions"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
          fetchPriority="high"
        />
        {/* Editorial Gradients & Tint Layers */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121210] via-[#121210]/60 to-[#121210]/30" />
        <div className="absolute inset-0 bg-[#1C1C1A]/20 mix-blend-multiply" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Main Headline & Eyebrow */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-[#FBF9F5]/10 backdrop-blur-md border border-[#FBF9F5]/20 text-[#E8E2D5] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#8E997E] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-white">
                IVY CONSTRUCTIONS
              </span>
              <span className="text-[10px] text-[#C4BEB1] tracking-widest hidden sm:inline">
                • EST. 2010 • MELBOURNE (37.80° S, 144.98° E)
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#FBF9F5] tracking-tight leading-[1.04]">
              Building with respect for what came before.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg md:text-xl text-[#D0C7B7] font-light leading-relaxed">
              Specialising in complex heritage restoration, live-environment building refurbishment, structural remediation, and high-precision commercial construction across Victoria.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <button
                id="hero-explore-work-btn"
                onClick={onExploreWork}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#FBF9F5] text-[#141412] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] hover:bg-[#E8E0CE] active:scale-[0.98] transition-all duration-300 shadow-md cursor-pointer border border-[#FBF9F5]"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                id="hero-start-project-btn"
                onClick={onStartProject}
                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-transparent border border-[#FBF9F5]/40 text-[#FBF9F5] text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] hover:bg-[#FBF9F5]/10 hover:border-[#FBF9F5] active:scale-[0.98] transition-all duration-300 cursor-pointer backdrop-blur-xs"
              >
                <span>Start a Project</span>
              </button>
            </div>
          </div>

          {/* Quick Credibility Pill / Meta Card */}
          <div className="lg:col-span-4 lg:pl-6 space-y-4">
            <div className="p-6 bg-[#181816]/85 backdrop-blur-md border border-[#3A3732] text-xs text-[#C4BEB1] space-y-3.5 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#2C2924] pb-2.5">
                <span className="uppercase tracking-wider text-[#8C867A]">Registration</span>
                <span className="text-white font-medium flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8E997E]" />
                  VBA CCBL 63789
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-[#2C2924] pb-2.5">
                <span className="uppercase tracking-wider text-[#8C867A]">Client Retention</span>
                <span className="text-white font-medium">95% Repeat Clientele</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="uppercase tracking-wider text-[#8C867A]">Headquarters</span>
                <span className="text-white font-medium flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8E997E]" />
                  Collingwood, Melbourne
                </span>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={scrollToNext}
                className="group flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#8C867A] hover:text-[#FBF9F5] transition-colors cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full border border-[#8C867A]/50 flex items-center justify-center group-hover:border-white transition-colors">
                  <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
                </div>
                <span>Scroll to Discover</span>
              </button>
              <span className="text-[11px] text-[#6E695E] tracking-widest font-mono">01 / 07</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
