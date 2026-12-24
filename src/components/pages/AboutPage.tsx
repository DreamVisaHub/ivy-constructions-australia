import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Award, 
  Leaf, 
  CheckCircle2, 
  ArrowUpRight, 
  Building2, 
  Calendar, 
  MapPin, 
  PhoneCall, 
  Hammer, 
  Layers, 
  Landmark,
  GraduationCap,
  Sparkles,
  ChevronRight,
  HardHat,
  FileCheck
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { COMPANY_INFO, WHY_IVY_PILLARS, TEAM_DATA } from '../../data/siteData';

interface AboutPageProps {
  onNavigate: (page: string, projectSlug?: string) => void;
}

interface HeritageCraft {
  title: string;
  discipline: string;
  description: string;
  techniques: string[];
  referenceProject: string;
  projectSlug: string;
  image: string;
  imageAlt: string;
}

const HERITAGE_CRAFTS: HeritageCraft[] = [
  {
    title: 'Decorative Plaster & Ceiling Conservation',
    discipline: 'Fibrous Plaster & Lathe Stabilization',
    description: 'Stabilization of intricate 19th-century ornamental plaster cornices, ceiling roses, and decorative barrel vaults using sympathetic Westox RAP micro-anchor systems and traditional lime-gypsum mixes.',
    techniques: [
      'Westox RAP acoustic and structural ceiling ties',
      'Hand-run plaster moulding replication',
      'Non-destructive condition assessment and timber tie-back',
      'Breathable mineral coatings and gilding preservation'
    ],
    referenceProject: 'Fitzroy Town Hall Grand Chamber',
    projectSlug: 'fitzroy-town-hall',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg',
    imageAlt: 'Fitzroy Town Hall restored ornamental plaster ceiling and grand hall'
  },
  {
    title: 'Stone Masonry, Basalt & Indent Repairs',
    discipline: 'Historic Masonry & Tuckpointing',
    description: 'Specialist stonemasonry conservation addressing salt damp, spalling bluestone, and deteriorating sandstone. We execute carved indent replacements matching original geological quarry sources.',
    techniques: [
      'Carved limestone and bluestone indent masonry',
      'Burra Charter compliant lime-putty repointing',
      'Desalination poulticing and sacrificial renders',
      'Structural crack stitch pinning and Helifix anchors'
    ],
    referenceProject: 'Herald & Weekly Times Heritage Facade',
    projectSlug: 'herald-and-weekly-times',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg',
    imageAlt: 'Herald & Weekly Times heritage stone facade restoration in Melbourne CBD'
  },
  {
    title: 'Specialist Slate Roofing & Lead Flashing',
    discipline: 'Roofing & Rainwater Infrastructure',
    description: 'Full roof envelope remediation utilizing authentic Welsh Penrhyn slates, hand-beaten Code 5 & Code 6 lead flashings, and bespoke copper box gutters to preserve historic water-shedding profiles.',
    techniques: [
      'Hand-dressed imported natural Welsh slate',
      'Hand-bossed Code 5 and 6 sheet lead flashings',
      'Heritage copper downpipes and decorative rainheads',
      'Breathable underlay and concealed ventilation pathways'
    ],
    referenceProject: 'Medley Hall & University of Melbourne',
    projectSlug: 'medley',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg',
    imageAlt: 'Intricate heritage slate roofing and timber eaves restoration'
  },
  {
    title: 'Historic Joinery & Structural Timber Framing',
    discipline: 'Artisan Carpentry & Fenestration',
    description: 'Restoration of double-hung sash windows, heritage timber panelling, and timber trusses using seasoned Australian hardwoods and traditional mortise-and-tenon craftsmanship.',
    techniques: [
      'Spiral balance and counterweight sash calibration',
      'Dutchman timber splice repairs to decayed sections',
      'Custom profiles matched to original 19th-century mouldings',
      'Modern draught sealing concealed within historic joinery'
    ],
    referenceProject: 'Pentridge Prison & 196 Flinders Street',
    projectSlug: '196-flinders-street',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg',
    imageAlt: 'On-site craftsman executing precision timber structural framing'
  }
];

const MILESTONES = [
  {
    year: '2010',
    title: 'Establishment in Collingwood',
    badge: 'Inception',
    description: 'Founded by Martin Beuth with a core commitment to transparent commercial delivery, technical craftsmanship, and direct director site oversight across Victoria.'
  },
  {
    year: '2015',
    title: 'Commercial Builder Unlimited (CCBL 63789)',
    badge: 'VBA Accreditation',
    description: 'Secured unrestricted commercial builder registration from the Victorian Building Authority, scaling head-contractor capabilities across institutional and education sectors.'
  },
  {
    year: '2019',
    title: 'Triple ISO Management Certification',
    badge: 'Governance',
    description: 'Formally accredited across ISO 9001 (Quality), ISO 14001 (Environmental), and ISO 45001 (Occupational Health & Safety) systems, establishing tier-one operational rigor.'
  },
  {
    year: '2022',
    title: 'Civic & Landmark Heritage Focus',
    badge: 'Expansion',
    description: 'Appointed as lead head contractor on landmark civic and cultural conservation commissions including Fitzroy Town Hall and University of Melbourne heritage precincts.'
  },
  {
    year: 'Present',
    title: '95% Returning Clients & $10M Scale',
    badge: 'Stewardship',
    description: 'Now delivering complex commercial, educational, and heritage projects across Melbourne, recognized for peerless craftsmanship and reliable program execution.'
  }
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activeCraftIndex, setActiveCraftIndex] = useState<number>(0);
  const activeCraft = HERITAGE_CRAFTS[activeCraftIndex];

  return (
    <div className="w-full pt-28 pb-20 md:pb-28 bg-[#F7F5F0] text-[#1F1E1B]">
      {/* 1. HERO SECTION: Architectural Title, Heritage Badges & Key Metrics */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-14 md:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-12 border-b border-[#E3DED4]">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#5C6353]"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#5C6353] font-mono">
                Company Profile & Practice
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1F1E1B] leading-[1.05] tracking-tight">
              Master craftsmanship, technical precision, and enduring architectural partnerships since 2010.
            </h1>

            <p className="text-lg sm:text-xl text-[#544F46] font-light leading-relaxed max-w-3xl">
              Ivy Constructions is an established commercial head contractor headquartered in Collingwood, Melbourne. We specialize in complex heritage conservation, live-environment educational upgrades, and commercial refurbishments across Victoria.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="bg-[#FAF8F5] border border-[#E3DED4] p-6 space-y-3.5 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                <span className="text-[11px] uppercase tracking-wider text-[#7A7469] font-mono">Founded</span>
                <span className="text-xs font-semibold text-[#1F1E1B]">2010 • Collingwood, VIC</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                <span className="text-[11px] uppercase tracking-wider text-[#7A7469] font-mono">VBA Registration</span>
                <span className="text-xs font-semibold text-[#1F1E1B] font-mono">CCBL 63789 (Unlimited)</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                <span className="text-[11px] uppercase tracking-wider text-[#7A7469] font-mono">Project Scale</span>
                <span className="text-xs font-semibold text-[#1F1E1B]">$500,000 – $10 Million</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                <span className="text-[11px] uppercase tracking-wider text-[#7A7469] font-mono">Client Retention</span>
                <span className="text-xs font-semibold text-[#4A5445]">95% Repeat Clientele</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] uppercase tracking-wider text-[#7A7469] font-mono">Accreditation</span>
                <span className="text-xs font-semibold text-[#1F1E1B]">Triple ISO Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISUAL COMPOSITION: 60% Visual High-Impact Architectural Gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Large Focal Photograph: Fitzroy Town Hall */}
          <div className="lg:col-span-8 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[480px] overflow-hidden bg-[#141412] border border-[#E3DED4] shadow-sm group">
            <img
              src="https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg"
              alt="Fitzroy Town Hall heritage ceiling and timber assembly chamber restoration by Ivy Constructions"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 filter contrast-[1.03]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/85 via-[#141412]/20 to-transparent" />
            
            <div className="absolute top-5 left-5">
              <span className="px-3 py-1 bg-black/60 backdrop-blur-xs text-[10px] uppercase font-mono tracking-widest text-[#EFECE6] border border-white/20">
                Civic Benchmark • City of Yarra
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div className="space-y-1 max-w-xl">
                <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#FAF8F5]">
                  Fitzroy Town Hall Assembly Chamber
                </h3>
                <p className="text-xs sm:text-sm text-[#D8D2C6] font-light leading-relaxed">
                  Precision conservation of historic lath-and-plaster coffered ceiling, delicate rosette stabilization, and concealed structural steel reinforcement.
                </p>
              </div>
              <div className="text-xs font-mono text-[#D8D2C6] shrink-0 border-l border-white/30 pl-3">
                <span>Completed 2023</span>
                <span className="block text-[10px] text-[#A8A193]">Burra Charter Verified</span>
              </div>
            </div>
          </div>

          {/* Supporting Asymmetrical Frames: CBD Facade + Certified Governance */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Upper Frame: Herald & Weekly Times */}
            <div className="relative h-56 sm:h-64 lg:h-52 overflow-hidden bg-[#141412] border border-[#E3DED4] shadow-xs group shrink-0">
              <img
                src="https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg"
                alt="Herald & Weekly Times heritage stone restoration in Melbourne CBD"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/85 via-[#141412]/30 to-transparent" />
              <div className="absolute top-3.5 left-3.5">
                <span className="px-2.5 py-0.5 bg-black/60 text-[9px] font-mono tracking-widest uppercase text-[#D8D2C6] border border-white/20">
                  Melbourne CBD
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h4 className="font-editorial text-lg text-[#FAF8F5]">
                  Herald & Weekly Times Facade
                </h4>
                <p className="text-[11px] text-[#C4BEB1] font-light">
                  Carved stonework, lead flashings, and structural masonry remediation.
                </p>
              </div>
            </div>

            {/* Lower Frame: VBA Accreditation & Technical Rigor */}
            <div className="flex-1 bg-[#FAF8F5] border border-[#E3DED4] p-6 flex flex-col justify-between space-y-4 shadow-xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469]">
                    Builder Accreditation
                  </span>
                  <span className="px-2 py-0.5 bg-[#EFECE6] text-[10px] font-mono text-[#4A5445] font-semibold border border-[#DFD9CD]">
                    Unlimited
                  </span>
                </div>
                <h4 className="font-editorial text-2xl font-light text-[#1F1E1B]">
                  VBA CCBL 63789
                </h4>
                <p className="text-xs text-[#544F46] font-light leading-relaxed">
                  Unrestricted commercial builder registration granted by the Victorian Building Authority, permitting head contractor delivery across multi-story commercial and heritage properties.
                </p>
              </div>

              <div className="pt-3 border-t border-[#EAE5D9] flex items-center justify-between text-[11px] font-mono text-[#544F46]">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4A5445]" />
                  <span>Triple ISO 9001 / 14001 / 45001</span>
                </span>
                <span className="text-[#7A7469]">VIC Registered</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE STORYTELLING SECTION: History, Values & Direct Director Delivery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#5C6353]"></span>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353] font-mono">
                The Ivy Story
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-light text-[#1F1E1B] leading-[1.12]">
              A progressive contractor founded on transparency, direct access, and master craft.
            </h2>

            <div className="p-7 bg-[#FAF8F5] border border-[#E3DED4] space-y-3.5 relative">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
                Founding Philosophy
              </span>
              <blockquote className="font-editorial text-lg sm:text-xl text-[#2E2C27] leading-relaxed italic font-light">
                "We set out to create a construction company where clients and architects deal directly with practicing directors on site — where cost models are open-book and complex heritage structures are treated with the precision they deserve."
              </blockquote>
              <div className="pt-3 flex items-center justify-between text-xs font-mono text-[#544F46] border-t border-[#EAE5D9]">
                <span className="font-semibold text-[#1F1E1B]">Martin Beuth</span>
                <span className="text-[#7A7469]">Managing Director</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="p-5 bg-[#FAF8F5] border border-[#E3DED4] space-y-1">
                <span className="font-editorial text-3xl sm:text-4xl font-light text-[#1F1E1B] block">150+</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A7469]">Completed Projects</span>
              </div>
              <div className="p-5 bg-[#FAF8F5] border border-[#E3DED4] space-y-1">
                <span className="font-editorial text-3xl sm:text-4xl font-light text-[#4A5445] block">95%</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A7469]">Repeat Clients</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base text-[#4A463E] font-light leading-relaxed">
            <p>
              Ivy Constructions was established in 2010 in <strong>Collingwood, Melbourne</strong>. Drawing upon a rigorous background in commercial estimating, structural engineering, and artisan building traditions, Managing Director Martin Beuth envisioned an agile head contractor that discarded the impersonal bureaucracy of large corporate construction firms.
            </p>
            <p>
              Over the subsequent decade and a half, Ivy Constructions has evolved into one of Victoria's most trusted building partners for sensitive, high-risk environments. Our team specializes in projects where failure is simply not an option: functioning tertiary campuses with continuous lecture schedules, public council chambers, and state-heritage landmarks governed by Heritage Victoria and the Burra Charter.
            </p>
            <p>
              Rather than an adversarial, transaction-driven process, our operational philosophy centers on <strong>Early Contractor Involvement (ECI)</strong>. By engaging with client stakeholders, architects, and heritage consultants during schematic design, we resolve buildability challenges, formulate non-destructive access methodologies, and provide transparent open-book cost models before construction documents are finalized.
            </p>
            <p>
              Today, Ivy Constructions manages project scopes up to $10 million in contract value. Our unblemished occupational health and safety record, registered commercial builder status, and integrated Triple ISO management systems reflect an enduring commitment to elevating Victoria's built environment.
            </p>

            {/* In-Text Photographic Craft Frame */}
            <div className="relative aspect-16/8 overflow-hidden bg-[#141412] border border-[#E3DED4] mt-6 shadow-xs">
              <img
                src="https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg"
                alt="On-site structural joinery and traditional timber craftsmanship"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#D8D2C6]">
                  On-Site Craft & Structural Joinery
                </span>
                <span className="text-[10px] font-mono text-[#A8A193]">
                  Collingwood Practice
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEDICATED HERITAGE RESTORATION SECTION: Deep-Dive Craftsmanship Showcase */}
      <section className="py-20 md:py-28 bg-[#EFECE6] border-y border-[#E3DED4] mb-20 md:mb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12 md:mb-16 space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#5C6353]"></span>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353] font-mono">
                Heritage Restoration Mastery
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-[#1F1E1B] leading-[1.12]">
              Preserving cultural integrity with scientific conservation and traditional trades.
            </h2>
            <p className="text-sm sm:text-base text-[#544F46] font-light leading-relaxed">
              Every heritage commission demands profound respect for historic material fabric, statutory compliance under the Burra Charter, and surgical execution. Explore our specialized in-house heritage capabilities.
            </p>
          </div>

          {/* Interactive Heritage Craft Studio / Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Craft Navigation Tabs */}
            <div className="lg:col-span-4 space-y-2">
              {HERITAGE_CRAFTS.map((craft, idx) => {
                const isSelected = activeCraftIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveCraftIndex(idx)}
                    className={`w-full text-left p-4.5 border transition-all duration-200 cursor-pointer rounded-xs flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#FAF8F5] border-[#1F1E1B] shadow-xs'
                        : 'bg-[#FAF8F5]/60 border-[#E3DED4] hover:bg-[#FAF8F5] hover:border-[#8C867A]'
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
                        Trade 0{idx + 1}
                      </span>
                      <h3 className={`font-editorial text-lg leading-snug transition-colors ${
                        isSelected ? 'text-[#1F1E1B] font-semibold' : 'text-[#544F46]'
                      }`}>
                        {craft.title}
                      </h3>
                      <span className="text-xs text-[#7A7469] block font-mono">
                        {craft.discipline}
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${
                      isSelected ? 'text-[#1F1E1B] translate-x-1' : 'text-[#A8A193]'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Right: Rich Visual Showcase of Selected Heritage Craft */}
            <div className="lg:col-span-8 bg-[#FAF8F5] border border-[#E3DED4] p-6 sm:p-8 shadow-xs space-y-6">
              <div className="relative aspect-16/10 overflow-hidden bg-[#141412] border border-[#E3DED4]">
                <img
                  key={activeCraft.image}
                  src={activeCraft.image}
                  alt={activeCraft.imageAlt}
                  className="w-full h-full object-cover animate-in fade-in duration-300 filter contrast-[1.03]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-[#141412]/85 via-[#141412]/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-white">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#D8D2C6] block">
                      Authentic Project Case Reference
                    </span>
                    <span className="font-editorial text-base sm:text-xl text-[#FAF8F5]">
                      {activeCraft.referenceProject}
                    </span>
                  </div>
                  <button
                    onClick={() => onNavigate('projects', activeCraft.projectSlug)}
                    className="self-start sm:self-auto px-3 py-1.5 bg-white/25 hover:bg-white text-white hover:text-black text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer backdrop-blur-md rounded-xs border border-white/20"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="border-b border-[#EAE5D9] pb-3">
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#1F1E1B]">
                    {activeCraft.title}
                  </h3>
                  <p className="text-xs text-[#5C6353] font-mono uppercase tracking-wider mt-0.5">
                    {activeCraft.discipline}
                  </p>
                </div>

                <p className="text-sm text-[#544F46] font-light leading-relaxed">
                  {activeCraft.description}
                </p>

                <div className="pt-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A7469] block mb-2.5">
                    Preservation Techniques & Standards:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeCraft.techniques.map((tech, i) => (
                      <div key={i} className="p-2.5 bg-[#EFECE6] border border-[#E3DED4] text-xs text-[#3E3A33] flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5C6353] shrink-0 mt-0.5" />
                        <span className="leading-snug">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL PHILOSOPHY: The 4 Strategic Delivery Pillars */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <SectionHeading
          eyebrow="Delivery Principles"
          title="The Four Strategic Pillars of Ivy"
          subtitle="A disciplined operational methodology that underpins every project from initial feasibility to handover."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {WHY_IVY_PILLARS.map((pillar, idx) => (
            <div 
              key={idx} 
              className="bg-[#FAF8F5] border border-[#E3DED4] p-8 sm:p-10 space-y-5 shadow-xs flex flex-col justify-between hover:border-[#1F1E1B] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-3">
                  <span className="font-mono text-xs font-semibold text-[#7A7469] tracking-wider">
                    PILLAR 0{idx + 1}
                  </span>
                  {pillar.metric && (
                    <span className="px-2.5 py-1 bg-[#EFECE6] text-xs font-mono font-semibold text-[#1F1E1B] border border-[#D8D2C6]">
                      {pillar.metric} {pillar.metricLabel && `• ${pillar.metricLabel}`}
                    </span>
                  )}
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1F1E1B]">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#544F46] font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EAE5D9] flex items-center gap-2 text-xs font-mono text-[#5C6353]">
                <CheckCircle2 className="w-4 h-4 text-[#5C6353]" />
                <span>Verified Delivery Standard</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. MEASURED GROWTH & MILESTONES TIMELINE */}
      <section className="py-20 md:py-24 bg-[#FAF8F5] border-y border-[#E3DED4] mb-20 md:mb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Milestones"
            title="Fifteen Years of Measured Growth"
            subtitle="Built brick by brick on client relationships, craft reputation, and unblemished safety."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {MILESTONES.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-[#FFFFFF] border border-[#E3DED4] p-6 space-y-4 shadow-xs flex flex-col justify-between hover:border-[#1F1E1B] transition-colors group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                    <span className="font-editorial text-3xl font-light text-[#1F1E1B]">
                      {item.year}
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#7A7469] px-2 py-0.5 bg-[#EFECE6]">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="font-editorial text-lg font-light text-[#1F1E1B] leading-snug">
                    {item.title}
                  </h4>

                  <p className="text-xs text-[#544F46] font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EAE5D9] text-[10px] font-mono text-[#7A7469]">
                  Stage 0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LEADERSHIP & DELIVERY PERSONNEL: TEXT-BASED EDITORIAL PRESENTATION (NO EMPLOYEE PHOTOS) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <div className="max-w-3xl mb-12 space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#5C6353]"></span>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353] font-mono">
              Leadership & Delivery Personnel
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-[#1F1E1B] leading-[1.12]">
            Practicing directors and construction managers on the ground.
          </h2>
          <p className="text-sm sm:text-base text-[#544F46] font-light leading-relaxed">
            Unlike distant contracting conglomerates, Ivy Constructions' directors maintain direct, daily involvement on site. Clients and consultants collaborate directly with seasoned decision-makers.
          </p>
        </div>

        {/* Directors Spotlight: Sophisticated Text-Based Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {TEAM_DATA.slice(0, 2).map((director, idx) => (
            <div
              key={director.id}
              className="bg-[#FAF8F5] border border-[#E3DED4] p-8 sm:p-10 flex flex-col justify-between shadow-xs hover:border-[#8C867A] transition-colors relative"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7A7469]">
                    DIRECTOR 0{idx + 1}
                  </span>
                  <span className="px-3 py-1 bg-[#EFECE6] text-[10px] font-mono uppercase tracking-wider text-[#363D33] border border-[#D8D2C6]">
                    {director.credentials || 'Ivy Executive'}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#1F1E1B]">
                    {director.name}
                  </h3>
                  <p className="text-xs uppercase tracking-wider text-[#4A5445] font-semibold mt-1 font-mono">
                    {director.role}
                  </p>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-[#4A463E] font-light leading-relaxed">
                  {director.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#EAE5D9] flex items-center justify-between text-[11px] font-mono text-[#7A7469]">
                <span>Senior Practice Oversight</span>
                <span className="text-[#363D33]">Melbourne Live Sites</span>
              </div>
            </div>
          ))}
        </div>

        {/* Project Delivery & Site Management Specialists */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAM_DATA.slice(2, 5).map((member, idx) => (
            <div
              key={member.id}
              className="bg-[#FAF8F5] border border-[#E3DED4] p-6 space-y-4 flex flex-col justify-between shadow-xs hover:border-[#8C867A] transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                  <span className="font-mono text-[11px] text-[#7A7469]">
                    DELIVERY 0{idx + 3}
                  </span>
                  <span className="text-[10px] font-mono text-[#4A5445]">
                    Ivy Team
                  </span>
                </div>

                <div>
                  <h4 className="font-editorial text-2xl text-[#1F1E1B]">
                    {member.name}
                  </h4>
                  <p className="text-xs uppercase tracking-wider text-[#4A5445] font-semibold font-mono mt-0.5">
                    {member.role}
                  </p>
                  {member.credentials && (
                    <p className="text-[11px] text-[#7A7469] font-mono mt-1">
                      {member.credentials}
                    </p>
                  )}
                </div>

                <p className="text-xs text-[#544F46] font-light leading-relaxed">
                  {member.bio[0]}
                </p>
              </div>

              <div className="pt-3 border-t border-[#EAE5D9] flex items-center justify-between text-[10px] font-mono text-[#7A7469]">
                <span>Active Project Execution</span>
                <span>Verified Personnel</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. GOVERNANCE: Triple ISO Management Systems */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <SectionHeading
          eyebrow="Compliance & Governance"
          title="Integrated Triple ISO Management Systems"
          subtitle="Operating under an externally audited integrated framework guaranteeing safety, zero-defect quality, and environmental stewardship."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COMPANY_INFO.certifications.map((cert, idx) => (
            <div key={idx} className="bg-[#FAF8F5] border border-[#E3DED4] p-8 space-y-5 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xs bg-[#EFECE6] border border-[#DFD9CD] flex items-center justify-center text-[#363D33]">
                  {idx === 0 ? <Award className="w-6 h-6" /> : idx === 1 ? <Leaf className="w-6 h-6" /> : <ShieldCheck className="w-6 h-6" />}
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
                    Certified Standard
                  </span>
                  <h3 className="font-editorial text-2xl font-light text-[#1F1E1B]">
                    {cert.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5445] font-mono">
                    {cert.code}
                  </p>
                </div>
                <p className="text-xs text-[#544F46] leading-relaxed font-light">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EAE5D9] text-[11px] font-mono text-[#7A7469] flex items-center justify-between">
                <span>Audited Annually</span>
                <span className="text-[#363D33] font-semibold">Active & Compliant</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CINEMATIC CALL TO ACTION: Architectural Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden bg-[#1F1E1B] text-[#F7F5F0] p-8 sm:p-14 md:p-16 border border-[#3A3833] shadow-lg">
          {/* Subtle architectural grid pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FAF8F5_1px,transparent_1px)] [background-size:24px_24px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-xs font-mono uppercase tracking-widest text-[#D8D2C6] border border-white/15">
                <MapPin className="w-3 h-3 text-[#8E997E]" />
                <span>Collingwood Headquarters • Victoria Wide Delivery</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight">
                Partner with a builder dedicated to architectural craft.
              </h2>

              <p className="text-sm sm:text-base text-[#C4BEB1] font-light leading-relaxed max-w-2xl">
                Our estimating and pre-construction teams welcome tender documentation, Early Contractor Involvement (ECI) consultations, and buildability reviews for your next commission.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-4 px-6 bg-white text-[#1F1E1B] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#EFECE6] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xs"
              >
                <span>Initiate Project Tender</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full py-3.5 px-6 bg-white/5 border border-white/20 text-white text-xs font-mono uppercase tracking-wider hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-3.5 h-3.5 text-[#8E997E]" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
