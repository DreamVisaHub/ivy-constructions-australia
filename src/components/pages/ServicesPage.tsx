import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  CheckCircle2, 
  ShieldCheck, 
  Landmark, 
  Building2, 
  GraduationCap, 
  Hammer, 
  Layers, 
  Eye, 
  FileText, 
  HardHat, 
  Sparkles,
  PhoneCall,
  MapPin,
  Clock,
  Compass
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { SERVICES_DATA, PROJECTS_DATA, COMPANY_INFO } from '../../data/siteData';
import { Project } from '../../types';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
  onSelectProject: (project: Project) => void;
}

interface ServiceGalleryDetail {
  id: string;
  heroImage: string;
  heroCaption: string;
  heroTag: string;
  vignetteImages: {
    url: string;
    caption: string;
    subtext: string;
  }[];
  tradeHighlights: {
    title: string;
    description: string;
    standard: string;
  }[];
}

const SERVICE_GALLERIES: Record<string, ServiceGalleryDetail> = {
  heritage: {
    id: 'heritage',
    heroImage: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg',
    heroCaption: 'Fitzroy Town Hall Assembly Chamber & Historic Plaster Vaulting',
    heroTag: 'Burra Charter & Heritage Victoria Compliant',
    vignetteImages: [
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg',
        caption: 'Herald & Weekly Times Facade',
        subtext: 'Carved sandstone indent & Helifix structural pinning'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg',
        caption: 'Welsh Slate & Copper Flashings',
        subtext: 'Traditional lead valleys, gutters & ornamental eaves'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg',
        caption: 'Artisan Joinery Framing',
        subtext: 'Hardwood sash balancing & traditional mortise joinery'
      }
    ],
    tradeHighlights: [
      {
        title: 'Westox RAP Ceiling Stabilization',
        description: 'Micro-anchor suspension systems securing historic fibrous plaster without disturbing ornamental finishes.',
        standard: 'Non-Destructive Conservation'
      },
      {
        title: 'Hand-Carved Stone Indent Masonry',
        description: 'Precision quarry-matching and traditional lime-putty repointing for bluestone, sandstone, and limestone.',
        standard: 'Traditional Stonemasonry'
      },
      {
        title: 'Welsh Penrhyn Slate Roofing',
        description: 'Authentic imported Welsh natural slate with hand-bossed Code 5 and Code 6 sheet lead flashings.',
        standard: 'Statutory Heritage Roofing'
      }
    ]
  },
  refurbishment: {
    id: 'refurbishment',
    heroImage: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02170-1024x767.jpg',
    heroCaption: '196 Flinders Street Modern Architectural Timber Refurbishment',
    heroTag: 'Live Commercial Environment Delivery',
    vignetteImages: [
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/20190727_IvyConstructions_MelbourneUni-11-Edit-scaled.jpg',
        caption: 'University of Melbourne Scaffold Precinct',
        subtext: 'Active campus access staging and dust/noise barrier isolation'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02690-1024x683.jpg',
        caption: 'Elisabeth Murdoch Collegiate Facility',
        subtext: 'Acoustic architectural ceiling baffles & custom timber millwork'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02130-1024x683.jpg',
        caption: '162 Collins Street Building Envelope',
        subtext: 'Structural crack injection, waterproofing membranes & lintels'
      }
    ],
    tradeHighlights: [
      {
        title: 'Live Site Acoustic & Dust Containment',
        description: 'Certified negative pressure hoardings and programmed quiet hours ensuring zero occupant disruptions.',
        standard: 'ISO 45001 OH&S Systems'
      },
      {
        title: 'Structural Remediation & Carbon Fiber Reinforcement',
        description: 'Sub-floor underpinning, epoxy structural crack injection, and CFRP composite column strengthening.',
        standard: 'Structural Engineering'
      },
      {
        title: 'Building Envelope Water Ingress Sealing',
        description: 'Torch-on and liquid polyurethane membranes, drainage screeds, and thermal bridging remediation.',
        standard: 'Defect-Free Waterproofing'
      }
    ]
  },
  construction: {
    id: 'construction',
    heroImage: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/Thomastown-5-1024x768.jpg',
    heroCaption: 'Thomastown Modern Civic Pavilion & Commercial Infrastructure',
    heroTag: 'VBA CCBL 63789 Unlimited Commercial Scope',
    vignetteImages: [
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg',
        caption: 'Architectural Glulam & Heavy Timber',
        subtext: 'Precision shop drawings, bespoke steel connectors & framing'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2022/10/DSC02366-1024x683.jpg',
        caption: 'Pentridge Prison Structural Conversion',
        subtext: 'Heavy basalt core drilling, steel portal frames & modern services'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02170-1024x767.jpg',
        caption: 'Collingwood Commercial Workplace Fitout',
        subtext: 'Exposed structural concrete, services reticulation & joinery'
      }
    ],
    tradeHighlights: [
      {
        title: 'Turnkey Commercial Head Contracting',
        description: 'Fixed-price delivery from excavation and civil stormwater to architectural finishes up to $10M.',
        standard: 'Commercial Unlimited'
      },
      {
        title: 'Bespoke Architectural Millwork & Glulam',
        description: 'Direct collaboration with premier joinery workshops for timber structures and integrated feature elements.',
        standard: 'Architectural Joinery'
      },
      {
        title: 'Civil & Services Integration',
        description: 'Micro-boring, stormwater detention tanks, substation upgrades, and BCA compliant accessibility.',
        standard: 'Civil & BCA Compliance'
      }
    ]
  },
  contractor: {
    id: 'contractor',
    heroImage: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg',
    heroCaption: 'Herald & Weekly Times CBD Head Contracting Delivery',
    heroTag: 'Early Contractor Involvement & Value Management',
    vignetteImages: [
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/20190727_IvyConstructions_MelbourneUni-11-Edit-scaled.jpg',
        caption: 'Melbourne University Program Sequencing',
        subtext: 'Critical path scheduling, staging logistics & stakeholder review'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg',
        caption: 'Fitzroy Civic Staging Handover',
        subtext: 'Transparent open-book trade procurement and quality auditing'
      },
      {
        url: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg',
        caption: 'Director On-Site Coordination',
        subtext: 'Direct site leadership from Martin Beuth and senior managers'
      }
    ],
    tradeHighlights: [
      {
        title: 'Early Contractor Involvement (ECI)',
        description: 'Engaging during schematic design to conduct buildability studies, material lead-time analysis, and cost modeling.',
        standard: 'Pre-Construction Advisory'
      },
      {
        title: 'Open-Book Trade Tendering',
        description: 'Complete transparency in subcontractor selection, trade market testing, and value engineering options.',
        standard: 'Ethical Cost Modeling'
      },
      {
        title: 'Guaranteed Program Discipline',
        description: 'Dedicated senior management oversight ensuring milestones are achieved with zero liquidated damages.',
        standard: 'Critical Path Control'
      }
    ]
  }
};

const EXECUTION_STEPS = [
  {
    step: '01',
    title: 'ECI & Buildability Modeling',
    tag: 'Pre-Construction',
    description: 'Collaborative analysis of architectural drawings, identifying structural risks, testing material procurement leads, and establishing transparent cost budgets.',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg'
  },
  {
    step: '02',
    title: 'Statutory & Heritage Permits',
    tag: 'Compliance',
    description: 'Liaison with Heritage Victoria, local councils, and building surveyors to secure approvals, non-destructive methodologies, and Burra Charter compliance.',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg'
  },
  {
    step: '03',
    title: 'Live-Site ISO Staging',
    tag: 'Execution',
    description: 'Deployment of certified hoardings, dust extraction, acoustic isolation, and traffic management plans to maintain safe, active building operations.',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/20190727_IvyConstructions_MelbourneUni-11-Edit-scaled.jpg'
  },
  {
    step: '04',
    title: 'Artisan Delivery & Handover',
    tag: 'Commissioning',
    description: 'Defect-free completion verified by independent consultants, complete O&M documentation, compliance certificates, and 12-month defect liability care.',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02170-1024x767.jpg'
  }
];

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onSelectProject }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES_DATA[0].id);

  const scrollToService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const element = document.getElementById(`service-detail-${serviceId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full pt-28 pb-20 md:pb-28 bg-[#F7F5F0] text-[#1F1E1B]">
      {/* 1. VISUAL EDITORIAL HERO: Panorama Header with Discipline Metrics */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-14 md:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#E3DED4]">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#5C6353]"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#5C6353] font-mono">
                Commercial Capabilities & Disciplines
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1F1E1B] leading-[1.05] tracking-tight">
              Master architectural craft, engineered for complex live environments.
            </h1>

            <p className="text-lg sm:text-xl text-[#544F46] font-light leading-relaxed max-w-3xl">
              From fixed-price commercial head contracting and Early Contractor Involvement (ECI) to sensitive heritage conservation and live-site educational upgrades, Ivy Constructions delivers every commission with uncompromised precision.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="bg-[#FAF8F5] border border-[#E3DED4] p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A7469]">Builder License</span>
                <span className="text-xs font-semibold text-[#1F1E1B] font-mono">VBA CCBL 63789</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A7469]">Project Capacity</span>
                <span className="text-xs font-semibold text-[#1F1E1B]">$500K – $10 Million</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A7469]">Management Systems</span>
                <span className="text-xs font-semibold text-[#4A5445]">Triple ISO Certified</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#7A7469]">Repeat Clientele</span>
                <span className="text-xs font-semibold text-[#1F1E1B]">95% Returning</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. VISUAL 4-PANEL PANORAMA: Click-to-Jump Interactive Visual Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {SERVICES_DATA.map((service, idx) => {
            const gallery = SERVICE_GALLERIES[service.id] || SERVICE_GALLERIES.heritage;
            const isSelected = selectedServiceId === service.id;

            return (
              <div
                key={service.id}
                onClick={() => scrollToService(service.id)}
                className={`relative aspect-4/3 overflow-hidden border transition-all duration-300 group cursor-pointer shadow-xs ${
                  isSelected ? 'border-[#1F1E1B] ring-2 ring-[#1F1E1B]' : 'border-[#E3DED4] hover:border-[#1F1E1B]'
                }`}
              >
                <img
                  src={gallery.heroImage}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter contrast-[1.03]"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/90 via-[#141412]/40 to-transparent" />
                
                <div className="absolute top-3 left-3 flex items-center justify-between right-3">
                  <span className="px-2 py-0.5 bg-black/60 backdrop-blur-xs text-[9px] font-mono uppercase tracking-widest text-[#D8D2C6] border border-white/20">
                    Discipline 0{idx + 1}
                  </span>
                  <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                  <h3 className="font-editorial text-lg sm:text-xl font-light leading-snug text-[#FAF8F5] group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[11px] text-[#C4BEB1] line-clamp-1 font-light">
                    {gallery.heroCaption}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. DETAILED VISUAL SERVICE SHOWCASES */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-24 md:space-y-32">
        {SERVICES_DATA.map((service, index) => {
          const gallery = SERVICE_GALLERIES[service.id] || SERVICE_GALLERIES.heritage;
          
          // Filter related real projects with image assets
          const relatedProjects = PROJECTS_DATA.filter((p) => {
            if (service.id === 'heritage') return p.category === 'Heritage Restoration';
            if (service.id === 'refurbishment') return p.category === 'Refurbishment & Remediation' || p.category === 'Display Suites & Interiors' || p.id === 'elisabeth-murdoch';
            if (service.id === 'construction') return p.category === 'Commercial Construction';
            return true;
          }).slice(0, 3);

          return (
            <div
              key={service.id}
              id={`service-detail-${service.id}`}
              className="border-t-2 border-[#1F1E1B] pt-14 md:pt-20 scroll-mt-28"
            >
              {/* Service Headline Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10 md:mb-14">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 bg-[#EFECE6] border border-[#D8D2C6] text-xs font-mono font-bold text-[#1F1E1B]">
                      DISCIPLINE 0{index + 1}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] font-mono text-[#7A7469]">
                      Melbourne Head Contractor
                    </span>
                  </div>

                  <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#1F1E1B] leading-[1.08]">
                    {service.title}
                  </h2>

                  <p className="font-editorial text-xl sm:text-2xl italic text-[#4A5445] font-light">
                    "{service.tagline}"
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
                  <button
                    onClick={() => onNavigate('contact')}
                    className="w-full py-3.5 px-6 bg-[#1F1E1B] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#38352F] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs rounded-xs"
                  >
                    <span>Tender Inquiry for {service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="text-[11px] font-mono text-[#7A7469] flex items-center justify-center sm:justify-start lg:justify-end gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#4A5445]" />
                    <span>Fixed Price & ECI Contracts Available</span>
                  </div>
                </div>
              </div>

              {/* Multi-Image Architectural Showcase: Large Hero + 3 Craft Vignettes */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
                {/* Large Panoramic Photograph */}
                <div className="lg:col-span-8 relative aspect-16/10 overflow-hidden bg-[#141412] border border-[#E3DED4] shadow-sm group">
                  <img
                    src={gallery.heroImage}
                    alt={gallery.heroCaption}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 filter contrast-[1.03]"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/85 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-xs text-[10px] uppercase font-mono tracking-widest text-[#FAF8F5] border border-white/20">
                      {gallery.heroTag}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest font-mono text-[#C4BEB1] block">
                        Primary Reference Project
                      </span>
                      <h4 className="font-editorial text-2xl sm:text-3xl font-light text-[#FAF8F5]">
                        {gallery.heroCaption}
                      </h4>
                    </div>
                    <span className="text-xs font-mono text-[#C4BEB1] shrink-0">
                      Victoria Certified
                    </span>
                  </div>
                </div>

                {/* 3 Supporting Detail Craft Vignettes */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                  {gallery.vignetteImages.map((vignette, vIdx) => (
                    <div
                      key={vIdx}
                      className="relative h-28 sm:h-32 lg:h-[calc(33.333%-11px)] overflow-hidden bg-[#141412] border border-[#E3DED4] shadow-xs group"
                    >
                      <img
                        src={vignette.url}
                        alt={vignette.caption}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/90 via-[#141412]/40 to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 text-white">
                        <span className="text-xs font-editorial font-light text-[#FAF8F5] block leading-snug">
                          {vignette.caption}
                        </span>
                        <span className="text-[10px] text-[#C4BEB1] font-mono block line-clamp-1">
                          {vignette.subtext}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Narrative Description & Trade Highlight Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
                {/* Narrative Left */}
                <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-[#4A463E] font-light leading-relaxed">
                  <h3 className="font-editorial text-2xl text-[#1F1E1B] font-light">
                    Operational Scope & Approach
                  </h3>
                  {service.description.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}

                  {/* Capabilities List */}
                  <div className="pt-4 border-t border-[#EAE5D9] space-y-2.5">
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#1F1E1B] font-mono block">
                      Core Technical Capabilities:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#3E3A33]">
                      {service.capabilities.map((cap, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2 bg-[#FAF8F5] p-2.5 border border-[#E3DED4]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#4A5445] shrink-0 mt-0.5" />
                          <span className="leading-snug">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Technical Trade Disciplines Right */}
                <div className="lg:col-span-6 space-y-4">
                  <h3 className="font-editorial text-2xl text-[#1F1E1B] font-light">
                    Specialized Delivery Standards
                  </h3>
                  <div className="space-y-3">
                    {gallery.tradeHighlights.map((th, thIdx) => (
                      <div
                        key={thIdx}
                        className="p-5 bg-[#FAF8F5] border border-[#E3DED4] space-y-2 shadow-xs hover:border-[#1F1E1B] transition-colors"
                      >
                        <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2">
                          <h4 className="font-editorial text-lg text-[#1F1E1B]">
                            {th.title}
                          </h4>
                          <span className="px-2 py-0.5 bg-[#EFECE6] text-[10px] font-mono text-[#4A5445] border border-[#D8D2C6]">
                            {th.standard}
                          </span>
                        </div>
                        <p className="text-xs text-[#544F46] font-light leading-relaxed">
                          {th.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Representative Projects Visual Cards (With Direct Project Modal Triggers) */}
              <div className="bg-[#FAF8F5] border border-[#E3DED4] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#EAE5D9] pb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
                      Built Portfolio Evidence
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1F1E1B]">
                      Representative Works in {service.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => onNavigate('projects')}
                    className="text-xs uppercase font-mono tracking-wider text-[#4A5445] hover:text-[#1F1E1B] font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View All Portfolio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => onSelectProject(proj)}
                      className="bg-white border border-[#E3DED4] overflow-hidden group cursor-pointer shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative aspect-16/10 overflow-hidden bg-[#141412]">
                          <img
                            src={proj.heroImage}
                            alt={proj.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg";
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/80 via-transparent to-transparent" />
                          <div className="absolute top-2.5 left-2.5">
                            <span className="px-2 py-0.5 bg-black/60 backdrop-blur-xs text-[9px] font-mono uppercase text-[#FAF8F5] border border-white/20">
                              {proj.category}
                            </span>
                          </div>
                          <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white flex items-center justify-between">
                            <span className="text-[10px] font-mono text-[#D8D2C6]">
                              {proj.location}
                            </span>
                            <span className="text-[10px] font-mono text-[#8E997E]">
                              {proj.client}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 space-y-2">
                          <h4 className="font-editorial text-xl font-light text-[#1F1E1B] group-hover:text-[#4A5445] transition-colors leading-snug">
                            {proj.title}
                          </h4>
                          <p className="text-xs text-[#544F46] font-light line-clamp-2 leading-relaxed">
                            {proj.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="p-5 pt-0">
                        <div className="pt-3 border-t border-[#EAE5D9] flex items-center justify-between text-xs font-mono text-[#1F1E1B] group-hover:text-[#4A5445]">
                          <span>Explore Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 4. VISUAL METHODOLOGY: 4-Step Photographic Execution Process */}
      <section className="py-20 md:py-28 bg-[#FAF8F5] border-y border-[#E3DED4] my-24 md:my-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Delivery Protocol"
            title="The Ivy Commercial Delivery Methodology"
            subtitle="From initial schematic buildability assessment to certified handover, every phase is backed by Triple ISO systems and director oversight."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {EXECUTION_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E3DED4] overflow-hidden shadow-xs flex flex-col justify-between group hover:border-[#1F1E1B] transition-colors"
              >
                <div>
                  <div className="relative aspect-16/10 overflow-hidden bg-[#141412]">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-black/70 text-[10px] font-mono text-white uppercase tracking-wider border border-white/20">
                      Step {step.step} • {step.tag}
                    </span>
                  </div>

                  <div className="p-6 space-y-2.5">
                    <h4 className="font-editorial text-xl font-light text-[#1F1E1B]">
                      {step.title}
                    </h4>
                    <p className="text-xs text-[#544F46] font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-3 border-t border-[#EAE5D9] flex items-center gap-1.5 text-[11px] font-mono text-[#4A5445]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>ISO Certified Protocol</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CINEMATIC ECI CONSULTATION CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden bg-[#1F1E1B] text-[#F7F5F0] p-8 sm:p-14 md:p-16 border border-[#3A3833] shadow-lg">
          {/* Architectural Dot Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FAF8F5_1px,transparent_1px)] [background-size:24px_24px]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-xs font-mono uppercase tracking-widest text-[#D8D2C6] border border-white/15">
                <ShieldCheck className="w-3.5 h-3.5 text-[#8E997E]" />
                <span>Value Engineering & Risk Mitigation</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight">
                Partner with Ivy under an Early Contractor Involvement (ECI) framework.
              </h2>

              <p className="text-sm sm:text-base text-[#C4BEB1] font-light leading-relaxed max-w-2xl">
                Commencing collaboration during concept design allows our senior estimating team to resolve buildability bottlenecks, identify latent structural conditions, and secure trade cost certainty before tenders close.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-4 px-6 bg-white text-[#1F1E1B] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#EFECE6] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xs"
              >
                <span>Request ECI Consultation</span>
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
