import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ShieldCheck, 
  Award, 
  Leaf, 
  CheckCircle2, 
  FileText, 
  Clock, 
  HardHat, 
  Layers, 
  Building2, 
  Calendar, 
  ClipboardCheck, 
  ChevronRight,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { COMPANY_INFO } from '../../data/siteData';

interface ApproachPageProps {
  onNavigate: (page: string) => void;
}

interface DetailedStage {
  step: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  keyAction: string;
  metric: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  deliverables: string[];
  caseNote: string;
}

const APPROACH_DETAILED_STAGES: DetailedStage[] = [
  {
    step: '01',
    title: 'Consultation & ECI Advisory',
    subtitle: 'Alignment & Feasibility Scoping',
    category: 'Initial Feasibility',
    description: 'During early consultation, we collaborate closely with clients, architects, and project managers to establish buildability parameters, assess site constraints, and provide realistic cost planning before documentation is frozen.',
    keyAction: 'Value Management & Buildability Review',
    metric: '15%',
    metricLabel: 'Average cost optimization identified in ECI',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02170-1024x767.jpg',
    imageAlt: 'Architectural consultation and buildability review meeting space',
    highlights: [
      'Early Contractor Involvement (ECI) formal agreements',
      'Preliminary structural & heritage feasibility reviews',
      'Identification of long-lead procurement risks',
      'Cost planning & value engineering workshops'
    ],
    deliverables: [
      'Constructability Assessment',
      'Value Management Schedule',
      'Preliminary Project Staging Strategy'
    ],
    caseNote: 'By engaging during sketch design, architects and clients gain direct access to our specialist trade subcontractors, enabling constructive buildability alternatives without sacrificing design integrity.'
  },
  {
    step: '02',
    title: 'Transparent Quotation & Cost Modeling',
    subtitle: 'Open-Book Budget Certainty',
    category: 'Commercial Scoping',
    description: 'Led by our senior commercial estimating team, our tender submissions and proposals are fully itemized, open-book, and realistic. We anticipate live-site complexities upfront rather than through surprise variations.',
    keyAction: 'Detailed Scope & Cost Breakdown',
    metric: '100%',
    metricLabel: 'Itemized trade transparency',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02690-1024x683.jpg',
    imageAlt: 'Detailed structural survey and scoping for heritage refurbishment',
    highlights: [
      'Detailed trade-by-trade bill of quantities',
      'Comprehensive milestone construction timeline',
      'Subcontractor market benchmarking',
      'Contract options: Fixed Lump Sum or GMP agreements'
    ],
    deliverables: [
      'Itemized Scope of Works Schedule',
      'Resource-Loaded Milestone Program',
      'Risk Allocation & Mitigation Register'
    ],
    caseNote: 'Our quotations break down material supply, labour rates, specialist heritage conservation trades, and safety provisions so clients can make confident, informed financial decisions.'
  },
  {
    step: '03',
    title: 'Pre-Construction & Site Mobilization',
    subtitle: 'Permits, Procurement & Staging',
    category: 'Mobilization',
    description: 'Before breaking ground or establishing hoards, we secure all statutory building permits, finalize procurement of specialist materials, and choreograph site logistics to ensure a seamless transition into physical works.',
    keyAction: 'Permits, Procurement & Logistics Mobilization',
    metric: 'Zero Delay',
    metricLabel: 'Procurement locking prior to site commencement',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2022/10/Resize_HeraldSun-16-scaled.jpg',
    imageAlt: 'Heritage building mobilization, scaffolding, and pedestrian gantry setup',
    highlights: [
      'Heritage Victoria permit approvals and council liaison',
      'Subcontractor safety inductions and SWMS sign-offs',
      'Pedestrian protection gantries and hoarding engineering',
      'Advance procurement of stone, structural timber, and steel'
    ],
    deliverables: [
      'Site Management & Safety Plan (WHS)',
      'Pedestrian & Traffic Management Plan',
      'Subcontractor Procurement Matrix'
    ],
    caseNote: 'On sensitive urban and live educational sites, our meticulous staging maps ensure that emergency egress, occupant accessibility, and surrounding streetscapes remain completely uncompromised.'
  },
  {
    step: '04',
    title: 'Construction & Live-Site Execution',
    subtitle: 'Rigorous On-Site Supervision',
    category: 'Active Delivery',
    description: 'With a dedicated site manager, foreman, and project coordinator on every commission, we drive daily momentum under strict ISO-certified quality, safety, and environmental protocols.',
    keyAction: 'ISO Certified Program & Quality Management',
    metric: 'Zero LTI',
    metricLabel: 'Lost Time Injury record on live operational sites',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg',
    imageAlt: 'Craftsmen executing precision carpentry and structural framing on site',
    highlights: [
      'Full-time licensed supervision and daily trade pre-starts',
      'Weekly client, superintendent, and architect site meetings',
      'Dust containment, negative air pressure, and acoustic baffling',
      'Digital quality checksheets and milestone inspection sign-offs'
    ],
    deliverables: [
      'Weekly Progress Reports with Photographic Proof',
      '3-Week Rolling Lookahead Construction Schedules',
      'Quality Assurance (QA) Hold-Point Verifications'
    ],
    caseNote: 'Working in active operational environments—such as occupied university buildings or heritage municipal halls—we sequence noisy works around tenant operations, maintaining flawless decorum.'
  },
  {
    step: '05',
    title: 'Commissioning, Inspections & Handover',
    subtitle: 'Verification & Zero-Defects Delivery',
    category: 'Project Commissioning',
    description: 'Prior to practical completion, we conduct exhaustive multi-tier defect audits and coordinate all building surveyor inspections to ensure client satisfaction and instant occupancy readiness.',
    keyAction: 'Comprehensive Certification & Defect Inspections',
    metric: '100%',
    metricLabel: 'Occupancy compliance & certification sign-off',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg',
    imageAlt: 'Pristine completed heritage restoration hall handover',
    highlights: [
      'Pre-handover internal defect identification and rectification',
      'Services commissioning (HVAC, fire, electrical, hydraulic)',
      'Municipal building surveyor inspection and Occupancy Permit',
      'Comprehensive client walkthrough and systems demonstrations'
    ],
    deliverables: [
      'Occupancy Permit / Certificate of Final Inspection',
      'Consolidated Operations & Maintenance (O&M) Manuals',
      'Subcontractor & Material Warranties Dossier'
    ],
    caseNote: 'We believe handover should be a celebratory milestone. Our strict quality audit process aims for zero defects at practical completion, leaving clients with an exceptional finished asset.'
  },
  {
    step: '06',
    title: 'Post-Construction & 12-Month Stewardship',
    subtitle: 'Enduring Warranty Support & Partnership',
    category: 'Long-term Care',
    description: 'Our responsibility never concludes at final sign-off. We provide dedicated post-handover support throughout the 12-month Defects Liability Period, establishing enduring trust with our clients.',
    keyAction: '12-Month Support & Ongoing Client Care',
    metric: '95%',
    metricLabel: 'Repeat clientele engagement rate',
    image: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg',
    imageAlt: 'Completed Fitzroy Town Hall heritage landmark standing proud',
    highlights: [
      'Dedicated DLP manager for prompt service calls',
      'Proactive 6-month and 11-month post-handover site reviews',
      'Rapid maintenance response for operational adjustments',
      'Ongoing advisory for future building stages and upgrades'
    ],
    deliverables: [
      '12-Month Defects Liability Review Sign-off',
      'Final Retention Release Coordination',
      'Ongoing Facilities Advisory Support'
    ],
    caseNote: 'Over 95% of our projects stem from repeat clients and long-standing industry relationships. We stand firmly behind every build, ensuring lasting performance year after year.'
  }
];

export const ApproachPage: React.FC<ApproachPageProps> = ({ onNavigate }) => {
  const [activeStage, setActiveStage] = useState<string>('01');

  const scrollToStage = (step: string) => {
    setActiveStage(step);
    const el = document.getElementById(`stage-block-${step}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full pt-28 pb-20 md:pb-28 bg-[#F7F5F0] text-[#1F1E1B]">
      {/* 1. Header & Architectural Context */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-16 md:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#6E7364]"></span>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353]">
                Delivery Methodology & Governance
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1C1C1A] leading-[1.06] tracking-tight">
              Disciplined governance across every phase of project delivery.
            </h1>

            <p className="text-lg sm:text-xl text-[#4A4742] font-light leading-relaxed max-w-3xl">
              From early contractor involvement (ECI) and transparent cost modeling through live-environment staging, ISO-certified construction, and 12-month defects liability stewardship, our 6-stage protocol eliminates operational risk.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <div className="p-6 bg-[#FFFFFF] border border-[#E0D8C8] shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                <span className="text-xs uppercase tracking-wider text-[#736E65] font-mono">Governing Framework</span>
                <span className="text-xs font-semibold text-[#1C1C1A]">VBA CCBL 63789</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                <span className="text-xs uppercase tracking-wider text-[#736E65] font-mono">Standard Delivery</span>
                <span className="text-xs font-semibold text-[#1C1C1A]">6-Stage Protocol</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2.5">
                <span className="text-xs uppercase tracking-wider text-[#736E65] font-mono">Systems Standard</span>
                <span className="text-xs font-semibold text-[#3B4237]">Triple ISO Certified</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs uppercase tracking-wider text-[#736E65] font-mono">Client Retention</span>
                <span className="text-xs font-semibold text-[#1C1C1A]">95% Repeat Business</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hero Panoramic Visual Canvas */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-24">
        <div className="relative aspect-16/9 md:aspect-21/9 overflow-hidden bg-[#1C1C1A] border border-[#E0D8C8] shadow-md group">
          <img
            src="https://ivyconstructions.com.au/wp-content/uploads/2024/08/20190727_IvyConstructions_MelbourneUni-11-Edit-scaled.jpg"
            alt="Ivy Constructions live commercial delivery site and complex scaffolding staging"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/90 via-[#141412]/30 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 flex flex-col md:flex-row md:items-end justify-between gap-6 text-white">
            <div className="space-y-2 max-w-2xl">
              <span className="px-2.5 py-1 bg-white/15 backdrop-blur-md text-[10px] uppercase font-mono tracking-widest text-[#E8E2D5] border border-white/20 inline-block">
                On-Site Precision
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-light text-[#FBF9F5]">
                Complex Site Staging & Live Building Care
              </h2>
              <p className="text-xs sm:text-sm text-[#D0C7B7] font-light leading-relaxed">
                Whether working within operating tertiary campuses, busy Melbourne CBD precincts, or heritage municipal buildings, our strict staging protocols ensure uninterrupted tenant continuity.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => scrollToStage('01')}
                className="px-5 py-3 bg-[#FBF9F5] text-[#141412] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E8E0CE] transition-colors cursor-pointer"
              >
                View Delivery Stages
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stage Navigation Quick Tabs */}
      <section className="sticky top-18 z-30 bg-[#F7F5F0]/96 backdrop-blur-md border-y border-[#E3DED4] py-3.5 mb-16 shadow-2xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
            <span className="hidden xl:inline-block text-[11px] font-mono uppercase tracking-widest text-[#7A7469] shrink-0 pr-4 border-r border-[#E3DED4]">
              Methodology Stages:
            </span>
            <div className="flex items-center gap-2 sm:gap-3 w-full justify-between sm:justify-start">
              {APPROACH_DETAILED_STAGES.map((s) => (
                <button
                  key={s.step}
                  onClick={() => scrollToStage(s.step)}
                  className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 border ${
                    activeStage === s.step
                      ? 'bg-[#1C1C1A] text-white border-[#1C1C1A] shadow-xs'
                      : 'bg-white text-[#5C574F] border-[#E0D8C8] hover:border-[#8C867A] hover:text-[#1C1C1A]'
                  }`}
                >
                  <span className="font-bold">{s.step}</span>
                  <span className="hidden md:inline font-sans capitalize text-[11px]">{s.title.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. The 6 Stages Deep Dive with Large Architectural Imagery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-24 mb-28">
        {APPROACH_DETAILED_STAGES.map((stage, idx) => (
          <article
            key={stage.step}
            id={`stage-block-${stage.step}`}
            className="scroll-mt-36 bg-white border border-[#E0D8C8] shadow-xs overflow-hidden"
          >
            {/* Top Bar for Stage Identification */}
            <div className="px-6 py-4 bg-[#F5F2EA] border-b border-[#E0D8C8] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#1C1C1A] text-[#FBF9F5] flex items-center justify-center font-mono text-xs font-bold">
                  {stage.step}
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#736E65] block">
                    Phase {stage.step} of 06 • {stage.category}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#1C1C1A]">
                    {stage.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-white border border-[#E0D8C8] text-xs font-semibold text-[#5C6353] tracking-wide">
                  {stage.subtitle}
                </span>
              </div>
            </div>

            {/* Stage Body Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left Column: Image with Metric Card */}
              <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-full border-b lg:border-b-0 lg:border-r border-[#E0D8C8] overflow-hidden bg-[#1A1A18] group">
                <img
                  src={stage.image}
                  alt={stage.imageAlt}
                  className="w-full h-full object-cover min-h-[320px] lg:min-h-full transition-transform duration-700 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/85 via-transparent to-transparent pointer-events-none" />

                {/* Metric Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#141412]/85 backdrop-blur-md border border-white/15 text-white">
                  <span className="font-editorial text-2xl sm:text-3xl font-light text-[#E8E2D5] block leading-tight">
                    {stage.metric}
                  </span>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#A8A193] mt-0.5">
                    {stage.metricLabel}
                  </p>
                </div>
              </div>

              {/* Right Column: Detailed Narrative, Key Outputs & Case Study Note */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6 flex flex-col justify-between">
                <div className="space-y-5">
                  <p className="text-base sm:text-lg text-[#33302B] font-light leading-relaxed">
                    {stage.description}
                  </p>

                  {/* Highlights Grid */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#736E65]">
                      Key Activities & Controls
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {stage.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs text-[#4A4742]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#5C6353] shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables Box */}
                  <div className="p-4 bg-[#F7F4EE] border border-[#E5DFD2] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1C1A]">
                      <FileText className="w-4 h-4 text-[#5C6353]" />
                      <span className="uppercase tracking-wider font-mono text-[11px]">Primary Phase Deliverables</span>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {stage.deliverables.map((del, dIdx) => (
                        <span
                          key={dIdx}
                          className="px-2.5 py-1 bg-white border border-[#DDD6C7] text-[11px] text-[#3E3A33] font-mono tracking-tight"
                        >
                          {del}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Case Note */}
                  <div className="p-4 bg-white border-l-2 border-[#5C6353] border-y border-r border-[#E0D8C8] text-xs text-[#5C574F] leading-relaxed">
                    <strong className="text-[#1C1C1A] block font-semibold mb-1">On-Site Insight:</strong>
                    {stage.caseNote}
                  </div>
                </div>

                {/* Bottom Delivery Benchmark */}
                <div className="pt-4 border-t border-[#EAE5D9] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-[#736E65]">
                    <Clock className="w-4 h-4 text-[#5C6353]" />
                    <span className="font-mono uppercase tracking-wider text-[11px]">Benchmark:</span>
                    <span className="font-semibold text-[#1C1C1A]">{stage.keyAction}</span>
                  </div>

                  {idx < APPROACH_DETAILED_STAGES.length - 1 ? (
                    <button
                      onClick={() => scrollToStage(APPROACH_DETAILED_STAGES[idx + 1].step)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C6353] hover:text-[#1C1C1A] transition-colors cursor-pointer"
                    >
                      <span>Proceed to Stage {APPROACH_DETAILED_STAGES[idx + 1].step}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1C1A] hover:text-[#5C6353] transition-colors cursor-pointer"
                    >
                      <span>Initiate Your Project Discussion</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* 5. Strategic Tenets / Why Ivy's Approach Excels */}
      <section className="py-20 bg-[#F4EFE6] border-y border-[#E0D8C8] mb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Delivery Principles"
            title="What Sets Our Methodology Apart"
            subtitle="Commercial construction requires more than trade labour; it demands architectural sensitivity, rigorous subcontractor management, and absolute budget transparency."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-[#E0D8C8] p-6 space-y-4 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#EAEFE6] flex items-center justify-center text-[#3B4237]">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="font-editorial text-2xl font-light text-[#1C1C1A]">
                  Early Contractor Involvement (ECI)
                </h4>
                <p className="text-xs text-[#5C574F] leading-relaxed">
                  Engaging with our estimating and engineering directors during concept sketch design enables value management before drawings are locked, cutting weeks off tender timelines.
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353] block pt-2 border-t border-[#EAE5D9]">
                Upfront Cost Control
              </span>
            </div>

            <div className="bg-white border border-[#E0D8C8] p-6 space-y-4 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#EAEFE6] flex items-center justify-center text-[#3B4237]">
                  <Building2 className="w-5 h-5" />
                </div>
                <h4 className="font-editorial text-2xl font-light text-[#1C1C1A]">
                  Live-Environment Stewardship
                </h4>
                <p className="text-xs text-[#5C574F] leading-relaxed">
                  Specializing in occupied schools, active municipal halls, and live offices, we deploy acoustic dampening, dust containment, and out-of-hours coordination to ensure zero disruption.
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353] block pt-2 border-t border-[#EAE5D9]">
                Zero Disruption Focus
              </span>
            </div>

            <div className="bg-white border border-[#E0D8C8] p-6 space-y-4 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#EAEFE6] flex items-center justify-center text-[#3B4237]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-editorial text-2xl font-light text-[#1C1C1A]">
                  Heritage Victoria Compliance
                </h4>
                <p className="text-xs text-[#5C574F] leading-relaxed">
                  Deep familiarity with the Burra Charter, lime mortars, stone conservation, and statutory heritage permits ensures historical integrity is preserved without regulatory delays.
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353] block pt-2 border-t border-[#EAE5D9]">
                Statutory Heritage Certified
              </span>
            </div>

            <div className="bg-white border border-[#E0D8C8] p-6 space-y-4 shadow-xs flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#EAEFE6] flex items-center justify-center text-[#3B4237]">
                  <HardHat className="w-5 h-5" />
                </div>
                <h4 className="font-editorial text-2xl font-light text-[#1C1C1A]">
                  Director-Led Accountability
                </h4>
                <p className="text-xs text-[#5C574F] leading-relaxed">
                  Unlike bureaucratic tier-one contractors, Ivy’s company principals remain personally accessible throughout your build, attending site inspections and weekly superintendent meetings.
                </p>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353] block pt-2 border-t border-[#EAE5D9]">
                Hands-On Governance
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Certified Quality, Safety & Environmental Systems (Triple ISO) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-28">
        <div className="bg-[#1C1C1A] text-white p-8 sm:p-12 lg:p-16 border border-[#3A3732] shadow-xl relative overflow-hidden">
          {/* Background subtle architectural silhouette */}
          <div className="absolute right-0 bottom-0 top-0 w-1/2 opacity-15 pointer-events-none hidden lg:block">
            <img
              src="https://ivyconstructions.com.au/wp-content/uploads/2024/08/HB1-scaled.jpg"
              alt="Architectural structure"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="relative z-10 max-w-3xl space-y-6 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-xs uppercase font-mono tracking-widest text-[#D0C7B7]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8E997E]" />
              Independent International Auditing
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-[#FBF9F5] leading-tight">
              Triple ISO Certified Integrated Management System
            </h2>
            <p className="text-sm sm:text-base text-[#C4BEB1] font-light leading-relaxed">
              Our triple ISO certifications provide independent statutory verification that Ivy Constructions operates to the highest global benchmarks in occupational safety, quality assurance, and environmental responsibility.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#242421] border border-[#3D3A34] p-6 space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#8E997E]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-editorial text-2xl text-[#FBF9F5]">ISO 45001</h4>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E997E] font-mono">
                Occupational Health & Safety
              </p>
              <p className="text-xs text-[#A8A193] leading-relaxed">
                Zero-harm focus on live sites. Stringent Safe Work Method Statements (SWMS), daily pre-starts, hazardous material mitigation, and custom scaffolding containment.
              </p>
              <ul className="text-[11px] text-[#C4BEB1] space-y-1.5 pt-2 border-t border-[#33302B]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E997E]" />
                  <span>Daily live-site hazard audits</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E997E]" />
                  <span>Licensed asbestos & lead containment</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#242421] border border-[#3D3A34] p-6 space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#8E997E]">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-editorial text-2xl text-[#FBF9F5]">ISO 9001:2015</h4>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E997E] font-mono">
                Quality Management System
              </p>
              <p className="text-xs text-[#A8A193] leading-relaxed">
                Documented quality assurance records for all trade packages, structural steel certifications, waterproofing membrane warranties, and milestone hold-point sign-offs.
              </p>
              <ul className="text-[11px] text-[#C4BEB1] space-y-1.5 pt-2 border-t border-[#33302B]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E997E]" />
                  <span>Traceable material testing & compliance</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E997E]" />
                  <span>Pre-handover multi-tier defect audits</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#242421] border border-[#3D3A34] p-6 space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#8E997E]">
                <Leaf className="w-5 h-5" />
              </div>
              <h4 className="font-editorial text-2xl text-[#FBF9F5]">ISO 14001:2015</h4>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E997E] font-mono">
                Environmental Management
              </p>
              <p className="text-xs text-[#A8A193] leading-relaxed">
                Waste diversion from landfill, responsible demolition sorting, low-VOC coatings, water runoff protection, and respectful historical material salvage programs.
              </p>
              <ul className="text-[11px] text-[#C4BEB1] space-y-1.5 pt-2 border-t border-[#33302B]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E997E]" />
                  <span>Historical masonry recycling & salvage</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E997E]" />
                  <span>Stormwater & sediment filtration on site</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Action Banner: Consultation & Tender Inquiries */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="bg-[#2C342C] text-white p-8 sm:p-12 border border-[#3E4A3E] flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase font-mono tracking-widest text-[#C4BEB1]">
              Early Contractor Involvement
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-light text-[#FBF9F5]">
              Planning an upcoming commercial or heritage restoration project?
            </h3>
            <p className="text-xs sm:text-sm text-[#D0C7B7] font-light leading-relaxed">
              Involve our estimating and delivery team during your feasibility or sketch design phase to secure early cost certainty and buildability reviews.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-7 py-4 bg-[#FBF9F5] text-[#141412] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#E8E0CE] active:scale-[0.98] transition-all duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Consult Our Team</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="w-full sm:w-auto px-6 py-4 bg-transparent border border-white/30 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#8E997E]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

