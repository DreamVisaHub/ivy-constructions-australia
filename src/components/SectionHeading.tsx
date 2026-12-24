import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = ''
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-3 mb-3">
          <span className={`h-px w-8 ${light ? 'bg-[#968F80]' : 'bg-[#6E7364]'}`}></span>
          <p className={`text-xs md:text-sm uppercase tracking-[0.2em] font-semibold ${
            light ? 'text-[#C4BEB1]' : 'text-[#5C6353]'
          }`}>
            {eyebrow}
          </p>
        </div>
      )}
      <h2 className={`font-editorial text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.12] ${
        light ? 'text-[#FBF9F5]' : 'text-[#1C1C1A]'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base md:text-lg leading-relaxed font-light ${
          light ? 'text-[#B8B1A2]' : 'text-[#4A4742]'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
