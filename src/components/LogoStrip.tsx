'use client';

const logos = [
  'Superlist',
  'Ballpark',
  'Perplexity',
  'Ramp',
  'Flodesk',
  'Plain',
  'Visual Electric',
];

interface LogoStripProps {
  className?: string;
}

export default function LogoStrip({ className = '' }: LogoStripProps) {
  return (
    <div className={`logo-strip py-8 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-white/40 text-sm mb-8">Trusted by educators and creators worldwide</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {logos.map((logo, i) => (
            <span
              key={i}
              className="text-white/30 font-semibold text-lg hover:text-white/50 transition-colors"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
