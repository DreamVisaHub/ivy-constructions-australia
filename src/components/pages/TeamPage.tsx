import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Users, 
  ShieldCheck, 
  Award, 
  Building2, 
  Landmark, 
  HardHat, 
  CheckCircle2, 
  FileText, 
  Phone, 
  Mail, 
  X, 
  Sparkles,
  ChevronRight,
  Briefcase,
  Layers
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { TEAM_DATA, COMPANY_INFO } from '../../data/siteData';
import { TeamMember } from '../../types';

interface TeamPageProps {
  onNavigate: (page: string) => void;
}

// Department grouping for team members
type Department = 'all' | 'executive' | 'management' | 'estimating' | 'site';

interface MemberDetailMetadata {
  id: string;
  department: Department;
  monogram: string;
  tenure: string;
  focusAreas: string[];
  notableProjects: string[];
  responsibilities: string[];
  quote?: string;
  architecturalTexture: string;
}

const TEAM_METADATA: Record<string, MemberDetailMetadata> = {
  'martin-beuth': {
    id: 'martin-beuth',
    department: 'executive',
    monogram: 'MB',
    tenure: 'Founder (2010)',
    focusAreas: [
      'Statutory Heritage Governance',
      'Early Contractor Involvement (ECI)',
      'High-Risk Live Environment Logistics',
      'Executive Commercial Client Advisory'
    ],
    notableProjects: [
      'Government House State Ballroom',
      'Elisabeth Murdoch Building (Univ of Melb)',
      'Fitzroy Town Hall Restoration'
    ],
    responsibilities: [
      'Overall company strategic vision & client contract governance',
      'Direct oversight of heritage conservation methodologies',
      'Lead estimating audits & risk mitigation pre-construction'
    ],
    quote: 'True craftsmanship in live environments requires complete transparency, personal accountability on site, and respecting the historical fabric of every building.',
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg'
  },
  'hugo-beresford': {
    id: 'hugo-beresford',
    department: 'executive',
    monogram: 'HB',
    tenure: 'With Ivy Since 2015',
    focusAreas: [
      'Complex Live-Site Delivery',
      'Commercial Contract Administration',
      'Multi-Tier Subcontractor Staging',
      'Critical Path Programme Certainty'
    ],
    notableProjects: [
      'Herald & Weekly Times Skyscraper Façade',
      '196 Flinders Street Gothic Revival Landmark',
      'Thomastown Commercial Infrastructure'
    ],
    responsibilities: [
      'Direct construction operations and critical-path programme controls',
      'Supervision of site management teams and trade subcontractor packages',
      'Resolution of structural engineering interfaces and latent conditions'
    ],
    quote: 'We don’t delegate site problems through layers of corporate management. As directors, we solve latent site conditions directly with architects and engineers.',
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02170-1024x767.jpg'
  },
  'skye-hartcher': {
    id: 'skye-hartcher',
    department: 'management',
    monogram: 'SH',
    tenure: 'Project Management Lead',
    focusAreas: [
      'Contract Administration & Procurement',
      'Statutory & ISO Compliance Auditing',
      'Campus & Institutional Stakeholder Liaison',
      'Cost Control & Financial Reporting'
    ],
    notableProjects: [
      'University of Melbourne Faculty Upgrades',
      'Commercial Workplace Fitouts & Refurbishments'
    ],
    responsibilities: [
      'End-to-end commercial contract administration and scope control',
      'Managing live building stakeholder notices and operational acoustic hoardings',
      'Rigorous quality control and trade certification sign-offs'
    ],
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/20190727_IvyConstructions_MelbourneUni-11-Edit-scaled.jpg'
  },
  'jeremy-birthisel': {
    id: 'jeremy-birthisel',
    department: 'management',
    monogram: 'JB',
    tenure: 'With Ivy Since 2021',
    focusAreas: [
      'Programme Coordination & Milestone Tracking',
      'Subcontractor Procurement & Onboarding',
      'Financial Tracking & Progress Valuations',
      'Site Health & Safety Documentation'
    ],
    notableProjects: [
      'Chemistry Building Façade Restoration',
      'Rippon Lea Estate Amenities Building'
    ],
    responsibilities: [
      'Daily site-to-office information flow and trade sequencing',
      'Subcontractor safety verification and SWMS management',
      'Material procurement schedules and long-lead item tracking'
    ],
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg'
  },
  'timothy-jurcic': {
    id: 'timothy-jurcic',
    department: 'management',
    monogram: 'TJ',
    tenure: 'Delivery Coordination',
    focusAreas: [
      'Heritage & Remedial Works Support',
      'Site Staging & Trade Logistics',
      'Daily Progress Tracking & Site Records',
      'Client Operational Interface'
    ],
    notableProjects: [
      'Specialist Victorian Heritage Restorations',
      'University Campus Remedial Packages'
    ],
    responsibilities: [
      'Coordinating on-site material deliveries and crane/hoist access',
      'Supporting Construction Director with trade inspection logs',
      'Ensuring daily site records match contract program milestones'
    ],
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg'
  },
  'stefan-paklovic': {
    id: 'stefan-paklovic',
    department: 'estimating',
    monogram: 'SP',
    tenure: 'Commercial Estimator',
    focusAreas: [
      'Detailed Trade Quantification & Take-Offs',
      'Buildability & Value Management',
      'ECI Pre-Construction Cost Planning',
      'Market Rate Benchmarking'
    ],
    notableProjects: [
      'Fixed-Price Tender Submissions ($500K–$10M)',
      'Early Contractor Involvement Feasibility Studies'
    ],
    responsibilities: [
      'Precision cost planning and package scope allocation',
      'Evaluating trade quotes to identify scope gaps or latent risks',
      'Providing clients with detailed open-book value engineering options'
    ],
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC00619-1-1024x604.jpg'
  },
  'lexie-sun': {
    id: 'lexie-sun',
    department: 'management',
    monogram: 'LS',
    tenure: 'Graduate Coordinator',
    focusAreas: [
      'Quality Assurance Compliance Records',
      'Procurement Pipeline Tracking',
      'Consultant RFI & Submittal Logistics',
      'O&M Manual Handover Assembly'
    ],
    notableProjects: [
      'Institutional Building Handover Packages',
      'Multi-Stage Asset Refurbishments'
    ],
    responsibilities: [
      'Maintaining digital project management platforms and drawing registers',
      'Managing RFIs between site teams, architects, and structural consultants',
      'Preparing defect-free handover documentation and statutory warranties'
    ],
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02773-1024x737.jpg'
  },
  'shane-kercheval': {
    id: 'shane-kercheval',
    department: 'site',
    monogram: 'SK',
    tenure: '10+ Years Construction Lead',
    focusAreas: [
      'Live-Site Supervision & Trade Marshalling',
      'Artisan Heritage Carpentry & Joinery',
      'Occupied Building Protection & Dust Sealing',
      'Emergency Response & Structural Shoring'
    ],
    notableProjects: [
      'University House Slate & Timber Framing',
      'Rippon Lea Architectural Glulam Assembly',
      'Active CBD Multi-Storey Refurbishments'
    ],
    responsibilities: [
      'Full daily on-site command of safety, trade inductions, and PPE',
      'Directing traditional trade artisans in delicate structural carpentry',
      'Zero-tolerance dust and acoustic containment in occupied buildings'
    ],
    architecturalTexture: 'https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg'
  }
};

export const TeamPage: React.FC<TeamPageProps> = ({ onNavigate }) => {
  const [activeDepartment, setActiveDepartment] = useState<Department>('all');
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const directors = TEAM_DATA.filter((m) => m.id === 'martin-beuth' || m.id === 'hugo-beresford');
  
  const filteredMembers = TEAM_DATA.filter((m) => {
    if (activeDepartment === 'all') return true;
    const meta = TEAM_METADATA[m.id];
    return meta?.department === activeDepartment;
  });

  return (
    <div className="w-full pt-28 pb-20 md:pb-28 bg-[#F7F5F0] text-[#1F1E1B]">
      
      {/* 1. ARCHITECTURAL HERO & METRIC CALLOUT */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-16 md:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-[#E3DED4]">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#5C6353]"></span>
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#5C6353] font-mono">
                Leadership & Project Delivery
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1F1E1B] leading-[1.05] tracking-tight">
              Direct director oversight on site. Zero corporate hand-off gaps.
            </h1>

            <p className="text-lg sm:text-xl text-[#544F46] font-light leading-relaxed max-w-3xl">
              Unlike volume contractors where executive leadership vanishes after contract signing, Ivy's directors and senior delivery specialists lead projects hands-on from ECI planning through to final defect-free handover.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className="bg-[#FAF8F5] border border-[#E3DED4] p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2">
                <span className="text-[11px] font-mono uppercase text-[#7A7469]">Leadership Model</span>
                <span className="text-xs font-semibold text-[#1F1E1B]">100% Director-Led</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2">
                <span className="text-[11px] font-mono uppercase text-[#7A7469]">Builder Registration</span>
                <span className="text-xs font-semibold text-[#1F1E1B] font-mono">VBA CCBL 63789</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-2">
                <span className="text-[11px] font-mono uppercase text-[#7A7469]">Management Systems</span>
                <span className="text-xs font-semibold text-[#4A5445]">Triple ISO Certified</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] font-mono uppercase text-[#7A7469]">Client Retention</span>
                <span className="text-xs font-semibold text-[#1F1E1B]">95% Returning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXECUTIVE DIRECTORS EDITORIAL SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#7A7469] block">
              Executive Governance
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1F1E1B] font-light">
              Executive Directors & Founders
            </h2>
          </div>
          <div className="text-xs font-mono text-[#5C6353] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Direct Access on Active Projects</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {directors.map((director, idx) => {
            const meta = TEAM_METADATA[director.id];
            return (
              <div
                key={director.id}
                className="bg-[#FAF8F5] border border-[#E3DED4] p-7 sm:p-9 flex flex-col justify-between shadow-xs hover:border-[#1F1E1B] transition-all duration-300 relative group"
              >
                <div className="space-y-6">
                  {/* Top Bar with Architectural Monogram Badge */}
                  <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xs bg-[#1F1E1B] text-[#FAF8F5] flex items-center justify-center font-mono font-bold text-sm tracking-wider shadow-xs">
                        {meta.monogram}
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7A7469] block">
                          DIRECTOR 0{idx + 1}
                        </span>
                        <span className="text-xs font-mono text-[#4A5445]">
                          {meta.tenure}
                        </span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 bg-white border border-[#D8D2C6] text-[10px] font-mono uppercase tracking-wider text-[#1F1E1B] shadow-2xs">
                      {director.credentials}
                    </span>
                  </div>

                  {/* Name & Title */}
                  <div>
                    <h3 className="font-editorial text-3xl sm:text-4xl text-[#1F1E1B] group-hover:text-[#4A5445] transition-colors">
                      {director.name}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#5C6353] font-semibold mt-1">
                      {director.role}
                    </p>
                  </div>

                  {/* Director Philosophy Quote */}
                  {meta.quote && (
                    <blockquote className="p-4 bg-white border-l-2 border-[#5C6353] text-xs sm:text-sm text-[#4A463E] italic font-light leading-relaxed">
                      "{meta.quote}"
                    </blockquote>
                  )}

                  {/* Biographical Narrative */}
                  <div className="space-y-3 text-xs sm:text-sm text-[#544F46] font-light leading-relaxed">
                    {director.bio.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>

                  {/* Core Specialization Pills */}
                  <div className="space-y-2 pt-2 border-t border-[#EAE5D9]">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
                      Leadership Directives:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {meta.focusAreas.slice(0, 4).map((area, aIdx) => (
                        <div key={aIdx} className="flex items-center gap-2 bg-white p-2 border border-[#E3DED4]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#4A5445] shrink-0" />
                          <span className="text-[11px] text-[#33302B] leading-tight">{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="pt-6 mt-6 border-t border-[#EAE5D9] flex items-center justify-between">
                  <button
                    onClick={() => setSelectedMember(director)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase font-mono tracking-wider text-[#1F1E1B] font-semibold hover:text-[#4A5445] cursor-pointer"
                  >
                    <span>View Complete Profile & Experience</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[11px] font-mono text-[#7A7469]">Melbourne, VIC</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. THE IVY DELIVERY ADVANTAGE (Director-Led vs Tier-1 Bureaucracy) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <div className="bg-[#FAF8F5] border border-[#E3DED4] p-8 sm:p-12 shadow-xs">
          <div className="max-w-3xl space-y-3 mb-10">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353] font-mono">
              The Ivy Operating Advantage
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1F1E1B] font-light">
              Why our director-led model outperforms standard commercial contractors.
            </h2>
            <p className="text-sm sm:text-base text-[#544F46] font-light leading-relaxed">
              In commercial construction, projects often suffer when estimating teams hand off tenders to junior site teams who have never seen the drawings. At Ivy, leadership remains actively embedded in every milestone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-[#E3DED4] space-y-3">
              <div className="w-8 h-8 rounded-full bg-[#EFECE6] text-[#4A5445] flex items-center justify-center font-mono text-xs font-bold">
                01
              </div>
              <h3 className="font-editorial text-xl text-[#1F1E1B]">
                Zero Hand-Off Information Loss
              </h3>
              <p className="text-xs text-[#544F46] leading-relaxed font-light">
                The director who conducts your ECI buildability review and signs your contract is on site weekly, ensuring every original architectural nuance is realized.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E3DED4] space-y-3">
              <div className="w-8 h-8 rounded-full bg-[#EFECE6] text-[#4A5445] flex items-center justify-center font-mono text-xs font-bold">
                02
              </div>
              <h3 className="font-editorial text-xl text-[#1F1E1B]">
                Immediate Latent Risk Resolution
              </h3>
              <p className="text-xs text-[#544F46] leading-relaxed font-light">
                When historical surprises or structural anomalies emerge behind render, our directors authorize on-site engineering solutions without weeks of corporate delays.
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E3DED4] space-y-3">
              <div className="w-8 h-8 rounded-full bg-[#EFECE6] text-[#4A5445] flex items-center justify-center font-mono text-xs font-bold">
                03
              </div>
              <h3 className="font-editorial text-xl text-[#1F1E1B]">
                Direct Commercial Accountability
              </h3>
              <p className="text-xs text-[#544F46] leading-relaxed font-light">
                Architects, heritage consultants, and superintendents have direct mobile access to company ownership, guaranteeing transparent variations and open-book clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPREHENSIVE DELIVERY PERSONNEL DIRECTORY (Filterable Grid) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 md:mb-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E3DED4] pb-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353] font-mono">
              Operational Roster
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1F1E1B] font-light mt-1">
              Delivery Personnel & Estimating Team
            </h2>
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Personnel', count: TEAM_DATA.length },
              { id: 'executive', label: 'Directors', count: 2 },
              { id: 'management', label: 'Project Management', count: 4 },
              { id: 'estimating', label: 'Estimating', count: 1 },
              { id: 'site', label: 'Site Craft', count: 1 },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveDepartment(tab.id as Department)}
                className={`px-3 py-1.5 text-xs font-mono tracking-wider transition-all duration-200 cursor-pointer rounded-xs border ${
                  activeDepartment === tab.id
                    ? 'bg-[#1F1E1B] text-white border-[#1F1E1B]'
                    : 'bg-white text-[#544F46] border-[#E3DED4] hover:border-[#1F1E1B]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1.5 opacity-60 text-[10px]">({tab.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Personnel Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member, idx) => {
            const meta: MemberDetailMetadata = TEAM_METADATA[member.id] || {
              id: member.id,
              department: 'management',
              monogram: member.name.split(' ').map(n => n[0]).join(''),
              tenure: 'Ivy Delivery Team',
              focusAreas: ['Commercial Project Delivery'],
              notableProjects: ['Victorian Commercial Commissions'],
              responsibilities: ['Live site coordination & project delivery'],
              architecturalTexture: ''
            };

            return (
              <div
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="bg-[#FAF8F5] border border-[#E3DED4] p-7 flex flex-col justify-between shadow-xs hover:border-[#1F1E1B] hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="space-y-5">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-[#EAE5D9] pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xs bg-[#1F1E1B] text-[#FAF8F5] flex items-center justify-center font-mono font-bold text-xs tracking-wider shadow-2xs group-hover:bg-[#4A5445] transition-colors">
                        {meta.monogram}
                      </div>
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#7A7469] block">
                          ROSTER REF
                        </span>
                        <span className="text-[11px] font-mono text-[#5C6353]">
                          {meta.tenure}
                        </span>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 bg-white border border-[#D8D2C6] text-[9px] font-mono uppercase tracking-wider text-[#4A5445]">
                      Verified Specialist
                    </span>
                  </div>

                  {/* Name & Role */}
                  <div>
                    <h3 className="font-editorial text-2xl text-[#1F1E1B] group-hover:text-[#4A5445] transition-colors leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-[#5C6353] font-semibold mt-0.5">
                      {member.role}
                    </p>
                    {member.credentials && (
                      <p className="text-[11px] text-[#7A7469] font-mono mt-1">
                        {member.credentials}
                      </p>
                    )}
                  </div>

                  {/* Biography Snippet */}
                  <div className="space-y-2 text-xs text-[#544F46] font-light leading-relaxed line-clamp-3">
                    <p>{member.bio[0]}</p>
                  </div>

                  {/* Focus Area Badges */}
                  <div className="pt-3 border-t border-[#EAE5D9] space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
                      Core Specialisms:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {meta.focusAreas.slice(0, 2).map((fa, fIdx) => (
                        <span
                          key={fIdx}
                          className="px-2 py-0.5 bg-white border border-[#E3DED4] text-[10px] text-[#3E3A33] font-mono"
                        >
                          {fa}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 mt-5 border-t border-[#EAE5D9] flex items-center justify-between text-xs font-mono text-[#1F1E1B] group-hover:text-[#4A5445]">
                  <span>Explore Experience</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. LIVE SITE STANDARDS & WORKFORCE ACCREDITATIONS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20">
        <div className="border-t border-[#E3DED4] pt-14">
          <SectionHeading
            eyebrow="Compliance & Safety"
            title="Rigorous Site Accreditations & Subcontractor Vetting"
            subtitle="Every member of the Ivy Constructions delivery network undergoes comprehensive background and safety verification."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="p-6 bg-[#FAF8F5] border border-[#E3DED4] space-y-3">
              <div className="w-9 h-9 rounded-xs bg-[#EFECE6] flex items-center justify-center text-[#4A5445]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-editorial text-xl text-[#1F1E1B]">
                Triple ISO Certification
              </h4>
              <p className="text-xs text-[#544F46] font-light leading-relaxed">
                Full compliance with ISO 45001 (OH&S), ISO 14001 (Environmental), and ISO 9001 (Quality Assurance) systems.
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] border border-[#E3DED4] space-y-3">
              <div className="w-9 h-9 rounded-xs bg-[#EFECE6] flex items-center justify-center text-[#4A5445]">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-editorial text-xl text-[#1F1E1B]">
                VBA CCBL 63789
              </h4>
              <p className="text-xs text-[#544F46] font-light leading-relaxed">
                Registered Commercial Builder Unlimited category, authorizing structural delivery up to $10M contracts.
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] border border-[#E3DED4] space-y-3">
              <div className="w-9 h-9 rounded-xs bg-[#EFECE6] flex items-center justify-center text-[#4A5445]">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-editorial text-xl text-[#1F1E1B]">
                WWCC Campus Clearance
              </h4>
              <p className="text-xs text-[#544F46] font-light leading-relaxed">
                100% verified Working With Children Checks across all personnel deployed to active university and school sites.
              </p>
            </div>

            <div className="p-6 bg-[#FAF8F5] border border-[#E3DED4] space-y-3">
              <div className="w-9 h-9 rounded-xs bg-[#EFECE6] flex items-center justify-center text-[#4A5445]">
                <Landmark className="w-5 h-5" />
              </div>
              <h4 className="font-editorial text-xl text-[#1F1E1B]">
                Burra Charter Discipline
              </h4>
              <p className="text-xs text-[#544F46] font-light leading-relaxed">
                Adherence to Australia ICOMOS protocols for sensitive heritage conservation and non-destructive methodologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION: TENDER CONSULTATION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden bg-[#1F1E1B] text-[#F7F5F0] p-8 sm:p-14 md:p-16 border border-[#3A3833] shadow-lg">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-xs font-mono uppercase tracking-widest text-[#D8D2C6] border border-white/15">
                <Users className="w-3.5 h-3.5 text-[#8E997E]" />
                <span>Direct Executive Advisory</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-white leading-tight">
                Consult directly with Martin Beuth or Hugo Beresford on your upcoming project.
              </h2>

              <p className="text-sm sm:text-base text-[#C4BEB1] font-light leading-relaxed max-w-2xl">
                Whether you need early buildability advisory under an ECI model or tender pricing for commercial and heritage works, our leadership team is available for prompt review.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 w-full">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-4 px-6 bg-white text-[#1F1E1B] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#EFECE6] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-xs"
              >
                <span>Book Leadership Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full py-3.5 px-6 bg-white/5 border border-white/20 text-white text-xs font-mono uppercase tracking-wider hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#8E997E]" />
                <span>Direct: {COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DETAILED INTERACTIVE TEAM MEMBER MODAL */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="bg-[#FAF8F5] border border-[#E3DED4] text-[#1F1E1B] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-[#EFECE6] text-[#7A7469] hover:text-[#1F1E1B] transition-colors cursor-pointer"
              aria-label="Close profile modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            {(() => {
              const meta: MemberDetailMetadata = TEAM_METADATA[selectedMember.id] || {
                id: selectedMember.id,
                department: 'management',
                monogram: selectedMember.name.split(' ').map(n => n[0]).join(''),
                tenure: 'Ivy Delivery Team',
                focusAreas: ['Commercial Construction'],
                notableProjects: ['Victorian Commissions'],
                responsibilities: ['Live site coordination'],
                architecturalTexture: ''
              };

              return (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 border-b border-[#EAE5D9] pb-5 pr-8">
                    <div className="w-14 h-14 rounded-xs bg-[#1F1E1B] text-[#FAF8F5] flex items-center justify-center font-mono font-bold text-lg tracking-wider shadow-sm">
                      {meta.monogram}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
                        {meta.tenure} • Victorian Commercial Delivery
                      </span>
                      <h3 className="font-editorial text-3xl sm:text-4xl text-[#1F1E1B] font-light">
                        {selectedMember.name}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-[#5C6353] font-semibold">
                        {selectedMember.role}
                      </p>
                    </div>
                  </div>

                  {/* Credentials pill */}
                  {selectedMember.credentials && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#D8D2C6] text-xs font-mono text-[#33302B]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#4A5445]" />
                      <span>{selectedMember.credentials}</span>
                    </div>
                  )}

                  {/* Quote if director */}
                  {meta.quote && (
                    <blockquote className="p-4 bg-white border-l-2 border-[#5C6353] text-xs sm:text-sm text-[#4A463E] italic font-light leading-relaxed">
                      "{meta.quote}"
                    </blockquote>
                  )}

                  {/* Biographical Story */}
                  <div className="space-y-3 text-xs sm:text-sm text-[#544F46] font-light leading-relaxed border-t border-[#EAE5D9] pt-4">
                    <h4 className="font-editorial text-lg text-[#1F1E1B] font-light">
                      Professional Background
                    </h4>
                    {selectedMember.bio.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Key Responsibilities */}
                  {meta.responsibilities && (
                    <div className="space-y-2 border-t border-[#EAE5D9] pt-4">
                      <h4 className="font-editorial text-lg text-[#1F1E1B] font-light">
                        Core On-Site Responsibilities
                      </h4>
                      <div className="space-y-2">
                        {meta.responsibilities.map((resp, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2 text-xs text-[#4A463E]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#4A5445] shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Notable Projects Track Record */}
                  {meta.notableProjects && (
                    <div className="space-y-2 border-t border-[#EAE5D9] pt-4">
                      <h4 className="font-editorial text-lg text-[#1F1E1B] font-light">
                        Representative Commission Delivery
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {meta.notableProjects.map((proj, pIdx) => (
                          <div key={pIdx} className="p-2.5 bg-white border border-[#E3DED4] text-xs font-mono text-[#33302B] flex items-center gap-2">
                            <Building2 className="w-3 h-3 text-[#4A5445] shrink-0" />
                            <span className="truncate">{proj}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Modal CTA */}
                  <div className="pt-5 border-t border-[#EAE5D9] flex flex-col sm:flex-row items-center justify-between gap-3">
                    <button
                      onClick={() => {
                        setSelectedMember(null);
                        onNavigate('contact');
                      }}
                      className="w-full sm:w-auto py-3 px-6 bg-[#1F1E1B] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#38352F] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs rounded-xs"
                    >
                      <span>Engage {selectedMember.name.split(' ')[0]} for Tender</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] font-mono text-[#7A7469]">
                      Collingwood Head Office
                    </span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
