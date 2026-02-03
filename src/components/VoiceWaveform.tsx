'use client';

interface VoiceWaveformProps {
  className?: string;
  barCount?: number;
  color?: string;
}

export default function VoiceWaveform({
  className = '',
  barCount = 8,
  color = 'bg-pink-500'
}: VoiceWaveformProps) {
  return (
    <div className={`flex items-center justify-center gap-1 ${className}`}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          className={`voice-wave-bar w-1 h-8 rounded-full ${color}`}
          style={{
            height: `${Math.random() * 20 + 16}px`,
          }}
        />
      ))}
    </div>
  );
}
