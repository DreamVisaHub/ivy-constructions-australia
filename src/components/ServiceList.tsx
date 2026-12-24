import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES_DATA } from '../data/siteData';
import { Service } from '../types';

interface ServiceListProps {
  onSelectService?: (service: Service) => void;
  onViewAllServices: () => void;
}

export const ServiceList: React.FC<ServiceListProps> = ({ onSelectService, onViewAllServices }) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(SERVICES_DATA[0].id);

  const activeService = SERVICES_DATA.find((s) => s.id === activeServiceId) || SERVICES_DATA[0];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Interactive Expanding Vertical Rows */}
        <div className="lg:col-span-7 space-y-4">
          {SERVICES_DATA.map((service, index) => {
            const isActive = activeServiceId === service.id;
            return (
              <div
                key={service.id}
                id={`service-row-${service.id}`}
                onMouseEnter={() => setActiveServiceId(service.id)}
                onClick={() => {
                  setActiveServiceId(service.id);
                  if (onSelectService) onSelectService(service);
                }}
                className={`group border transition-all duration-300 cursor-pointer p-6 sm:p-8 ${
                  isActive
                    ? 'bg-[#FFFFFF] border-[#3B4237] shadow-sm ring-1 ring-[#3B4237]/10'
                    : 'bg-[#FBF9F5] border-[#E8E2D5] hover:border-[#C4BEB1] hover:bg-[#FAF7F0]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-[#8C867A]">
                      0{index + 1}
                    </span>
                    <h3 className={`font-editorial text-2xl sm:text-3xl font-normal transition-colors ${
                      isActive ? 'text-[#1C1C1A]' : 'text-[#4A4742] group-hover:text-[#1C1C1A]'
                    }`}>
                      {service.title}
                    </h3>
                  </div>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    isActive ? 'bg-[#1C1C1A] text-white rotate-45' : 'bg-[#EAE4D6] text-[#5C574F] group-hover:bg-[#1C1C1A] group-hover:text-white'
                  }`}>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Expanded Details */}
                <div className={`overflow-hidden transition-all duration-300 ${
                  isActive ? 'max-h-96 opacity-100 mt-5 pt-4 border-t border-[#EFE9DC]' : 'max-h-0 opacity-0'
                }`}>
                  <p className="text-sm sm:text-base text-[#4A4742] font-light leading-relaxed mb-4">
                    {service.description[0]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5C574F] pt-2">
                    {service.capabilities.slice(0, 4).map((cap, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#5C6353] shrink-0" />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewAllServices();
                      }}
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1C1A] hover:text-[#5C6353] underline underline-offset-4 flex items-center gap-1.5"
                    >
                      <span>Explore Capability Details</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Dynamic Architectural Image Display */}
        <div className="lg:col-span-5 sticky top-28 hidden lg:block">
          <div className="relative aspect-4/5 overflow-hidden bg-[#1A1A18] shadow-md border border-[#E0D8C8]">
            <img
              key={activeService.image}
              src={activeService.image}
              alt={activeService.title}
              className="w-full h-full object-cover transition-opacity duration-500 animate-in fade-in zoom-in-95"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = "https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC01180-Copy-scaled.jpg";
              }}
            />
            {/* Editorial Caption Tag */}
            <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-[#141412] via-[#141412]/80 to-transparent text-[#FBF9F5]">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#A8A193] block mb-1">
                Verified Expertise
              </span>
              <p className="font-editorial text-xl font-light text-white">
                {activeService.tagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
