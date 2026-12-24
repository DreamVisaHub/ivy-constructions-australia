import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { ContactForm } from '../ContactForm';
import { COMPANY_INFO } from '../../data/siteData';

export const ContactPage: React.FC = () => {
  return (
    <div className="w-full pt-28 pb-20 md:pb-28">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-16 md:mb-20">
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#6E7364]"></span>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#5C6353]">
              Project Consultation & Enquiries
            </span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-[#1C1C1A] leading-[1.08]">
            Let’s discuss your project brief.
          </h1>

          <p className="text-lg sm:text-xl text-[#4A4742] font-light leading-relaxed">
            Whether you are preparing a commercial tender, planning a sensitive heritage conservation program, 
            or seeking early constructability advice, our senior directors and estimating team are ready to assist.
          </p>
        </div>
      </section>

      {/* Main Grid: Details + Form */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact & Office Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#FAF8F5] border border-[#E3DED4] p-8 space-y-6 shadow-xs">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#736E65] block">
                  Head Office
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#1C1C1A] mt-1">
                  Collingwood Studio
                </h3>
              </div>

              <div className="space-y-4 text-sm text-[#3B3833]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#5C6353] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1C1C1A]">Address</strong>
                    <p className="text-sm text-[#4A4742] leading-relaxed">
                      {COMPANY_INFO.address.street}<br />
                      {COMPANY_INFO.address.suburb} {COMPANY_INFO.address.state} {COMPANY_INFO.address.postcode}<br />
                      {COMPANY_INFO.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#E3DED4]">
                  <Phone className="w-5 h-5 text-[#5C6353] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1C1C1A]">Telephone</strong>
                    <a
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="text-base text-[#1C1C1A] hover:text-[#5C6353] transition-colors"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#E3DED4]">
                  <Mail className="w-5 h-5 text-[#5C6353] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1C1C1A]">Direct Email</strong>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-sm text-[#1C1C1A] hover:text-[#5C6353] transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-[#E3DED4]">
                  <Clock className="w-5 h-5 text-[#5C6353] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#1C1C1A]">Operating Hours</strong>
                    <p className="text-xs text-[#5C574F]">
                      {COMPANY_INFO.operatingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Credentials Callout Card */}
            <div className="bg-[#EFECE6] border border-[#E3DED4] p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1C1A]">
                <ShieldCheck className="w-4 h-4 text-[#5C6353]" />
                <span>Commercial Builder Registration</span>
              </div>
              <p className="text-xs text-[#4A4742] leading-relaxed">
                Victorian Building Authority registration <strong>VBA CCBL 63789</strong>. Licensed for commercial construction, live-site remediation, and heritage restoration up to $10M.
              </p>
              <div className="pt-2 text-[11px] text-[#736E65] font-mono">
                Triple ISO Certified: 9001 (Quality) • 14001 (Environment) • 45001 (OH&S)
              </div>
            </div>

            {/* Collingwood Location Visual Context */}
            <div className="p-6 bg-[#FAF8F5] border border-[#E3DED4] space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#736E65] block">
                Accessibility & Location
              </span>
              <p className="text-xs text-[#4A4742] leading-relaxed">
                Our office is centrally situated in Collingwood's creative and industrial precinct, providing rapid mobilization across metropolitan Melbourne, the CBD, and regional Victoria.
              </p>
              <a
                href="https://maps.google.com/?q=8-10+Dight+Street+Collingwood+VIC+3066"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1C1C1A] hover:text-[#5C6353] pt-2"
              >
                <span>View on Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Consultation & Tender Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};
