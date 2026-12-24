import React, { useState, useEffect, useRef } from 'react';
import { 
  Search,
  X, 
  Menu,
  ArrowUpRight, 
  ChevronDown, 
  Building2, 
  Landmark, 
  GraduationCap, 
  Hammer,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  FileText
} from 'lucide-react';
import { COMPANY_INFO, SERVICES_DATA, PROJECTS_DATA } from '../data/siteData';
import { Project } from '../types';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string, projectSlug?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Focus search input when search modal opens
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    } else {
      setSearchQuery('');
    }
  }, [searchOpen]);

  // Close modals on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
        setSearchOpen(false);
      }
      // Cmd/Ctrl + K shortcut to open search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock scroll when search or mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen, searchOpen]);

  const navLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'services', label: 'SERVICES', hasDropdown: true },
    { id: 'projects', label: 'PROJECTS', hasDropdown: true },
    { id: 'approach', label: 'APPROACH' },
    { id: 'team', label: 'TEAM' },
    { id: 'careers', label: 'CAREERS' },
  ];

  const handleNavClick = (pageId: string, projectSlug?: string) => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
    onNavigate(pageId, projectSlug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMouseEnter = (menuId: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuId);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  // Search filter results
  const filteredProjects = searchQuery.trim() === '' ? [] : PROJECTS_DATA.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredServices = searchQuery.trim() === '' ? [] : SERVICES_DATA.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.capabilities.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ${
          isScrolled
            ? 'border-b border-[#E5E2DA] shadow-[0_2px_16px_rgba(0,0,0,0.06)] py-3 sm:py-3.5'
            : 'border-b border-[#EFECE6] py-3.5 sm:py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex items-center justify-between gap-4">
            
            {/* 1. Official Ivy Constructions Logo Signature */}
            <button
              id="brand-logo-btn"
              onClick={() => handleNavClick('home')}
              className="flex items-center text-left focus:outline-hidden cursor-pointer shrink-0 group py-0.5"
              aria-label="Ivy Constructions Australia Home"
            >
              <img
                src={COMPANY_INFO.logo}
                alt="IVY. CONSTRUCTIONS"
                className="h-14 sm:h-16 md:h-18 lg:h-20 xl:h-22 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = COMPANY_INFO.logoGreen;
                }}
              />
            </button>

            {/* 2. Center Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 2xl:gap-9">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                const isDropdownOpen = activeDropdown === link.id;

                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => link.hasDropdown ? handleMouseEnter(link.id) : handleMouseLeave()}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      id={`nav-link-${link.id}`}
                      onClick={() => handleNavClick(link.id)}
                      className={`group relative text-[11px] xl:text-[11.5px] 2xl:text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 cursor-pointer flex items-center gap-1 py-2 ${
                        isActive
                          ? 'text-[#2A4432]'
                          : 'text-[#1C1C1A] hover:text-[#2A4432]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {link.hasDropdown && (
                        <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-200 shrink-0 text-[#7A7469] group-hover:text-[#2A4432] ${
                          isDropdownOpen ? 'rotate-180 text-[#2A4432]' : ''
                        }`} />
                      )}
                      
                      {/* Active indicator line */}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#2A4432] rounded-full" />
                      )}
                    </button>

                    {/* Services Dropdown */}
                    {link.id === 'services' && isDropdownOpen && (
                      <div 
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 text-left"
                        onMouseEnter={() => handleMouseEnter('services')}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="w-84 bg-white border border-[#E3DED4] shadow-2xl rounded-xs p-3.5 ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-150">
                          <div className="flex items-center justify-between px-2 py-1 mb-2 border-b border-[#F0ECE1]">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] font-semibold">
                              Delivery Disciplines
                            </span>
                            <button
                              onClick={() => handleNavClick('services')}
                              className="text-[10px] font-bold text-[#2A4432] hover:underline uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                            >
                              <span>Overview</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="space-y-1">
                            {SERVICES_DATA.map((service) => (
                              <button
                                key={service.id}
                                onClick={() => handleNavClick('services')}
                                className="w-full text-left p-2.5 hover:bg-[#FAF8F5] transition-colors flex items-start gap-3 group/item rounded-xs cursor-pointer border border-transparent hover:border-[#E8E2D6]"
                              >
                                <div className="w-7 h-7 rounded-xs bg-[#F5F2EA] group-hover/item:bg-[#EAE4D6] flex items-center justify-center text-[#2A4432] shrink-0 mt-0.5">
                                  {service.id === 'heritage' ? (
                                    <Landmark className="w-3.5 h-3.5" />
                                  ) : service.id === 'construction' ? (
                                    <Building2 className="w-3.5 h-3.5" />
                                  ) : service.id === 'refurbishment' ? (
                                    <GraduationCap className="w-3.5 h-3.5" />
                                  ) : (
                                    <Hammer className="w-3.5 h-3.5" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <span className="text-xs font-bold text-[#1C1C1A] block leading-snug group-hover/item:text-[#2A4432]">
                                    {service.title}
                                  </span>
                                  <span className="text-[11px] text-[#7A7469] line-clamp-1 font-light">
                                    {service.tagline}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Projects Dropdown */}
                    {link.id === 'projects' && isDropdownOpen && (
                      <div 
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 text-left"
                        onMouseEnter={() => handleMouseEnter('projects')}
                        onMouseLeave={handleMouseLeave}
                      >
                        <div className="w-92 bg-white border border-[#E3DED4] shadow-2xl rounded-xs p-3.5 ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-150">
                          <div className="flex items-center justify-between px-2 py-1 mb-2 border-b border-[#F0ECE1]">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#7A7469] font-semibold">
                              Selected Commissions
                            </span>
                            <button
                              onClick={() => handleNavClick('projects')}
                              className="text-[10px] font-bold text-[#2A4432] hover:underline uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                            >
                              <span>All Projects</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="space-y-1.5">
                            {PROJECTS_DATA.slice(0, 3).map((proj) => (
                              <button
                                key={proj.id}
                                onClick={() => handleNavClick('projects', proj.slug)}
                                className="w-full text-left p-2 hover:bg-[#FAF8F5] transition-colors flex items-center gap-3 group/item rounded-xs cursor-pointer border border-transparent hover:border-[#E8E2D6]"
                              >
                                <div className="w-12 h-10 bg-neutral-900 shrink-0 overflow-hidden rounded-xs border border-[#E3DED4]">
                                  <img
                                    src={proj.heroImage}
                                    alt={proj.title}
                                    className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-300"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <span className="text-xs font-bold text-[#1C1C1A] block truncate group-hover/item:text-[#2A4432]">
                                    {proj.title}
                                  </span>
                                  <span className="text-[10px] font-mono text-[#7A7469] block truncate">
                                    {proj.category} • {proj.location}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* 3. Right Action Area: Search Icon | 4-Dots GET IN TOUCH */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              
              {/* Search Trigger Button */}
              <button
                id="nav-search-btn"
                onClick={() => setSearchOpen(true)}
                aria-label="Search Ivy projects and services"
                title="Search projects & services (Ctrl+K)"
                className="p-2 text-[#1C1C1A] hover:text-[#2A4432] transition-colors cursor-pointer rounded-xs hover:bg-[#FAF8F5]"
              >
                <Search className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
              </button>

              {/* Vertical Divider */}
              <span className="h-5 w-[1px] bg-[#E3DED4]" />

              {/* GET IN TOUCH Action Button with 2x2 Grid Icon */}
              <button
                id="nav-get-in-touch-btn"
                onClick={() => handleNavClick('contact')}
                className="flex items-center gap-2 sm:gap-2.5 text-[11px] xl:text-[11.5px] 2xl:text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1C1A] hover:text-[#2A4432] transition-colors cursor-pointer py-1 group"
                aria-label="Get in touch with Ivy Constructions"
              >
                {/* 2x2 Dot Grid Icon matching screenshot */}
                <div className="grid grid-cols-2 gap-[2.5px] w-3 h-3 text-[#2A4432] shrink-0 group-hover:scale-110 transition-transform">
                  <span className="w-1 h-1 bg-[#2A4432] rounded-[0.5px]" />
                  <span className="w-1 h-1 bg-[#2A4432] rounded-[0.5px]" />
                  <span className="w-1 h-1 bg-[#2A4432] rounded-[0.5px]" />
                  <span className="w-1 h-1 bg-[#2A4432] rounded-[0.5px]" />
                </div>
                <span className="whitespace-nowrap">GET IN TOUCH</span>
              </button>

              {/* Mobile Menu Toggle (< lg) */}
              <button
                id="header-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden ml-1 p-2 text-[#1C1C1A] hover:text-[#2A4432] hover:bg-[#FAF8F5] rounded-xs transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* 4. INTERACTIVE SEARCH MODAL */}
      {searchOpen && (
        <div
          id="nav-search-modal"
          role="dialog"
          aria-modal="true"
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-60 bg-[#141412]/75 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 md:p-10 pt-20 sm:pt-28 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white border border-[#E3DED4] shadow-2xl rounded-xs overflow-hidden flex flex-col"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#EAE4D6]">
              <Search className="w-5 h-5 text-[#2A4432] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, services, locations, or keywords..."
                className="w-full bg-transparent text-sm sm:text-base text-[#1C1C1A] placeholder-[#8C867A] focus:outline-hidden"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-[#8C867A] hover:text-[#1C1C1A] cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setSearchOpen(false)}
                className="px-2 py-1 bg-[#F5F2EA] hover:bg-[#EAE4D6] text-[11px] font-mono uppercase tracking-wider text-[#4A4742] rounded-2xs cursor-pointer ml-2"
              >
                Esc
              </button>
            </div>

            {/* Quick Filter Chips */}
            <div className="px-5 py-3 bg-[#FAF8F5] border-b border-[#EAE4D6] flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
              <span className="text-[10px] font-mono text-[#8C867A] uppercase tracking-wider shrink-0">
                Popular:
              </span>
              {['Heritage Restoration', 'Fitzroy Town Hall', 'Refurbishment', 'Elisabeth Murdoch', 'ECI'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="px-2.5 py-1 bg-white hover:bg-[#2A4432] hover:text-white text-[#4A4742] border border-[#E0D8C8] rounded-2xs transition-colors cursor-pointer shrink-0 font-medium text-[11px]"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Search Results Area */}
            <div className="max-h-[60vh] overflow-y-auto p-5 space-y-4">
              {searchQuery.trim() === '' ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-xs sm:text-sm text-[#736E65]">
                    Type a project name, location (e.g. Parkville, Fitzroy), or service to explore Ivy portfolio records.
                  </p>
                </div>
              ) : (filteredProjects.length === 0 && filteredServices.length === 0) ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-sm font-semibold text-[#1C1C1A]">No direct matches found for "{searchQuery}"</p>
                  <p className="text-xs text-[#736E65]">Try searching for "Heritage", "Commercial", "Restoration", or "Refurbishment".</p>
                </div>
              ) : (
                <>
                  {filteredProjects.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#2A4432] font-bold block">
                        Projects ({filteredProjects.length})
                      </span>
                      <div className="space-y-2">
                        {filteredProjects.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => handleNavClick('projects', p.slug)}
                            className="w-full text-left p-3 hover:bg-[#FAF8F5] border border-[#EAE4D6] hover:border-[#2A4432] rounded-xs transition-colors flex items-center gap-3 cursor-pointer group"
                          >
                            <img
                              src={p.heroImage}
                              alt={p.title}
                              className="w-14 h-11 object-cover rounded-2xs shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0 flex-1">
                              <h4 className="font-editorial text-base font-normal text-[#1C1C1A] group-hover:text-[#2A4432] truncate">
                                {p.title}
                              </h4>
                              <p className="text-[11px] font-mono text-[#736E65] truncate">
                                {p.category} • {p.location}
                              </p>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#8C867A] group-hover:text-[#2A4432] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredServices.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-[#EAE4D6]">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#2A4432] font-bold block">
                        Capabilities & Services ({filteredServices.length})
                      </span>
                      <div className="space-y-2">
                        {filteredServices.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => handleNavClick('services')}
                            className="w-full text-left p-3 hover:bg-[#FAF8F5] border border-[#EAE4D6] hover:border-[#2A4432] rounded-xs transition-colors flex items-center justify-between cursor-pointer group"
                          >
                            <div className="min-w-0 flex-1">
                              <h4 className="font-editorial text-base font-normal text-[#1C1C1A] group-hover:text-[#2A4432]">
                                {s.title}
                              </h4>
                              <p className="text-xs text-[#5C574F] line-clamp-1 font-light">
                                {s.tagline}
                              </p>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#8C867A] group-hover:text-[#2A4432] shrink-0 ml-3" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. Mobile Slide-out Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-overlay"
          className="fixed inset-0 z-50 bg-white text-[#1C1C1A] flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200"
        >
          {/* Mobile Top Bar */}
          <div className="w-full px-5 py-4 flex items-center justify-between border-b border-[#EAE4D6]">
            <img
              src={COMPANY_INFO.logo}
              alt="IVY. CONSTRUCTIONS"
              className="h-9 w-auto object-contain"
              referrerPolicy="no-referrer"
            />

            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation"
              className="p-2 text-[#1C1C1A] hover:bg-[#FAF8F5] rounded-xs transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="px-6 py-8 flex-1 space-y-4">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between py-3 border-b border-[#F0ECE1] text-left cursor-pointer transition-colors ${
                    isActive ? 'text-[#2A4432] font-bold' : 'text-[#1C1C1A] hover:text-[#2A4432]'
                  }`}
                >
                  <span className="font-editorial text-2xl font-light">{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </button>
              );
            })}
          </div>

          {/* Mobile Footer CTA */}
          <div className="p-6 bg-[#FAF8F5] border-t border-[#EAE4D6] space-y-3">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3.5 bg-[#2A4432] text-white text-xs font-bold uppercase tracking-[0.12em] rounded-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs hover:bg-[#1E3324] transition-colors"
            >
              <div className="grid grid-cols-2 gap-[2px] w-2.5 h-2.5">
                <span className="w-1 h-1 bg-white rounded-[0.5px]" />
                <span className="w-1 h-1 bg-white rounded-[0.5px]" />
                <span className="w-1 h-1 bg-white rounded-[0.5px]" />
                <span className="w-1 h-1 bg-white rounded-[0.5px]" />
              </div>
              <span>GET IN TOUCH</span>
            </button>

            <div className="text-center text-[10px] font-mono text-[#8C867A]">
              Melbourne • VBA CCBL 63789 • {COMPANY_INFO.phone}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
