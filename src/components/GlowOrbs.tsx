'use client';

interface GlowOrbsProps {
  className?: string;
}

export default function GlowOrbs({ className = '' }: GlowOrbsProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <div className="glow-orb absolute -top-40 -left-40 w-96 h-96 bg-violet-500/30 rounded-full" />
      <div className="glow-orb absolute top-1/3 -right-20 w-80 h-80 bg-pink-500/20 rounded-full" style={{ animationDelay: '1s' }} />
      <div className="glow-orb absolute -bottom-20 left-1/3 w-72 h-72 bg-blue-500/20 rounded-full" style={{ animationDelay: '2s' }} />
    </div>
  );
}
