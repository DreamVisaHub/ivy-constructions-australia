import React, { useEffect, useState, useCallback } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Building,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  CheckCircle2,
  Award,
  Layers,
  Sparkles
} from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  allProjects: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onStartConsultation: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onStartConsultation
}) => {
  // Lightbox state for full-screen photo viewing
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  // Active selected image index for main hero display (0 is heroImage, 1+ are gallery images)
  const [activeHeroIndex, setActiveHeroIndex] = useState<number>(0);

  // Combine hero image and gallery for unified navigation
  const allImages = project ? [project.heroImage, ...project.gallery] : [];

  // Reset active photo when project changes
  useEffect(() => {
    setActiveHeroIndex(0);
    setLightboxIndex(null);
  }, [project?.id]);

  // Lock background body scroll with layout-shift prevention
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, []);

  // Keyboard navigation for project cycling and lightbox
  useEffect(() => {
    if (!project) return;

    const currentIndex = allProjects.findIndex((p) => p.id === project.id);
    const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
    const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];

    const handleKeyDown = (e: KeyboardEvent) => {
      // If Lightbox is open, handle lightbox keyboard controls
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') {
          e.stopPropagation();
          setLightboxIndex(null);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : allImages.length - 1));
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setLightboxIndex((prev) => (prev !== null && prev < allImages.length - 1 ? prev + 1 : 0));
        }
        return;
      }

      // Main Modal Controls
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectProject(prevProject);
      } else if (e.key === 'ArrowRight') {
        onSelectProject(nextProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, allProjects, lightboxIndex, allImages.length, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
  const prevProject = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];

  const currentDisplayImage = allImages[activeHeroIndex] || project.heroImage;

  return (
    <>
      <div
        id="project-case-study-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        onClick={(e) => {
          // Backdrop click closes modal
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#141412]/85 backdrop-blur-md flex items-start justify-center p-0 sm:p-4 md:p-6 lg:p-8 animate-in fade-in duration-200"
      >
        {/* Modal Card Container */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl bg-[#FAF8F5] text-[#1C1C1A] shadow-2xl border border-[#D9D2C3] my-0 sm:my-6 rounded-xs flex flex-col max-h-screen sm:max-h-[92vh] overflow-hidden"
        >
          {/* Sticky Header Bar */}
          <div className="sticky top-0 z-30 shrink-0 flex items-center justify-between px-4 sm:px-8 py-3.5 sm:py-4 bg-[#FAF8F5] border-b border-[#E3DED4] shadow-xs">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#736E65]">
                Case Study {String(currentIndex + 1).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline-block text-[#D9D2C3]">•</span>
              <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-[#5C6353]">
                {project.category}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                id="modal-prev-project-btn"
                onClick={() => onSelectProject(prevProject)}
                title={`Previous project: ${prevProject.title}`}
                aria-label={`Previous project: ${prevProject.title}`}
                className="p-2 text-[#4A4742] hover:text-[#1C1C1A] hover:bg-[#EAE4D6] transition-colors cursor-pointer rounded-xs"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                id="modal-next-project-btn"
                onClick={() => onSelectProject(nextProject)}
                title={`Next project: ${nextProject.title}`}
                aria-label={`Next project: ${nextProject.title}`}
                className="p-2 text-[#4A4742] hover:text-[#1C1C1A] hover:bg-[#EAE4D6] transition-colors cursor-pointer rounded-xs"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="close-project-modal-btn"
                onClick={onClose}
                className="ml-2 flex items-center gap-1.5 px-3 py-2 bg-[#1C1C1A] text-white hover:bg-[#343B30] active:scale-95 transition-all cursor-pointer rounded-xs shadow-xs"
                aria-label="Close project modal"
                title="Close case study (Esc)"
              >
                <X className="w-4 h-4 shrink-0 text-white" />
                <span className="text-xs font-mono uppercase tracking-wider hidden xs:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="flex-1 p-6 sm:p-10 lg:p-12 space-y-8 overflow-y-auto">
            {/* 01: Project Introduction & Header */}
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#5C6353] uppercase tracking-widest font-semibold">
                <span className="inline-flex items-center gap-1.5 bg-[#ECE7DC] px-2.5 py-1 rounded-xs">
                  <MapPin className="w-3.5 h-3.5 text-[#5C6353]" />
                  <span>{project.location}</span>
                </span>
                <span className="text-[#D9D2C3]">•</span>
                <span className="inline-flex items-center gap-1.5 bg-[#ECE7DC] px-2.5 py-1 rounded-xs">
                  <Building className="w-3.5 h-3.5 text-[#5C6353]" />
                  <span>{project.client}</span>
                </span>
              </div>

              <h1
                id="modal-project-title"
                className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#1C1C1A] leading-[1.1]"
              >
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-[#4A4742] font-light leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            {/* 02: Full Bleed Interactive Hero Display */}
            <div className="space-y-3">
              <div className="relative aspect-16/10 overflow-hidden bg-[#1A1A18] border border-[#E0D8C8] group rounded-xs shadow-xs">
                <img
                  src={currentDisplayImage}
                  alt={`${project.title} photographic view ${activeHeroIndex + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 cursor-pointer"
                  referrerPolicy="no-referrer"
                  onClick={() => setLightboxIndex(activeHeroIndex)}
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg';
                  }}
                />

                {/* Scrim Overlay & Enlarge Button */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                  <div className="px-4 py-2 bg-black/70 backdrop-blur-md text-white text-xs font-mono tracking-widest uppercase flex items-center gap-2 rounded-xs border border-white/20">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Click to Expand High-Res Photo</span>
                  </div>
                </div>

                {/* Bottom Left Badge */}
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-[#141412]/85 backdrop-blur-xs text-[10px] uppercase font-mono tracking-widest text-[#E8E2D5] border border-white/15">
                  VBA Registered Commercial Reference • {activeHeroIndex + 1} of {allImages.length}
                </div>

                {/* Quick Prev / Next Image arrows on hero if multiple photos */}
                {allImages.length > 1 && (
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHeroIndex((prev) => (prev > 0 ? prev - 1 : allImages.length - 1));
                      }}
                      className="p-2 bg-[#141412]/80 hover:bg-[#141412] text-white transition-colors cursor-pointer border border-white/15 rounded-xs"
                      title="Previous photo"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHeroIndex((prev) => (prev < allImages.length - 1 ? prev + 1 : 0));
                      }}
                      className="p-2 bg-[#141412]/80 hover:bg-[#141412] text-white transition-colors cursor-pointer border border-white/15 rounded-xs"
                      title="Next photo"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Thumbnail Selector Strip */}
              {allImages.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 no-scrollbar">
                  {allImages.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveHeroIndex(idx)}
                      className={`relative w-20 sm:w-24 aspect-16/10 shrink-0 overflow-hidden border transition-all cursor-pointer rounded-2xs ${
                        activeHeroIndex === idx
                          ? 'border-[#1C1C1A] ring-2 ring-[#5C6353] scale-105'
                          : 'border-[#E0D8C8] opacity-70 hover:opacity-100 hover:border-[#8C867A]'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src =
                            'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg';
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 03 & 04: Project Scope & Key Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
              {/* Left: Project Narrative / Story */}
              <div className="lg:col-span-8 space-y-6">
                <div className="border-b border-[#EAE4D6] pb-3 flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353]">
                    Project Narrative & Architectural Execution
                  </h3>
                  <span className="text-[10px] font-mono text-[#8C867A] uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-[#3B3833] font-light leading-relaxed">
                  {project.fullDescription.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Delivery Environment & Certification Notice */}
                <div className="pt-6 border-t border-[#EAE4D6]">
                  <div className="p-5 sm:p-6 bg-[#F3EFE6] border border-[#E0D8C8] space-y-3 rounded-xs">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#5C6353]" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353] font-bold">
                        Triple ISO Certified Delivery Framework
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#3B3833] leading-relaxed">
                      Delivered under Ivy Constructions' certified Quality Management (ISO 9001:2015), Occupational Health & Safety (ISO 45001), and Environmental Management systems (ISO 14001:2015). All works adhere strictly to Victorian Building Authority commercial guidelines, Heritage Victoria regulations, and live-tenant safety controls.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Key Specification Matrix */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-[#FFFFFF] border border-[#E0D8C8] p-6 space-y-4 shadow-2xs rounded-xs">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1C1C1A] border-b border-[#EAE4D6] pb-3">
                    Project Particulars
                  </h4>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">Client / Stakeholder</span>
                      <span className="font-semibold text-[#1C1C1A] text-sm mt-0.5 block">{project.client}</span>
                    </div>

                    <div>
                      <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">Location</span>
                      <span className="font-medium text-[#1C1C1A] mt-0.5 block">{project.location}</span>
                    </div>

                    <div>
                      <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">Discipline</span>
                      <span className="font-medium text-[#1C1C1A] mt-0.5 block">{project.category}</span>
                    </div>

                    <div>
                      <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">Scope Summary</span>
                      <span className="text-[#3B3833] mt-0.5 block leading-relaxed">{project.scope}</span>
                    </div>

                    {project.keyDetails.map((kd, idx) => (
                      <div key={idx} className="border-t border-[#F1EBE0] pt-2">
                        <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">{kd.label}</span>
                        <span className="text-[#1C1C1A] font-medium mt-0.5 block">{kd.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#EAE4D6] space-y-2.5">
                    <button
                      id="modal-consult-cta-btn"
                      onClick={() => {
                        onClose();
                        onStartConsultation();
                      }}
                      className="w-full py-3 bg-[#1C1C1A] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#3B4237] transition-colors cursor-pointer rounded-xs shadow-xs"
                    >
                      Consult on Similar Scope
                    </button>
                    <button
                      onClick={onClose}
                      className="w-full py-2.5 bg-[#FAF8F5] border border-[#DDD7CC] text-[#4A463E] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#EAE4D6] transition-colors cursor-pointer rounded-xs"
                    >
                      Back to Page
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 06: Project Image Gallery */}
            {project.gallery.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-[#EAE4D6]">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353]">
                    Photographic Documentation & Site Records ({project.gallery.length})
                  </h4>
                  <span className="text-[10px] font-mono text-[#8C867A]">
                    Click any image for full-screen view
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {project.gallery.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setLightboxIndex(idx + 1)}
                      className="group relative aspect-4/3 overflow-hidden bg-[#1A1A18] border border-[#E0D8C8] cursor-pointer rounded-xs shadow-2xs hover:shadow-md transition-all"
                    >
                      <img
                        src={img}
                        alt={`${project.title} detail ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src =
                            'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="p-2 rounded-full bg-white/90 text-[#1C1C1A] shadow-md">
                          <Maximize2 className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/70 backdrop-blur-xs text-[9px] font-mono text-white/90 uppercase tracking-wider">
                        Record #{String(idx + 1).padStart(2, '0')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 08: Next & Previous Project Navigation Footer */}
            <div className="pt-8 border-t border-[#E0D8C8] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <button
                id="modal-footer-prev-btn"
                onClick={() => onSelectProject(prevProject)}
                className="flex items-center gap-3 text-left p-3 hover:bg-[#EAE4D6] transition-colors rounded-xs group cursor-pointer border border-[#E0D8C8] sm:border-transparent"
              >
                <div className="w-10 h-10 border border-[#D9D2C3] flex items-center justify-center text-[#1C1C1A] group-hover:bg-[#1C1C1A] group-hover:text-white transition-colors shrink-0">
                  <ArrowLeft className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#8C867A] block">Previous Project</span>
                  <span className="font-editorial text-base sm:text-lg text-[#1C1C1A] group-hover:text-[#5C6353] line-clamp-1">
                    {prevProject.title}
                  </span>
                </div>
              </button>

              <button
                id="modal-footer-next-btn"
                onClick={() => onSelectProject(nextProject)}
                className="flex items-center justify-end gap-3 text-right p-3 hover:bg-[#EAE4D6] transition-colors rounded-xs group cursor-pointer border border-[#E0D8C8] sm:border-transparent"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#8C867A] block">Next Project</span>
                  <span className="font-editorial text-base sm:text-lg text-[#1C1C1A] group-hover:text-[#5C6353] line-clamp-1">
                    {nextProject.title}
                  </span>
                </div>
                <div className="w-10 h-10 border border-[#D9D2C3] flex items-center justify-center text-[#1C1C1A] group-hover:bg-[#1C1C1A] group-hover:text-white transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN IMAGE LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div
          id="case-study-image-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen image preview"
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-60 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-between p-4 sm:p-6 animate-in fade-in duration-200"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full flex items-center justify-between text-white/80 py-2 border-b border-white/10"
          >
            <div className="flex items-center gap-3">
              <span className="font-editorial text-lg text-white font-light">{project.title}</span>
              <span className="text-white/40">•</span>
              <span className="font-mono text-xs text-white/60 uppercase tracking-widest">
                Photo {lightboxIndex + 1} of {allImages.length}
              </span>
            </div>

            <button
              onClick={() => setLightboxIndex(null)}
              className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer"
              aria-label="Close lightbox"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image with Previous/Next Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center w-full max-w-6xl py-4 overflow-hidden"
          >
            {allImages.length > 1 && (
              <button
                onClick={() =>
                  setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : allImages.length - 1))
                }
                className="absolute left-2 sm:left-4 z-10 p-3 bg-black/60 hover:bg-black/90 text-white border border-white/20 rounded-full transition-all cursor-pointer"
                aria-label="Previous photo"
                title="Previous photo (Arrow Left)"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={allImages[lightboxIndex]}
              alt={`${project.title} full view ${lightboxIndex + 1}`}
              className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-xs select-none"
              referrerPolicy="no-referrer"
            />

            {allImages.length > 1 && (
              <button
                onClick={() =>
                  setLightboxIndex((prev) => (prev !== null && prev < allImages.length - 1 ? prev + 1 : 0))
                }
                className="absolute right-2 sm:right-4 z-10 p-3 bg-black/60 hover:bg-black/90 text-white border border-white/20 rounded-full transition-all cursor-pointer"
                aria-label="Next photo"
                title="Next photo (Arrow Right)"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Bottom Thumbnails */}
          {allImages.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full flex items-center justify-center gap-2 overflow-x-auto py-2 no-scrollbar"
            >
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-14 sm:w-16 aspect-16/10 overflow-hidden border transition-all rounded-2xs cursor-pointer ${
                    lightboxIndex === idx
                      ? 'border-white ring-2 ring-white scale-110 opacity-100'
                      : 'border-white/20 opacity-50 hover:opacity-90'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
};
