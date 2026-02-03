'use client';

const tutorExamples = [
  { emoji: '🇪🇸', name: 'Spanish Tutor', style: 'playful & flirty' },
  { emoji: '🏛', name: 'Stoic Philosophy Mentor', style: 'wise & challenging' },
  { emoji: '💼', name: 'Startup Pitch Coach', style: 'direct & encouraging' },
];

interface FloatingCardsProps {
  className?: string;
}

export default function FloatingCards({ className = '' }: FloatingCardsProps) {
  return (
    <div className={`relative ${className}`}>
      {tutorExamples.map((tutor, i) => (
        <div
          key={i}
          className={`glass-card p-4 absolute ${
            i === 0 ? 'left-0 top-0 animate-float' :
            i === 1 ? 'left-20 top-24 animate-float-delay-1' :
            'left-8 top-48 animate-float-delay-2'
          }`}
          style={{ minWidth: '200px' }}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{tutor.emoji}</span>
            <div>
              <p className="font-medium text-sm">{tutor.name}</p>
              <p className="text-xs text-white/60">{tutor.style}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
