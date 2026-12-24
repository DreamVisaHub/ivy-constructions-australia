import React from 'react';
import { ArrowUpRight, Phone, Mail, MapPin, ShieldCheck, Award, Clock } from 'lucide-react';
import { COMPANY_INFO, SERVICES_DATA } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: string, projectSlug?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="bg-[#FAF8F5] text-[#1C1C1A] border-t border-[#E3DED4] relative overflow-hidden">
      {/* Top Banner with Editorial Statement */}
      <div className="border-b border-[#EAE4D6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#736E65] font-mono block">
                Ivy Constructions Australia • Established 2010
              </span>
              <p className="font-editorial text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#1C1C1A] leading-[1.15]">
                Building with respect for what came before, engineered for what comes next.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                id="footer-start-project-cta"
                onClick={(e) => handleLinkClick('contact', e)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1C1C1A] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#2A4432] active:scale-[0.99] transition-all cursor-pointer rounded-xs shadow-xs"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information Grid */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Col 1: Brand & Registrations */}
          <div className="lg:col-span-4 space-y-5">
            <div className="space-y-3">
              <button
                onClick={(e) => handleLinkClick('home', e)}
                className="text-left focus:outline-hidden cursor-pointer block group"
                aria-label="Ivy Constructions Home"
              >
                <img
                  src={COMPANY_INFO.logo}
                  alt="IVY. CONSTRUCTIONS"
                  className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.01]"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = COMPANY_INFO.logoGreen;
                  }}
                />
              </button>
              <div>
                <p className="text-xs font-mono text-[#736E65] tracking-widest uppercase font-medium">
                  Melbourne • CCBL 63789 Unlimited
                </p>
              </div>
            </div>

            <p className="text-sm text-[#4A4742] font-light leading-relaxed max-w-sm">
              Commercially licensed head contractor specialising in heritage restoration, 
              complex live-site refurbishment, remediation, and bespoke commercial construction across Melbourne & Victoria.
            </p>

            <div className="pt-2 space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#3B3833]">
                <ShieldCheck className="w-4 h-4 text-[#2A4432] shrink-0" />
                <span>Victorian Building Authority: <strong>{COMPANY_INFO.builderLicense}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#3B3833]">
                <Award className="w-4 h-4 text-[#2A4432] shrink-0" />
                <span>Triple ISO Certified: <strong>9001 • 14001 • 45001</strong></span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#3B3833]">
                <Clock className="w-4 h-4 text-[#2A4432] shrink-0" />
                <span>Active Practice: <strong>Since 2010</strong></span>
              </div>
            </div>
          </div>

          {/* Col 2: Services Directory */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1A] border-b border-[#EAE4D6] pb-2">
              Core Capabilities
            </h4>
            <ul className="space-y-2.5">
              {SERVICES_DATA.map((srv) => (
                <li key={srv.id}>
                  <button
                    id={`footer-service-${srv.id}`}
                    onClick={(e) => handleLinkClick('services', e)}
                    className="text-sm text-[#4A4742] hover:text-[#2A4432] hover:translate-x-1 transition-all inline-block text-left cursor-pointer"
                  >
                    {srv.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  id="footer-service-eci"
                  onClick={(e) => handleLinkClick('approach', e)}
                  className="text-sm text-[#4A4742] hover:text-[#2A4432] hover:translate-x-1 transition-all inline-block text-left cursor-pointer"
                >
                  Early Contractor Involvement (ECI)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation Pages */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1A] border-b border-[#EAE4D6] pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#4A4742]">
              <li>
                <button id="footer-nav-home" onClick={(e) => handleLinkClick('home', e)} className="hover:text-[#2A4432] transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button id="footer-nav-about" onClick={(e) => handleLinkClick('about', e)} className="hover:text-[#2A4432] transition-colors cursor-pointer">
                  About & Credentials
                </button>
              </li>
              <li>
                <button id="footer-nav-projects" onClick={(e) => handleLinkClick('projects', e)} className="hover:text-[#2A4432] transition-colors cursor-pointer">
                  Projects Archive
                </button>
              </li>
              <li>
                <button id="footer-nav-approach" onClick={(e) => handleLinkClick('approach', e)} className="hover:text-[#2A4432] transition-colors cursor-pointer">
                  Methodology & Systems
                </button>
              </li>
              <li>
                <button id="footer-nav-careers" onClick={(e) => handleLinkClick('careers', e)} className="hover:text-[#2A4432] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>Careers & Status</span>
                  <span className="text-[9px] font-mono uppercase bg-[#2A4432]/10 text-[#2A4432] font-semibold px-1.5 py-0.2 rounded-2xs">Track</span>
                </button>
              </li>
              <li>
                <button id="footer-nav-contact" onClick={(e) => handleLinkClick('contact', e)} className="hover:text-[#2A4432] transition-colors cursor-pointer">
                  Contact & Enquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1A] border-b border-[#EAE4D6] pb-2">
              Collingwood Office
            </h4>
            <div className="space-y-3 text-sm text-[#4A4742]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2A4432] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {COMPANY_INFO.address.street}<br />
                  {COMPANY_INFO.address.suburb} {COMPANY_INFO.address.state} {COMPANY_INFO.address.postcode}<br />
                  {COMPANY_INFO.address.country}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#2A4432] shrink-0" />
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="hover:text-[#2A4432] transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#2A4432] shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#2A4432] transition-colors break-all">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <p className="text-xs text-[#736E65] font-mono pt-1">
                Hours: {COMPANY_INFO.operatingHours}
              </p>
            </div>
          </div>
        </div>

        {/* Traditional Custodians Acknowledgement */}
        <div className="mt-12 pt-8 border-t border-[#EAE4D6] text-xs text-[#736E65] leading-relaxed">
          <p>
            Ivy Constructions acknowledges the Traditional Owners of the land on which we live and work, 
            the Wurundjeri Woi-wurrung people of the Kulin Nation. We pay our respects to their Elders past, 
            present, and emerging, and celebrate their continuing connection to land, waters, and culture.
          </p>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#736E65]">
          <p>© {currentYear} Ivy Constructions Australia Pty Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span>VBA CCBL 63789</span>
            <span>•</span>
            <button onClick={(e) => handleLinkClick('approach', e)} className="hover:text-[#1C1C1A] cursor-pointer">
              Safety, Environmental & Quality Systems
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
