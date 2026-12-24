import React, { useState } from 'react';
import { APPROACH_STAGES } from '../data/siteData';
import { Check, ArrowRight } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  const [activeStage, setActiveStage] = useState(0);

  const stage = APPROACH_STAGES[activeStage];

  return (
    <div className="w-full space-y-12">
      {/* Horizontal Progress Nav */}
      <div className="relative">
        <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-[#D9D2C3] -translate-y-1/2 z-0" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 relative z-10">
          {APPROACH_STAGES.map((item, index) => {
            const isSelected = activeStage === index;
            const isCompleted = activeStage > index;
            return (
              <button
                key={item.step}
                id={`approach-step-btn-${item.step}`}
                onClick={() => setActiveStage(index)}
                className={`p-3 text-left transition-all duration-300 border flex flex-col justify-between h-28 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1C1C1A] text-[#FBF9F5] border-[#1C1C1A] shadow-sm'
                    : 'bg-[#FBF9F5] text-[#4A4742] border-[#E2DAC8] hover:border-[#8C867A]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`font-mono text-xs font-semibold ${
                    isSelected ? 'text-[#C4BEB1]' : 'text-[#8C867A]'
                  }`}>
                    {item.step}
                  </span>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                    isSelected
                      ? 'bg-[#FBF9F5] text-[#1C1C1A]'
                      : isCompleted
                      ? 'bg-[#7A856D] text-white'
                      : 'border border-[#C4BEB1] text-[#8C867A]'
                  }`}>
                    {isCompleted ? <Check className="w-3 h-3" /> : index + 1}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#8C867A] mb-0.5">Stage</p>
                  <p className={`text-xs font-semibold tracking-wide truncate ${
                    isSelected ? 'text-white' : 'text-[#1C1C1A]'
                  }`}>
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Detailed Stage Card */}
      <div className="bg-[#FFFFFF] border border-[#E0D8C8] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
        <div className="absolute -right-8 -bottom-10 font-editorial text-[160px] font-bold text-[#F5F2EA] select-none pointer-events-none">
          {stage.step}
        </div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] px-2.5 py-1 bg-[#1C1C1A] text-white">
              {stage.number}
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-[#6E7364] font-semibold">
              {stage.subtitle}
            </span>
          </div>

          <h3 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-light text-[#1C1C1A] leading-tight">
            {stage.title}: Disciplined Architectural Planning
          </h3>

          <p className="text-base sm:text-lg text-[#4A4742] font-light leading-relaxed">
            {stage.description}
          </p>

          <div className="pt-4 border-t border-[#EAE4D6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#2C342C]">
              <span className="w-2 h-2 rounded-full bg-[#5C6353]" />
              <span>Key Delivery Benchmark:</span>
              <span className="text-[#1C1C1A] font-normal">{stage.keyAction}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeStage === 0}
                onClick={() => setActiveStage(Math.max(0, activeStage - 1))}
                className="px-3 py-1.5 border border-[#D9D2C3] text-xs uppercase tracking-wider text-[#4A4742] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#F5F2EA]"
              >
                Previous
              </button>
              <button
                disabled={activeStage === APPROACH_STAGES.length - 1}
                onClick={() => setActiveStage(Math.min(APPROACH_STAGES.length - 1, activeStage + 1))}
                className="px-4 py-1.5 bg-[#1C1C1A] text-white text-xs uppercase tracking-wider disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#343B30] flex items-center gap-1.5"
              >
                <span>Next Stage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
