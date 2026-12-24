import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, CheckCircle2, Award, Building, MapPin, Layers, Sparkles, Handshake } from 'lucide-react';
import { Hero } from '../Hero';
import { SectionHeading } from '../SectionHeading';
import { ServiceList } from '../ServiceList';
import { ProjectShowcase } from '../ProjectShowcase';
import { ProcessTimeline } from '../ProcessTimeline';
import { COMPANY_INFO, PROJECTS_DATA, WHY_IVY_PILLARS } from '../../data/siteData';
import { Project, Service } from '../../types';

interface HomePageProps {
  onNavigate: (page: string, projectSlug?: string) => void;
  onSelectProject: (project: Project) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProject }) => {
  // Top signature landmark projects for the featured case study showcase
  const signatureSlugs = ['fitzroy-town-hall', 'elisabeth-murdoch', 'tower-crown', 'medley'];
  const featuredProjects = signatureSlugs
    .map((slug) => PROJECTS_DATA.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));

  const [activeSlug, setActiveSlug] = useState<string>('fitzroy-town-hall');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const featuredProject =
    featuredProjects.find((p) => p.slug === activeSlug) ||
    featuredProjects[0] ||
    PROJECTS_DATA[0];

  const projectImages = [featuredProject.heroImage, ...(featuredProject.gallery || [])];
  const currentPreviewImage = projectImages[activeImageIndex] || featuredProject.heroImage;

  const handleSelectCaseStudy = (slug: string) => {
    setActiveSlug(slug);
    setActiveImageIndex(0);
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <Hero
        onExploreWork={() => onNavigate('projects')}
        onStartProject={() => onNavigate('contact')}
      />

      {/* 2. Introduction Section (Editorial Split-Screen) */}
      <section id="introduction-section" className="py-20 md:py-28 bg-[#F7F5F0] border-b border-[#E3DED4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Col: Big Statement + Since 2010 Graphic */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-[#6E7364]"></span>
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353]">
                  About Ivy Constructions
                </span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#1C1C1A] leading-[1.12]">
                Specialists in complex construction, heritage restoration, and live-site transformations.
              </h2>

              <div className="pt-4 flex items-center gap-6 text-xs text-[#736E65]">
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-2xl text-[#1C1C1A]">2010</span>
                  <span className="uppercase tracking-widest text-[10px]">Founded in Collingwood</span>
                </div>
                <div className="h-4 w-px bg-[#D9D2C3]" />
                <div className="flex items-center gap-2">
                  <span className="font-editorial text-2xl text-[#1C1C1A]">95%</span>
                  <span className="uppercase tracking-widest text-[10px]">Client Retention</span>
                </div>
              </div>
            </div>

            {/* Right Col: Authentic Company Story & Focus */}
            <div className="lg:col-span-6 space-y-6 text-base sm:text-lg text-[#4A4742] font-light leading-relaxed">
              <p>
                Founded in 2010 by Managing Director Martin Beuth, Ivy Constructions Australia has established itself 
                as a progressive commercial builder renowned for precision, transparency, and integrity.
              </p>
              <p>
                We specialise in the conservation and revitalisation of culturally significant landmarks, as well as executing 
                demanding structural refurbishments inside live, high-occupancy environments — from major university campuses 
                and municipal town halls to state institutions.
              </p>
              <p className="text-sm text-[#5C574F] border-l-2 border-[#5C6353] pl-4 py-1 italic font-normal">
                "Our passion lies in heritage restoration — engaging with historically significant spaces, collaborating with leading conservators, and solving the complex delivery challenges that conventional contractors turn away from."
              </p>
              <div className="pt-2">
                <button
                  id="intro-read-more-btn"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1C1A] hover:text-[#5C6353] underline underline-offset-4 cursor-pointer"
                >
                  <span>Discover Our Heritage & Story</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Expertise / Services Section */}
      <section id="services-section" className="py-20 md:py-28 bg-[#EFECE6] border-b border-[#E3DED4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Discipline & Practice"
            title="Core Construction Capabilities"
            subtitle="Four interconnected disciplines backed by ISO-certified systems, specialized trade networks, and commercial builder licensing up to $10M."
          />

          <ServiceList
            onViewAllServices={() => onNavigate('services')}
            onSelectService={() => onNavigate('services')}
          />
        </div>
      </section>

      {/* 4. Heritage + Modern Construction Storytelling Banner */}
      <section className="relative py-24 md:py-32 bg-[#1C1C1A] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg"
            alt="Heritage façade restoration and conservation"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg";
            }}
          />
          <div className="absolute inset-0 bg-[#141412]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#8E997E] block">
              Architectural Continuity
            </span>

            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#FBF9F5] leading-[1.1]">
              Honouring the past with the rigorous standards of modern engineering.
            </h2>

            <p className="text-base sm:text-lg text-[#D0C7B7] font-light leading-relaxed">
              Heritage restoration requires more than craftsmanship — it demands advanced structural engineering, 
              safe asbestos abatement, non-destructive chemical cleaning, and meticulous stakeholder consensus across Heritage Victoria, 
              local councils, and institutional facility managers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-xs">
              <div className="border-t border-[#3B3833] pt-3">
                <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">Stonemasonry</span>
                <span className="font-medium text-white text-sm">Carved Limestone & Bluestone</span>
              </div>
              <div className="border-t border-[#3B3833] pt-3">
                <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">Conservation</span>
                <span className="font-medium text-white text-sm">Lathe, Plaster & Westox RAP</span>
              </div>
              <div className="border-t border-[#3B3833] pt-3">
                <span className="text-[#8C867A] uppercase tracking-wider block text-[10px]">Live Environment</span>
                <span className="font-medium text-white text-sm">Zero Disruptive Incident Record</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Projects Showcase (Horizontal Cinematic Reel) */}
      <section id="projects-showcase-section" className="py-20 md:py-28 bg-[#F7F5F0] border-b border-[#E3DED4] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Commissions Portfolio"
            title="Selected Architectural Works"
            subtitle="A curated selection of complex restoration, live-environment refurbishment, and modern commercial builds delivered across Melbourne."
          />

          <ProjectShowcase
            projects={PROJECTS_DATA}
            onSelectProject={onSelectProject}
            onViewAllProjects={() => onNavigate('projects')}
          />
        </div>
      </section>

      {/* 6. Featured Project Case Study Showcase Section */}
      <section id="case-study-section" className="py-20 md:py-28 bg-[#EFECE6] border-b border-[#E3DED4] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Case Study In Focus"
            title="Signature Architectural Deliveries"
            subtitle="Explore in-depth technical breakdowns of complex structural restorations, live-environment coordination, and head contractor execution."
          />

          {/* Interactive Project Switcher Bar */}
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {featuredProjects.map((p, idx) => {
              const isSelected = p.slug === activeSlug;
              return (
                <button
                  key={p.slug}
                  id={`case-study-tab-${p.slug}`}
                  onClick={() => handleSelectCaseStudy(p.slug)}
                  className={`group px-4 sm:px-5 py-3 text-left transition-all duration-200 cursor-pointer rounded-xs shrink-0 border ${
                    isSelected
                      ? 'bg-[#1C1C1A] text-white border-[#1C1C1A] shadow-md scale-[1.01]'
                      : 'bg-[#FAF8F5] text-[#4A4742] border-[#DDD7CC] hover:border-[#1C1C1A] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[10px] tracking-widest uppercase ${isSelected ? 'text-[#A8B59B]' : 'text-[#8C867A]'}`}>
                      0{idx + 1}
                    </span>
                    <span className="font-semibold text-xs sm:text-sm tracking-wide">
                      {p.title}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[10px] font-mono uppercase">
                    <span className={isSelected ? 'text-[#DDD8CE]' : 'text-[#736E65]'}>
                      {p.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Case Study Spotlight Card */}
          <div className="border border-[#D9D2C3] bg-[#FAF8F5] p-6 sm:p-10 lg:p-12 shadow-sm rounded-xs transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Image Column */}
              <div className="lg:col-span-7 space-y-3">
                <div
                  id="case-study-hero-container"
                  onClick={() => onSelectProject(featuredProject)}
                  className="relative aspect-16/10 overflow-hidden bg-[#1C1C1A] border border-[#E0D8C8] cursor-pointer group rounded-xs shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <img
                    src={currentPreviewImage}
                    alt={featuredProject.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg';
                    }}
                  />
                  {/* Subtle bottom gradient scrim */}
                  <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#141412]/85 backdrop-blur-xs text-[10px] uppercase font-mono tracking-widest text-[#E8E2D5] border border-white/15">
                      Case Study • {featuredProject.category}
                    </span>
                  </div>

                  {/* Hover prompt */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <div className="px-4 py-2 bg-black/80 backdrop-blur-md text-white text-xs font-mono tracking-wider uppercase rounded-xs border border-white/20">
                      Open Full Case Study & Gallery
                    </div>
                  </div>

                  {/* Bottom Image Info */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white pointer-events-none">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#E8E2D5]">
                      <MapPin className="w-3.5 h-3.5 text-[#A2B596]" />
                      <span>{featuredProject.location}</span>
                    </div>
                    <span className="text-[10px] font-mono text-white/70 uppercase">
                      Photo {activeImageIndex + 1} / {projectImages.length}
                    </span>
                  </div>
                </div>

                {/* Thumbnails Strip */}
                {projectImages.length > 1 && (
                  <div className="flex items-center gap-2 pt-1 overflow-x-auto no-scrollbar">
                    {projectImages.slice(0, 5).map((img, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveImageIndex(idx);
                        }}
                        className={`w-16 sm:w-20 aspect-16/10 overflow-hidden border transition-all cursor-pointer rounded-2xs ${
                          activeImageIndex === idx
                            ? 'border-[#1C1C1A] ring-2 ring-[#5C6353] scale-105 opacity-100'
                            : 'border-[#E0D8C8] opacity-70 hover:opacity-100 hover:border-[#8C867A]'
                        }`}
                        title={`View photo ${idx + 1}`}
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src =
                              'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg';
                          }}
                        />
                      </button>
                    ))}
                    {projectImages.length > 5 && (
                      <button
                        onClick={() => onSelectProject(featuredProject)}
                        className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#5C6353] hover:text-[#1C1C1A] border border-dashed border-[#CFC8BC] hover:border-[#1C1C1A] rounded-2xs whitespace-nowrap cursor-pointer"
                      >
                        +{projectImages.length - 5} More
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Story Column */}
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.25em] text-[#5C6353] font-bold">
                    <Building className="w-3.5 h-3.5 text-[#5C6353]" />
                    <span>{featuredProject.client}</span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-light text-[#1C1C1A]">
                    {featuredProject.title}
                  </h3>
                </div>

                {/* Key Particulars Grid */}
                <div className="grid grid-cols-2 gap-3.5 py-3.5 border-y border-[#E3DED4] text-xs">
                  <div>
                    <span className="text-[#8C867A] uppercase tracking-wider block text-[10px] font-mono">Location</span>
                    <span className="font-medium text-[#1C1C1A] mt-0.5 block">{featuredProject.location}</span>
                  </div>
                  <div>
                    <span className="text-[#8C867A] uppercase tracking-wider block text-[10px] font-mono">Discipline</span>
                    <span className="font-medium text-[#1C1C1A] mt-0.5 block">{featuredProject.category}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#8C867A] uppercase tracking-wider block text-[10px] font-mono">Primary Scope</span>
                    <span className="font-medium text-[#2C2A26] mt-0.5 block leading-relaxed">{featuredProject.scope}</span>
                  </div>
                </div>

                <p className="text-sm text-[#4A4742] font-light leading-relaxed">
                  {featuredProject.shortDescription}
                </p>

                {/* Delivery Assurance Note */}
                <div className="p-3.5 bg-[#F1ECE1] border border-[#DDD5C5] rounded-xs text-xs text-[#4A4742] space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#5C6353] font-bold block">
                    Execution Assurance
                  </span>
                  <p className="text-[11px] leading-relaxed text-[#383531]">
                    Delivered under Triple ISO Certified framework (9001, 45001, 14001) with live-site occupant protection.
                  </p>
                </div>

                {/* Call-to-action buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    id="read-full-case-study-btn"
                    onClick={() => onSelectProject(featuredProject)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1C1C1A] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#3B4237] transition-all cursor-pointer rounded-xs shadow-xs active:scale-[0.99]"
                    aria-label={`Read full case study for ${featuredProject.title}`}
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onNavigate('projects')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-transparent border border-[#DDD7CC] hover:border-[#1C1C1A] text-[#2C2A26] text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer rounded-xs"
                  >
                    <span>All Projects ({PROJECTS_DATA.length})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Approach Timeline */}
      <section id="approach-section" className="py-20 md:py-28 bg-[#F7F5F0] border-b border-[#E3DED4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Methodology & Governance"
            title="Our 6-Stage Delivery Process"
            subtitle="From pre-design consultation and Early Contractor Involvement (ECI) to disciplined post-construction stewardship."
          />

          <ProcessTimeline />
        </div>
      </section>

      {/* 8. Why Ivy (4 Strategic Pillars) */}
      <section className="py-20 md:py-28 bg-[#EFECE6] border-b border-[#E3DED4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="The Ivy Difference"
            title="Why Leading Clients Choose Ivy"
            subtitle="Rooted in transparency, specialized craftsmanship, and an institutional mindset that turns delivery challenges into lasting certainty."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_IVY_PILLARS.map((pillar, idx) => {
              const PillarIcon = [Award, Sparkles, Handshake, Layers][idx] || Award;
              return (
                <div
                  key={idx}
                  className="group relative bg-[#FAF8F5] border border-[#E3DED4] hover:border-[#1C1C1A] p-6 sm:p-7 flex flex-col justify-between rounded-xs shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Subtle top accent bar on hover */}
                  <div className="absolute top-0 inset-x-0 h-0.5 bg-transparent group-hover:bg-[#5C6353] transition-colors" />

                  <div className="space-y-4">
                    {/* Header with Step number & Icon badge */}
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#736E65] tracking-widest uppercase">
                        Pillar 0{idx + 1}
                      </span>
                      <div className="w-8 h-8 rounded-xs bg-[#EFECE6] border border-[#E3DED4] group-hover:border-[#5C6353] group-hover:bg-[#E7E2D6] flex items-center justify-center text-[#5C6353] transition-colors">
                        <PillarIcon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-editorial text-xl sm:text-2xl font-light text-[#1C1C1A] group-hover:text-[#5C6353] transition-colors leading-snug min-h-[56px] flex items-center">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-[#4A4742] font-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {pillar.metric && (
                    <div className="mt-6 pt-4 border-t border-[#EAE4D6]">
                      <div className="flex items-baseline gap-2">
                        <span className="font-editorial text-2xl sm:text-3xl font-light text-[#1C1C1A]">
                          {pillar.metric}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider font-mono text-[#736E65] line-clamp-1">
                          {pillar.metricLabel}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Key Statistics & Credentials Banner */}
      <section className="py-16 bg-[#161614] border-y border-[#262420] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {COMPANY_INFO.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1.5 lg:border-r lg:border-[#2C2A26] lg:last:border-r-0 lg:pr-6">
                <span className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-[#E8E2D5] tracking-tight">
                  {stat.value}
                </span>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8E997E]">
                  {stat.label}
                </p>
                <p className="text-[11px] text-[#A8A193] font-light">
                  {stat.subtext}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final Contact CTA */}
      <section className="relative py-24 md:py-32 bg-[#FAF8F5] text-[#1C1C1A] border-t border-[#E3DED4] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#EAE4D6] border border-[#DDD5C7] text-xs font-semibold uppercase tracking-widest text-[#2A4432] rounded-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2A4432]" />
            <span>VBA Commercial Builder CCBL 63789</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1C1C1A] max-w-3xl mx-auto leading-[1.08]">
            Let's build something considered.
          </h2>

          <p className="max-w-xl mx-auto text-base sm:text-lg text-[#5A5751] font-light leading-relaxed">
            Whether preparing a competitive tender, planning a sensitive heritage restoration, or seeking early buildability advice (ECI), our directors welcome your consultation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              id="cta-start-conversation-btn"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1C1C1A] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#2A4432] transition-colors cursor-pointer shadow-md rounded-xs"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-[#C8C2B5] text-[#1C1C1A] text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] hover:bg-[#EAE4D6] transition-colors rounded-xs"
            >
              <span>Call 03 9510 8717</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
