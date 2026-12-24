import React, { useState, useEffect, useId } from 'react';
import {
  Search,
  CheckCircle2,
  Clock,
  Circle,
  Copy,
  Check,
  FileText,
  Briefcase,
  User,
  MapPin,
  Building2,
  ShieldCheck,
  Award,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  AlertCircle,
  Calendar,
  X,
  ChevronRight,
  Phone,
  Mail,
  Printer,
  Download,
  ExternalLink
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import {
  JOB_OPENINGS,
  SAMPLE_REFERENCES,
  lookupApplication,
  lookupApplicationSync,
  submitNewApplication,
  normalizeRef,
  extractReferenceFromInput
} from '../../data/careersData';
import { JobOpening, ApplicationRecord, ApplicationSubmission } from '../../types';

interface CareersPageProps {
  onNavigate: (page: string, projectSlug?: string) => void;
  initialRef?: string;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate, initialRef }) => {
  // Reference Lookup State - pre-populate default verified reference IVY-2025-4821 so reference data and head part are immediately visible!
  const defaultRef = initialRef || 'IVY-2025-4821';
  const [searchRef, setSearchRef] = useState<string>(defaultRef);
  const [activeApplication, setActiveApplication] = useState<ApplicationRecord | null>(() => {
    return lookupApplicationSync(defaultRef);
  });
  const [hasSearched, setHasSearched] = useState<boolean>(true);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);
  const [isLoadingReference, setIsLoadingReference] = useState<boolean>(false);

  // Job Filtering State
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedJobForModal, setSelectedJobForModal] = useState<JobOpening | null>(null);

  // Apply Modal State
  const [applyModalOpen, setApplyModalOpen] = useState<boolean>(false);
  const [applyRoleTitle, setApplyRoleTitle] = useState<string>('General Expression of Interest');
  const [applyFormData, setApplyFormData] = useState<ApplicationSubmission>({
    fullName: '',
    email: '',
    phone: '',
    positionApplied: '',
    yearsExperience: '5+ Years',
    vbaRegistration: '',
    portfolioUrl: '',
    coverLetter: ''
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedResult, setSubmittedResult] = useState<ApplicationRecord | null>(null);

  const searchInputId = useId();

  // Handle URL hash param if provided on mount (e.g., #careers?ref=IVY-2025-4821 or #careers?ref=YOUR_REFERENCE)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      const refMatch = hash.match(/ref=([A-Za-z0-9\-_]+)/i);
      if (refMatch && refMatch[1]) {
        executeLookup(refMatch[1]);
      } else if (initialRef) {
        executeLookup(initialRef);
      }
    }
  }, [initialRef]);

  const executeLookup = async (refToLookup: string) => {
    const sanitized = extractReferenceFromInput(refToLookup);
    if (!sanitized) {
      setSearchError('Please enter an application reference number.');
      setActiveApplication(null);
      setHasSearched(true);
      return;
    }

    setSearchRef(sanitized);
    setIsLoadingReference(true);
    setSearchError(null);

    try {
      const result = await lookupApplication(sanitized);
      setHasSearched(true);

      if (result) {
        setActiveApplication(result);
        setSearchError(null);
        // Smooth scroll to results if user initiated
        setTimeout(() => {
          const portalEl = document.getElementById('reference-result-card');
          if (portalEl) {
            portalEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 50);
      } else {
        // STRICT RULE: If invalid, strictly clear activeApplication so NO data or head is shown
        setActiveApplication(null);
        setSearchError(`No candidate or offer record found matching "${sanitized}". Candidate records and offer details are only displayed when a valid reference number is entered. Unrecognized codes will strictly display no data.`);
      }
    } catch (err) {
      console.error('Lookup failed', err);
      setActiveApplication(null);
      setSearchError('An unexpected error occurred while verifying the reference number. Please try again.');
    } finally {
      setIsLoadingReference(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeLookup(searchRef);
  };

  const handleSampleClick = (refCode: string) => {
    setSearchRef(refCode);
    executeLookup(refCode);
  };

  const handleCopyReference = (refCode: string) => {
    navigator.clipboard.writeText(refCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenApplyModal = (jobTitle: string) => {
    setApplyRoleTitle(jobTitle);
    setApplyFormData({
      fullName: '',
      email: '',
      phone: '',
      positionApplied: jobTitle,
      yearsExperience: '3-5 Years',
      vbaRegistration: '',
      portfolioUrl: '',
      coverLetter: ''
    });
    setSubmittedResult(null);
    setApplyModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newRec = submitNewApplication({
        ...applyFormData,
        positionApplied: applyRoleTitle
      });
      setIsSubmitting(false);
      setSubmittedResult(newRec);
      setActiveApplication(newRec);
      setSearchRef(newRec.referenceNo);
      setHasSearched(true);
      setSearchError(null);
    }, 650);
  };

  const filteredJobs = selectedDept === 'All'
    ? JOB_OPENINGS
    : JOB_OPENINGS.filter(j => j.department === selectedDept);

  const departments = ['All', 'Site Operations', 'Commercial & Estimating', 'Trades & Craft', 'Compliance & Safety'];

  const getStatusBadgeStyle = (status: ApplicationRecord['currentStatus']) => {
    switch (status) {
      case 'Offer Issued':
      case 'Onboarding In Progress':
        return 'bg-emerald-900/10 text-emerald-800 border-emerald-300 ring-emerald-500/20';
      case 'Panel Interview Scheduled':
        return 'bg-[#4A5445]/15 text-[#2C342C] border-[#7A856D] ring-[#4A5445]/20';
      case 'Technical & Portfolio Review':
        return 'bg-amber-900/10 text-amber-900 border-amber-300 ring-amber-500/20';
      case 'Initial Screening':
        return 'bg-blue-900/10 text-blue-900 border-blue-200 ring-blue-500/20';
      default:
        return 'bg-[#1C1C1A]/10 text-[#1C1C1A] border-[#D1CCC2] ring-black/10';
    }
  };

  return (
    <div className="w-full pt-24 sm:pt-28 pb-20 sm:pb-24 md:pb-32 bg-[#F7F5F0]">

      {/* 1. EDITORIAL HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 mb-12 sm:mb-16 md:mb-20">
        <div className="max-w-4xl space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 sm:gap-3">
            <span className="h-px w-6 sm:w-8 bg-[#6E7364]"></span>
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] font-semibold text-[#5C6353]">
              Careers & Culture • Victorian Head Contractor
            </span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1C1C1A] leading-[1.08] sm:leading-[1.06]">
            Build Victoria’s architectural legacy.
          </h1>

          <p className="text-base sm:text-xl text-[#4A4742] font-light leading-relaxed max-w-3xl">
            At Ivy Constructions Australia, we unite artisanal heritage craftsmanship with tier-one commercial engineering.
            We offer our team members direct director mentorship, complex landmark projects, and a workplace anchored in safety, stability, and mutual respect.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4">
            <a
              href="#status-tracker"
              className="px-5 sm:px-6 py-3 sm:py-3.5 bg-[#2C2A26] text-[#F7F5F0] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#433F39] transition-colors cursor-pointer shadow-xs inline-flex items-center justify-center gap-2 rounded-xs"
            >
              <span>Track Application Status</span>
              <Search className="w-3.5 h-3.5" />
            </a>

            <a
              href="#open-positions"
              className="px-5 sm:px-6 py-3 sm:py-3.5 bg-transparent border border-[#2C2A26] text-[#2C2A26] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#2C2A26] hover:text-[#F7F5F0] transition-all cursor-pointer inline-flex items-center justify-center gap-2 rounded-xs"
            >
              <span>View Open Roles ({JOB_OPENINGS.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => handleOpenApplyModal('General Expression of Interest')}
              className="px-5 sm:px-6 py-3 sm:py-3.5 bg-white border border-[#DDD7CC] text-[#4A463E] text-xs font-semibold uppercase tracking-[0.16em] hover:border-[#2C2A26] hover:text-[#1C1C1A] transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shadow-2xs rounded-xs"
            >
              <span>Express Interest</span>
              <Sparkles className="w-3.5 h-3.5 text-[#5E7A52]" />
            </button>
          </div>
        </div>

        {/* Quick Credentials / Trust Grid */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-[#E3DED4] grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
              Commercial Licensure
            </span>
            <p className="font-editorial text-lg sm:text-2xl font-light text-[#1C1C1A]">VBA CCBL 63789</p>
            <p className="text-[10px] sm:text-xs text-[#5C574F]">Commercial Builder Unlimited</p>
          </div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
              Safety Accreditation
            </span>
            <p className="font-editorial text-lg sm:text-2xl font-light text-[#1C1C1A]">Triple ISO Certified</p>
            <p className="text-[10px] sm:text-xs text-[#5C574F]">ISO 45001 • 9001 • 14001</p>
          </div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
              Practice Continuity
            </span>
            <p className="font-editorial text-lg sm:text-2xl font-light text-[#1C1C1A]">Established 2010</p>
            <p className="text-[10px] sm:text-xs text-[#5C574F]">15+ Years Head Contractor</p>
          </div>
          <div className="space-y-0.5 sm:space-y-1">
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#7A7469] block">
              Workplace Culture
            </span>
            <p className="font-editorial text-lg sm:text-2xl font-light text-[#1C1C1A]">Direct Mentorship</p>
            <p className="text-[10px] sm:text-xs text-[#5C574F]">Active Live-Site Directors</p>
          </div>
        </div>
      </section>

      {/* 2. DETERMINISTIC APPLICATION STATUS TRACKER PORTAL */}
      <section id="status-tracker" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-24 scroll-mt-28">
        <div className="bg-[#1C1C1A] text-[#FBF9F5] border border-[#33302B] p-4 sm:p-8 md:p-12 shadow-xl relative overflow-hidden rounded-xs">

          {/* Subtle architectural background watermark */}
          <div className="absolute right-0 top-0 translate-x-1/3 -translate-y-1/3 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-[#5E7A52]/10 blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-3 sm:space-y-4 mb-6 sm:mb-8">
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] font-mono text-[#A8B59B]">
              <ShieldCheck className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#8E997E] shrink-0" />
              <span>Official Candidate Reference Verification System</span>
            </div>

            <h2 className="font-editorial text-2xl sm:text-4xl md:text-5xl font-light text-white leading-tight">
              Track your application status.
            </h2>

            <p className="text-xs sm:text-base text-[#D4CEC3] font-light leading-relaxed">
              Ivy Constructions provides candidates with a transparent, real-time application tracking portal.
              Enter your unique Reference Number to inspect exact stage progress, documentation status, reviewer notes, and scheduled interview steps.
            </p>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mb-4">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative grow">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="w-4 h-4 text-[#8C867A]" />
                </div>
                <input
                  id={searchInputId}
                  type="text"
                  value={searchRef}
                  onChange={(e) => setSearchRef(e.target.value)}
                  placeholder="ENTER REF (e.g. IVY-2025-4821)"
                  className="w-full pl-10 pr-10 py-3 sm:py-3.5 bg-[#2B2925] border border-[#444038] text-white placeholder-[#8C867A] text-base sm:text-sm focus:outline-hidden focus:border-[#A8B59B] focus:ring-1 focus:ring-[#A8B59B] transition-colors uppercase font-mono tracking-wider rounded-xs"
                  autoComplete="off"
                />
                {searchRef && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchRef('');
                      setActiveApplication(null);
                      setHasSearched(false);
                      setSearchError(null);
                    }}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8C867A] hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                id="btn-track-application"
                disabled={isLoadingReference}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 bg-[#5E7A52] hover:bg-[#4E6843] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors shrink-0 flex items-center justify-center gap-2 cursor-pointer shadow-xs rounded-xs"
              >
                {isLoadingReference ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin text-white" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <span>Verify Record</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* Quick Test Verified Reference Chips */}
            <div className="mt-4 pt-3 border-t border-[#2A2823] space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <span className="text-[#8E997E] font-mono text-[10px] sm:text-[11px] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Verified references in register (tap to test validation):</span>
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono text-[#8C867A]">
                  Company ID:6aabd3f111de1498e3569ea8
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {SAMPLE_REFERENCES.map((sample) => (
                  <button
                    key={sample.ref}
                    type="button"
                    onClick={() => handleSampleClick(sample.ref)}
                    className="px-2.5 sm:px-3 py-1.5 bg-[#25231F] hover:bg-[#322F2A] border border-[#3E3A33] hover:border-[#8E997E] text-[10px] sm:text-[11px] font-mono text-[#D4CEC3] hover:text-white rounded-xs transition-colors cursor-pointer flex items-center gap-1.5 max-w-full"
                    title={`Click to verify ${sample.ref} (${sample.label})`}
                  >
                    <span className="text-[#8E997E] font-semibold truncate">{sample.ref}</span>
                    <span className="text-[#8C867A] hidden xs:inline">• {sample.label}</span>
                    <span className="text-[8px] sm:text-[9px] px-1 py-0.2 bg-[#1A1916] text-[#A8B59B] rounded-2xs shrink-0">
                      {sample.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </form>

          {/* Validation Rule Notice */}
          <div className="pt-2 pb-1 text-[11px] sm:text-xs text-[#A8A193] flex items-start sm:items-center gap-2 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5E7A52] shrink-0 mt-1 sm:mt-0" />
            <span>Strict Verification: Candidate records and offer details are only displayed when a valid reference number is entered. Unrecognized codes will strictly display no data.</span>
          </div>

          {/* ERROR / NOT FOUND STATE (Strictly NO data shown) */}
          {searchError && (
            <div className="mt-6 sm:mt-8 p-4 sm:p-7 bg-[#2B2121] border border-[#7A3F3F] text-[#F5D5D5] rounded-xs flex items-start gap-3 sm:gap-4 animate-in fade-in duration-200">
              <AlertCircle className="w-5 h-5 text-[#E67E7E] shrink-0 mt-0.5" />
              <div className="space-y-1.5 sm:space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider font-mono">
                    Reference Number Not Verified in Register
                  </h4>
                  <span className="px-2 py-0.5 bg-[#4A2525] text-[#F5B5B5] text-[9px] sm:text-[10px] font-mono uppercase tracking-widest rounded-2xs">
                    Access Denied
                  </span>
                </div>
                <p className="text-xs text-[#E8C2C2] leading-relaxed">{searchError}</p>
                <div className="pt-1 text-[10px] sm:text-[11px] text-[#D8A8A8] font-mono leading-relaxed border-t border-[#5A2D2D]/60 mt-2">
                  • Only verified candidate reference numbers issued by Ivy Constructions Australia or via the official offer registry can be accessed.<br />
                  • If you believe this is an error, please check the reference code format or contact our People & Culture team at <strong>careers@ivyconstructions.com.au</strong>.
                </div>
              </div>
            </div>
          )}

          {/* SUCCESS RESULT CARD: THE HEAD OF THE REFERENCE & ALL DETAILS */}
          {activeApplication && (
            <div id="reference-result-card" className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-[#33302B] space-y-6 sm:space-y-8 animate-in fade-in duration-300">

              {/* THE HEAD OF THE REFERENCE NUMBER (Executive Corporate Letterhead Banner) */}
              <div className="bg-[#181715] border-2 border-[#5E7A52] p-4 sm:p-7 md:p-10 rounded-xs shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-[#5E7A52]/10 rounded-full blur-3xl pointer-events-none" />

                {/* Visual "Head of Reference" Badge Header */}
                <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 pb-3 sm:pb-4 border-b border-[#2E2B25]">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#5E7A52]/25 border border-[#5E7A52]/60 text-[#B8C7AB] text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] font-semibold rounded-xs shadow-xs">
                    <ShieldCheck className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#8E997E] shrink-0" />
                    <span>HEAD OF THE REFERENCE NUMBER • VERIFIED RECORD DOSSIER</span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono text-[#8E997E] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span>Active Corporate Record Verified</span>
                  </div>
                </div>

                {/* 1. Official Corporate Letterhead Top Row */}
                <div className="pb-4 sm:pb-6 border-b border-[#2E2B25] flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#5E7A52] shrink-0" />
                      <span className="text-xs uppercase font-mono tracking-[0.2em] text-[#8E997E] font-bold">
                        Ivy Constructions Australia Pty Ltd
                      </span>
                    </div>
                    <p className="text-[10px] sm:text-[11px] text-[#A8A193] font-mono">
                      8–10 Dight Street, Collingwood VIC 3066 • Phone: (03) 9417 2200
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] font-mono text-[#8C867A]">
                    <span className="px-2 py-0.5 bg-[#25231F] border border-[#3E3A33] text-[#D4CEC3] rounded-2xs">
                      VBA CCBL 63789 (Commercial Builder Unlimited)
                    </span>
                    <span className="px-2 py-0.5 bg-[#25231F] border border-[#3E3A33] text-[#D4CEC3] rounded-2xs">
                      ABN 48 142 890 231
                    </span>
                    <span className="px-2 py-0.5 bg-[#25231F] border border-[#3E3A33] text-[#8E997E] rounded-2xs">
                      Triple ISO Certified (9001 • 14001 • 45001)
                    </span>
                  </div>
                </div>

                {/* 2. The Head of Reference Number: Prominent Identifier & Actions */}
                <div className="py-4 sm:py-6 border-b border-[#2E2B25] flex flex-col lg:flex-row lg:items-start justify-between gap-4 sm:gap-6">
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="px-2 py-0.5 bg-[#5E7A52] text-white text-[9px] sm:text-[10px] font-mono uppercase tracking-widest font-semibold rounded-2xs flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                        <span>Authenticated Reference Record</span>
                      </span>
                      <span className="text-[10px] sm:text-xs font-mono text-[#8E997E]">
                        Company ID: 6aabbd53da6dded29ac060c0
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#8C867A]">
                        OFFICIAL REF:
                      </div>
                      <h3 className="font-mono text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-wider break-all">
                        {activeApplication.referenceNo}
                      </h3>
                      <button
                        onClick={() => handleCopyReference(activeApplication.referenceNo)}
                        className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-white bg-white/10 hover:bg-white/20 px-2.5 sm:px-3 py-1.5 rounded-xs transition-colors cursor-pointer shrink-0"
                        title="Copy Reference Number"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-mono font-medium">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="font-mono font-medium">Copy Ref</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] sm:text-xs text-[#A8A193] font-mono">
                      Issued Under: <strong>Ivy Constructions Commercial Recruitment & Offer Registry</strong>
                    </p>
                  </div>

                  {/* Status & Record Actions */}
                  <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 sm:gap-3 w-full sm:w-auto">
                    <div className="flex items-center justify-between sm:justify-start gap-3">
                      <div className={`px-3 sm:px-4 py-1.5 sm:py-2 border rounded-xs text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] shadow-xs text-center ${getStatusBadgeStyle(activeApplication.currentStatus)}`}>
                        {activeApplication.currentStatus}
                      </div>
                      <div className="text-right sm:text-left lg:text-right text-[10px] sm:text-[11px] font-mono text-[#A8A193] space-y-0.5">
                        <div>Record Date: <strong className="text-white">{activeApplication.submissionDate}</strong></div>
                        <div className="text-[#8E997E]">Verified Live: {activeApplication.lastUpdated}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="w-full sm:w-auto mt-1 inline-flex items-center justify-center gap-1.5 text-xs text-[#D4CEC3] hover:text-white bg-[#25231F] hover:bg-[#322F2A] border border-[#3E3A33] px-3 py-2 rounded-xs transition-colors cursor-pointer font-mono"
                      title="Print Official Letterhead Record"
                    >
                      <Printer className="w-3.5 h-3.5 text-[#8E997E]" />
                      <span>Print Verification Sheet</span>
                    </button>
                  </div>
                </div>

                {/* 3. Under The Head of Reference: All Candidate & Appointment Details */}
                <div className="pt-5 sm:pt-6 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
                  <div className="md:col-span-8 space-y-3 sm:space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#8E997E] block">
                        Candidate Appointment & Formal Designation
                      </span>
                      <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-white font-light leading-snug sm:leading-tight">
                        {activeApplication.positionApplied}
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm text-[#D4CEC3] leading-relaxed font-light">
                      {activeApplication.applicationSummary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-3 border-t border-[#25231F] text-xs text-[#B5AFA2]">
                      <div className="flex items-center gap-2.5 p-2.5 sm:p-3 bg-[#141311] border border-[#2A2823] rounded-xs">
                        <User className="w-4 h-4 text-[#8E997E] shrink-0" />
                        <div className="min-w-0">
                          <span className="text-[9px] sm:text-[10px] uppercase font-mono text-[#8C867A] block">Candidate Full Name</span>
                          <strong className="text-white text-xs sm:text-sm block truncate">{activeApplication.applicantName}</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-2.5 sm:p-3 bg-[#141311] border border-[#2A2823] rounded-xs">
                        <Building2 className="w-4 h-4 text-[#8E997E] shrink-0" />
                        <div className="min-w-0">
                          <span className="text-[9px] sm:text-[10px] uppercase font-mono text-[#8C867A] block">Department / Division</span>
                          <strong className="text-white text-xs sm:text-sm block truncate">{activeApplication.department}</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-2.5 sm:p-3 bg-[#141311] border border-[#2A2823] rounded-xs">
                        <MapPin className="w-4 h-4 text-[#8E997E] shrink-0" />
                        <div className="min-w-0">
                          <span className="text-[9px] sm:text-[10px] uppercase font-mono text-[#8C867A] block">Primary Job Location</span>
                          <strong className="text-white text-xs sm:text-sm block truncate">{activeApplication.jobSiteLocation}</strong>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 p-2.5 sm:p-3 bg-[#141311] border border-[#2A2823] rounded-xs">
                        <Briefcase className="w-4 h-4 text-[#8E997E] shrink-0" />
                        <div className="min-w-0">
                          <span className="text-[9px] sm:text-[10px] uppercase font-mono text-[#8C867A] block">Employment Classification</span>
                          <strong className="text-white text-xs sm:text-sm block truncate">{activeApplication.offerData?.employmentType || 'Full-time Permanent Agreement'}</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-[#12110F] p-4 sm:p-5 border border-[#2A2823] rounded-xs space-y-3 flex flex-col justify-between">
                    <div className="space-y-2.5 sm:space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E997E] block">
                        Executive Signing Authority
                      </span>
                      <div>
                        <strong className="block text-xs sm:text-sm text-white">{activeApplication.assignedLead.name}</strong>
                        <span className="text-[11px] sm:text-xs text-[#A8A193]">{activeApplication.assignedLead.role}</span>
                      </div>
                      <div className="pt-2 border-t border-[#2A2823] space-y-1 text-xs font-mono">
                        <div className="text-[#8E997E] text-[10px] sm:text-[11px] truncate">
                          Candidate Contact: {activeApplication.applicantEmailMasked}
                        </div>
                        <div className="text-[#8C867A] text-[10px] sm:text-[11px] truncate">
                          Phone: {activeApplication.applicantPhoneMasked}
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#2A2823]">
                      <a
                        href={`mailto:${activeApplication.assignedLead.email}?subject=Offer%20Reference%20Inquiry%20${activeApplication.referenceNo}`}
                        className="inline-flex items-center gap-2 text-xs text-white hover:text-[#8E997E] transition-colors font-medium bg-[#22201C] hover:bg-[#2C2A24] border border-[#3E3A33] px-3 py-2 rounded-xs w-full justify-center text-center"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#8E997E]" />
                        <span>Contact Signing Authority</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. REMUNERATION, DATES & OFFICIAL OFFER DOCUMENT */}
              <div className="bg-[#242A22] border border-[#485942] p-4 sm:p-6 md:p-8 rounded-xs space-y-5 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-[#364431]">
                  <div>
                    <span className="text-[9px] sm:text-[10px] uppercase font-mono tracking-widest text-[#8E997E] block">
                      Formal Agreement Specifics
                    </span>
                    <h4 className="font-editorial text-xl sm:text-2xl md:text-3xl text-white mt-0.5">
                      Remuneration & Contract Milestones
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                    {(activeApplication.offerData?.letterUrl || activeApplication.offerData?.pdfUrl) && (
                      <a
                        href={activeApplication.offerData.letterUrl || activeApplication.offerData.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-[#5E7A52] hover:bg-[#4E6843] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-xs transition-colors cursor-pointer shadow-xs w-full sm:w-auto text-center"
                      >
                        <FileText className="w-4 h-4 shrink-0" />
                        <span className="truncate">Download Offer Letter (PDF)</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-xs">
                  <div className="bg-[#1B201A] p-3.5 sm:p-4 rounded-xs border border-[#2F3A2B] space-y-1">
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#8E997E] block">
                      Remuneration / Base Salary
                    </span>
                    <strong className="text-base sm:text-lg text-white font-mono block break-words">
                      {activeApplication.offerData?.salary || 'Subject to Agreement'}
                    </strong>
                    <span className="text-[10px] sm:text-[11px] text-[#A8A193] block">+ Superannuation & Statutory Entitlements</span>
                  </div>

                  <div className="bg-[#1B201A] p-3.5 sm:p-4 rounded-xs border border-[#2F3A2B] space-y-1">
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#8E997E] block">
                      Superannuation Guarantee
                    </span>
                    <strong className="text-base sm:text-lg text-white font-mono block">
                      11.5% SG Contribution
                    </strong>
                    <span className="text-[10px] sm:text-[11px] text-[#A8A193] block">Compliant with Australian Super Guarantee</span>
                  </div>

                  <div className="bg-[#1B201A] p-3.5 sm:p-4 rounded-xs border border-[#2F3A2B] space-y-1">
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#8E997E] block">
                      Commencement / Start Date
                    </span>
                    <strong className="text-base sm:text-lg text-white font-mono block">
                      {activeApplication.offerData?.joiningDate || 'Immediate / Per Contract'}
                    </strong>
                    <span className="text-[10px] sm:text-[11px] text-[#A8A193] block">Collingwood Head Office / Melbourne</span>
                  </div>

                  <div className="bg-[#1B201A] p-3.5 sm:p-4 rounded-xs border border-[#2F3A2B] space-y-1">
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-[#8E997E] block">
                      Offer Validity / Expiry
                    </span>
                    <strong className="text-base sm:text-lg text-[#A8B59B] font-mono block">
                      {activeApplication.offerData?.validUntil || 'Active & Validated'}
                    </strong>
                    <span className="text-[10px] sm:text-[11px] text-[#A8A193] block">Ivy Constructions Australia Pty Ltd</span>
                  </div>
                </div>

                {/* Additional Benefits or Special Terms if available */}
                {(activeApplication.offerData?.benefits || activeApplication.offerData?.terms) && (
                  <div className="pt-2 border-t border-[#364431] grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-xs">
                    {activeApplication.offerData?.benefits && (
                      <div className="bg-[#1B201A]/80 p-3 sm:p-3.5 rounded-xs border border-[#2F3A2B] space-y-1">
                        <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#8E997E] block">
                          Included Allowances & Benefits
                        </span>
                        <p className="text-xs text-[#E8E2D5] leading-relaxed">
                          {activeApplication.offerData.benefits}
                        </p>
                      </div>
                    )}
                    {activeApplication.offerData?.terms && (
                      <div className="bg-[#1B201A]/80 p-3 sm:p-3.5 rounded-xs border border-[#2F3A2B] space-y-1">
                        <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#8E997E] block">
                          Official Terms & Conditions
                        </span>
                        <p className="text-xs text-[#E8E2D5] leading-relaxed">
                          {activeApplication.offerData.terms}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 5. 5-STAGE PROGRESS STEPPER (VISUAL STATUS TIMELINE) */}
              <div className="bg-[#211F1C] border border-[#33302B] p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#8E997E]">
                    Recruitment Milestone Progression
                  </h4>
                  <span className="text-[10px] sm:text-xs font-mono text-[#A8A193] shrink-0">
                    Stage {activeApplication.currentStageIndex + 1} of 5
                  </span>
                </div>

                {/* Stepper Grid */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3 sm:gap-4 relative">
                  {activeApplication.stages.map((stg) => {
                    const isPassed = stg.status === 'completed';
                    const isCurrent = stg.status === 'current';
                    const isUpcoming = stg.status === 'upcoming';

                    return (
                      <div
                        key={stg.stageNumber}
                        className={`p-3.5 sm:p-4 rounded-xs border transition-all relative ${isCurrent
                          ? 'bg-[#2E2B25] border-[#8E997E] shadow-sm ring-1 ring-[#8E997E]/30'
                          : isPassed
                            ? 'bg-[#1D1B18] border-[#38352E]'
                            : 'bg-[#181715]/60 border-[#2A2823] opacity-60'
                          }`}
                      >
                        <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8A193]">
                            0{stg.stageNumber}
                          </span>
                          {isPassed && <CheckCircle2 className="w-4 h-4 text-[#5E7A52] shrink-0" />}
                          {isCurrent && <Clock className="w-4 h-4 text-amber-400 animate-pulse shrink-0" />}
                          {isUpcoming && <Circle className="w-3.5 h-3.5 text-[#555047] shrink-0" />}
                        </div>

                        <h5 className={`text-xs font-semibold leading-snug mb-1 ${isCurrent ? 'text-white font-bold' : isPassed ? 'text-[#E8E2D5]' : 'text-[#8C867A]'
                          }`}>
                          {stg.name}
                        </h5>

                        {stg.date && (
                          <span className="text-[10px] font-mono text-[#8E997E] block mb-1.5 sm:mb-2">
                            {stg.date}
                          </span>
                        )}

                        {stg.note && (
                          <p className="text-[11px] text-[#A8A193] leading-relaxed line-clamp-3">
                            {stg.note}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 6. Detail Panels: Reviewer Assessment & Verified Documents */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">

                {/* Reviewer Note & Immediate Next Step */}
                <div className="lg:col-span-7 bg-[#211F1C] border border-[#33302B] p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E997E] block">
                    Internal Hiring Review & Next Action
                  </span>

                  <div className="space-y-2 sm:space-y-3">
                    <h5 className="text-xs sm:text-sm font-semibold text-white">Latest Assessment Note:</h5>
                    <blockquote className="border-l-2 border-[#5E7A52] pl-3 sm:pl-4 text-xs sm:text-sm text-[#D4CEC3] italic leading-relaxed">
                      "{activeApplication.interviewerNotes}"
                    </blockquote>
                  </div>

                  <div className="pt-3 border-t border-[#33302B] space-y-1.5 sm:space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                      <ChevronRight className="w-4 h-4 shrink-0" />
                      <span>Next Scheduled Step:</span>
                    </div>
                    <p className="text-xs text-[#E8E2D5] leading-relaxed pl-5 sm:pl-6">
                      {activeApplication.nextSteps}
                    </p>
                  </div>
                </div>

                {/* Compliance & Verified Documents Checklist */}
                <div className="lg:col-span-5 bg-[#211F1C] border border-[#33302B] p-4 sm:p-6 md:p-8 space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#8E997E]">
                      Documentation Status
                    </span>
                    <Award className="w-4 h-4 text-[#8E997E]" />
                  </div>

                  <p className="text-xs text-[#A8A193]">
                    Credentials authenticated against Victorian Building Authority & WorkSafe registers:
                  </p>

                  <ul className="space-y-2 sm:space-y-2.5 pt-1">
                    {activeApplication.documentsReceived.map((doc, idx) => (
                      <li key={idx} className="flex items-center justify-between p-2 sm:p-2.5 bg-[#181715] border border-[#2E2B25] rounded-xs text-xs gap-2">
                        <div className="flex items-center gap-2 min-w-0 pr-1">
                          <FileText className="w-3.5 h-3.5 text-[#8E997E] shrink-0" />
                          <span className="text-white truncate text-[11px] sm:text-xs">{doc.name}</span>
                        </div>
                        <span className={`px-2 py-0.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider shrink-0 rounded-2xs ${doc.status === 'Verified'
                          ? 'bg-[#5E7A52]/20 text-[#A8B59B] border border-[#5E7A52]/40'
                          : 'bg-amber-900/20 text-amber-300 border border-amber-500/30'
                          }`}>
                          {doc.status}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 text-[10px] sm:text-[11px] text-[#7A7469] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#8E997E] shrink-0" />
                    <span>Complies with ISO 9001 Quality & VBA Regulations</span>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* 3. OPEN POSITIONS DIRECTORY */}
      <section id="open-positions" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#E3DED4]">
          <div>
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#6E7364]"></span>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353]">
                Current Opportunities
              </span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-[#1C1C1A]">
              Current Open Positions
            </h2>
            <p className="text-sm sm:text-base text-[#5C574F] font-light mt-2 max-w-xl">
              We are actively hiring experienced professionals for active commercial, civic, and heritage projects across Victoria.
            </p>
          </div>

          {/* Department Filters */}
          <div className="flex flex-wrap gap-1.5">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-3.5 py-1.5 text-xs tracking-wider transition-all cursor-pointer rounded-full ${selectedDept === dept
                  ? 'bg-[#2C2A26] text-white font-medium shadow-2xs'
                  : 'bg-[#EFECE6] hover:bg-[#E5E0D6] text-[#4A4742]'
                  }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-[#FAF8F5] border border-[#E3DED4] p-7 sm:p-8 flex flex-col justify-between hover:border-[#8E997E] hover:shadow-md transition-all group"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353] bg-[#EEF2E8] px-2.5 py-1 rounded-xs font-semibold">
                    {job.department}
                  </span>
                  <span className="text-xs font-mono text-[#7A7469]">
                    Closing: {job.closingDate}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1C1A] font-light group-hover:text-[#2C342C] transition-colors leading-snug">
                  {job.title}
                </h3>

                <p className="text-sm text-[#4A4742] leading-relaxed font-light">
                  {job.summary}
                </p>

                <div className="pt-2 space-y-1.5 text-xs text-[#5C574F]">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#5C6353] shrink-0" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-[#5C6353] shrink-0" />
                    <span>{job.employmentType} • {job.experienceLevel}</span>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[#2C2A26]">
                    <Award className="w-3.5 h-3.5 text-[#5C6353] shrink-0" />
                    <span>Guide: <strong>{job.salaryGuide}</strong></span>
                  </div>
                </div>

                {/* Key Requirements Highlights */}
                <div className="pt-3 border-t border-[#E8E2D6]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7A7469] block mb-2">
                    Core Prerequisites:
                  </span>
                  <ul className="space-y-1 text-xs text-[#3B3833]">
                    {job.requirements.slice(0, 3).map((req, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5E7A52] shrink-0 mt-1.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-5 border-t border-[#E8E2D6] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedJobForModal(job)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] hover:text-[#5C6353] inline-flex items-center justify-center sm:justify-start gap-1 py-1 cursor-pointer"
                >
                  <span>Full Role Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenApplyModal(job.title)}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#2C2A26] hover:bg-[#433F39] text-[#F7F5F0] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer text-center"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WHY BUILD WITH IVY SECTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-20">
        <div className="bg-[#EFECE6] border border-[#E3DED4] p-8 sm:p-12">
          <div className="max-w-3xl mb-10">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353] block mb-2">
              Why Join Ivy Constructions
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1C1C1A]">
              A head contractor defined by respect, craft, and commercial excellence.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-8 h-8 rounded-sm bg-[#5E7A52]/15 text-[#4A5445] flex items-center justify-center font-mono font-bold text-sm">
                01
              </div>
              <h3 className="font-editorial text-xl text-[#1C1C1A]">Exceptional Projects</h3>
              <p className="text-xs sm:text-sm text-[#5C574F] leading-relaxed">
                Work on Victoria's premier cultural institutions, state heritage monuments, and complex commercial live refurbishments that demand genuine problem solving.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-8 h-8 rounded-sm bg-[#5E7A52]/15 text-[#4A5445] flex items-center justify-center font-mono font-bold text-sm">
                02
              </div>
              <h3 className="font-editorial text-xl text-[#1C1C1A]">Direct Director Mentorship</h3>
              <p className="text-xs sm:text-sm text-[#5C574F] leading-relaxed">
                Our directors are active on site and in project tenders every day. You won’t be siloed in bureaucracy; your commercial and constructability ideas are heard and implemented.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-8 h-8 rounded-sm bg-[#5E7A52]/15 text-[#4A5445] flex items-center justify-center font-mono font-bold text-sm">
                03
              </div>
              <h3 className="font-editorial text-xl text-[#1C1C1A]">Safety & Work-Life Balance</h3>
              <p className="text-xs sm:text-sm text-[#5C574F] leading-relaxed">
                With certified ISO 45001 safety systems and proactive programming, we avoid chaotic site fire drills. We respect our personnel’s personal time and family life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. JOB DETAILS MODAL */}
      {selectedJobForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-[#FAF8F5] border border-[#E3DED4] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 md:p-8 shadow-2xl rounded-xs">
            <div className="flex items-start justify-between pb-4 border-b border-[#E3DED4] gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353]">
                  {selectedJobForModal.department} • {selectedJobForModal.employmentType}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1C1A] mt-1">
                  {selectedJobForModal.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedJobForModal(null)}
                className="p-1 text-[#7A7469] hover:text-[#1C1C1A] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 sm:py-6 space-y-4 sm:space-y-6 text-sm text-[#3B3833]">
              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[#1C1C1A] mb-2">
                  Role Overview
                </h4>
                <p className="text-xs sm:text-sm text-[#4A4742] leading-relaxed">
                  {selectedJobForModal.summary}
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[#1C1C1A] mb-2">
                  Key Responsibilities
                </h4>
                <ul className="space-y-2 text-xs">
                  {selectedJobForModal.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5E7A52] shrink-0 mt-1.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[#1C1C1A] mb-2">
                  Prerequisites & Qualifications
                </h4>
                <ul className="space-y-2 text-xs">
                  {selectedJobForModal.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5E7A52] shrink-0 mt-1.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-xs uppercase tracking-wider text-[#1C1C1A] mb-2">
                  Benefits & Packaging
                </h4>
                <ul className="space-y-2 text-xs">
                  {selectedJobForModal.keyBenefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#5E7A52] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E3DED4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-mono text-[#7A7469]">
                Salary Guide: <strong className="text-[#1C1C1A]">{selectedJobForModal.salaryGuide}</strong>
              </span>

              <button
                onClick={() => {
                  const role = selectedJobForModal.title;
                  setSelectedJobForModal(null);
                  handleOpenApplyModal(role);
                }}
                className="w-full sm:w-auto px-6 py-3 bg-[#2C2A26] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#433F39] transition-colors cursor-pointer text-center"
              >
                Apply for this Role
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. DIRECT APPLICATION SUBMISSION MODAL */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-[#FAF8F5] border border-[#E3DED4] w-full max-w-xl max-h-[92vh] overflow-y-auto p-4 sm:p-6 md:p-8 shadow-2xl rounded-xs">

            {!submittedResult ? (
              <>
                <div className="flex items-start justify-between pb-4 border-b border-[#E3DED4] gap-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#5C6353]">
                      Direct Head Contractor Application
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1C1A] mt-1">
                      {applyRoleTitle}
                    </h3>
                  </div>
                  <button
                    onClick={() => setApplyModalOpen(false)}
                    className="p-1 text-[#7A7469] hover:text-[#1C1C1A] cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleFormSubmit} className="py-4 sm:py-5 space-y-3.5 sm:space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] mb-1">
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={applyFormData.fullName}
                      onChange={(e) => setApplyFormData({ ...applyFormData, fullName: e.target.value })}
                      placeholder="e.g. Liam Anderson"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DDD7CC] text-base sm:text-sm focus:border-[#5E7A52] focus:outline-hidden"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={applyFormData.email}
                        onChange={(e) => setApplyFormData({ ...applyFormData, email: e.target.value })}
                        placeholder="you@domain.com.au"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#DDD7CC] text-base sm:text-sm focus:border-[#5E7A52] focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] mb-1">
                        Mobile Telephone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={applyFormData.phone}
                        onChange={(e) => setApplyFormData({ ...applyFormData, phone: e.target.value })}
                        placeholder="0412 345 678"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#DDD7CC] text-base sm:text-sm focus:border-[#5E7A52] focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] mb-1">
                        Commercial Experience
                      </label>
                      <select
                        value={applyFormData.yearsExperience}
                        onChange={(e) => setApplyFormData({ ...applyFormData, yearsExperience: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-white border border-[#DDD7CC] text-base sm:text-sm focus:border-[#5E7A52] focus:outline-hidden"
                      >
                        <option value="1-3 Years">1–3 Years Commercial</option>
                        <option value="3-5 Years">3–5 Years Commercial</option>
                        <option value="5-8 Years">5–8 Years Head Contractor</option>
                        <option value="8+ Years">8+ Years Senior Level</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] mb-1">
                        VBA / Trade Registration
                      </label>
                      <input
                        type="text"
                        value={applyFormData.vbaRegistration}
                        onChange={(e) => setApplyFormData({ ...applyFormData, vbaRegistration: e.target.value })}
                        placeholder="e.g. VBA CCBL / Cert III"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#DDD7CC] text-base sm:text-sm focus:border-[#5E7A52] focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] mb-1">
                      Portfolio or LinkedIn Profile (Optional)
                    </label>
                    <input
                      type="url"
                      value={applyFormData.portfolioUrl}
                      onChange={(e) => setApplyFormData({ ...applyFormData, portfolioUrl: e.target.value })}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DDD7CC] text-base sm:text-sm focus:border-[#5E7A52] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] mb-1">
                      Brief Statement of Experience & Availability
                    </label>
                    <textarea
                      rows={3}
                      value={applyFormData.coverLetter}
                      onChange={(e) => setApplyFormData({ ...applyFormData, coverLetter: e.target.value })}
                      placeholder="Summarise past heritage or commercial refurbishment projects..."
                      className="w-full px-3.5 py-2.5 bg-white border border-[#DDD7CC] text-base sm:text-sm focus:border-[#5E7A52] focus:outline-hidden"
                    />
                  </div>

                  <p className="text-[11px] text-[#7A7469] leading-relaxed">
                    By submitting, your application is directly indexed into our deterministic tracking registry. You will receive an authentic tracking Reference Number to verify your stage milestones.
                  </p>

                  <div className="pt-3 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setApplyModalOpen(false)}
                      className="w-full sm:w-auto px-5 py-2.5 text-xs text-[#5C574F] hover:text-[#1C1C1A] cursor-pointer text-center"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-2.5 bg-[#5E7A52] hover:bg-[#4D6643] text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Clock className="w-3.5 h-3.5 animate-spin" />
                          <span>Registering...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Application</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Success & Reference Number Created Screen */
              <div className="py-6 text-center space-y-5">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.2em] font-mono text-[#5C6353]">
                    Application Successfully Registered
                  </span>
                  <h3 className="font-editorial text-3xl text-[#1C1C1A]">
                    Welcome, {submittedResult.applicantName}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#5C574F] max-w-md mx-auto leading-relaxed">
                  Your application for <strong>{submittedResult.positionApplied}</strong> has been logged into Ivy's recruitment management register.
                </p>

                {/* Generated Reference Number Card */}
                <div className="bg-[#FAF6F0] border-2 border-dashed border-[#8E997E] p-4 rounded-xs max-w-sm mx-auto">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#7A7469] block mb-1">
                    Your Candidate Reference Number
                  </span>
                  <div className="font-mono text-2xl font-bold text-[#1C1C1A] tracking-widest">
                    {submittedResult.referenceNo}
                  </div>
                  <span className="text-[11px] text-[#5C6353] block mt-1">
                    Saved to local tracking register
                  </span>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setApplyModalOpen(false);
                      const el = document.getElementById('reference-result-card');
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-[#2C2A26] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#433F39] transition-colors cursor-pointer"
                  >
                    View Status in Portal Now
                  </button>

                  <button
                    type="button"
                    onClick={() => setApplyModalOpen(false)}
                    className="w-full sm:w-auto px-5 py-3 border border-[#DDD7CC] text-xs text-[#4A4742] hover:bg-[#EFECE6] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
