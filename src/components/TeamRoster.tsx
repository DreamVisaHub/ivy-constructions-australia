import React, { useState } from 'react';
import { TEAM_DATA } from '../data/siteData';
import { ArrowUpRight } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamRosterProps {
  onSelectMember?: (member: TeamMember) => void;
  onViewAllTeam: () => void;
}

export const TeamRoster: React.FC<TeamRosterProps> = ({ onSelectMember, onViewAllTeam }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  const activeMember = TEAM_DATA[hoveredIndex] || TEAM_DATA[0];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Editorial Roster List */}
        <div className="lg:col-span-7 divide-y divide-[#E0D8C8] border-y border-[#E0D8C8]">
          {TEAM_DATA.map((member, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <div
                key={member.id}
                id={`team-roster-item-${member.slug}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => {
                  setHoveredIndex(index);
                  if (onSelectMember) onSelectMember(member);
                }}
                className={`py-5 sm:py-6 px-3 sm:px-4 flex items-center justify-between group cursor-pointer transition-colors duration-200 ${
                  isHovered ? 'bg-[#FFFFFF]' : 'hover:bg-[#FAF7F0]'
                }`}
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-xs text-[#8C867A]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className={`font-editorial text-2xl sm:text-3xl transition-colors ${
                      isHovered ? 'text-[#1C1C1A] font-normal' : 'text-[#3B3833] font-light'
                    }`}>
                      {member.name}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-[#736E65] mt-1 font-medium">
                      {member.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden md:inline-block text-[11px] text-[#8C867A] tracking-wider">
                    {member.credentials || 'Ivy Constructions'}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    isHovered ? 'bg-[#1C1C1A] text-white rotate-45' : 'bg-[#EAE4D6] text-[#736E65]'
                  }`}>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Portrait & Bio Side Preview */}
        <div className="lg:col-span-5 sticky top-28 hidden lg:block">
          <div className="bg-[#FFFFFF] border border-[#E0D8C8] p-6 shadow-xs space-y-6">
            <div className="relative aspect-4/5 overflow-hidden bg-[#1C1C1A] border border-[#E0D8C8]">
              <img
                src="https://ivyconstructions.com.au/wp-content/uploads/2024/08/DSC02135-1-scaled.jpg"
                alt="Ivy Constructions architectural delivery craft"
                className="w-full h-full object-cover filter contrast-105 transition-all duration-500 animate-in fade-in"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141412]/90 via-[#141412]/30 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-2 py-0.5 bg-black/60 text-[10px] font-mono uppercase tracking-widest text-[#E8E2D5] border border-white/20">
                  Site Leadership
                </span>
                <span className="text-[10px] font-mono text-[#A8A193]">
                  Collingwood, VIC
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-[10px] font-mono tracking-widest uppercase text-[#D0C7B7]">
                  {activeMember.credentials}
                </p>
                <p className="font-editorial text-lg text-[#FBF9F5] mt-1">
                  VBA Registered Commercial Builder
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-editorial text-2xl text-[#1C1C1A]">
                {activeMember.name}
              </h4>
              <p className="text-xs uppercase tracking-wider text-[#5C6353] font-semibold">
                {activeMember.role}
              </p>
              <p className="text-xs text-[#4A4742] leading-relaxed font-light line-clamp-4">
                {activeMember.bio[0]}
              </p>
            </div>

            <button
              onClick={onViewAllTeam}
              className="w-full py-2.5 bg-[#F5F2EA] border border-[#E0D8C8] text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1C1A] hover:bg-[#1C1C1A] hover:text-white transition-colors"
            >
              View Full Team Directory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
