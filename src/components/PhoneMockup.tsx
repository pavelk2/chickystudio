'use client';

import VoiceWaveform from './VoiceWaveform';

interface PhoneMockupProps {
  className?: string;
}

export default function PhoneMockup({ className = '' }: PhoneMockupProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Phone frame */}
      <div className="glass-panel w-64 h-[500px] rounded-[40px] p-3 mx-auto">
        {/* Screen */}
        <div className="bg-black/80 rounded-[32px] h-full w-full overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl" />

          {/* Content */}
          <div className="pt-12 px-4 h-full flex flex-col">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl">🇫🇷</span>
              </div>
              <h4 className="font-semibold">French Tutor</h4>
              <p className="text-xs text-white/50">Gentle & encouraging</p>
            </div>

            {/* Chat messages */}
            <div className="flex-1 space-y-3 text-sm">
              <div className="glass-card p-3 rounded-2xl rounded-bl-none max-w-[80%]">
                <p className="text-white/80">Bonjour! Comment allez-vous?</p>
              </div>
              <div className="glass-card p-3 rounded-2xl rounded-br-none max-w-[80%] ml-auto bg-pink-500/20">
                <p className="text-white/80">Je vais bien, merci!</p>
              </div>
              <div className="glass-card p-3 rounded-2xl rounded-bl-none max-w-[80%]">
                <p className="text-white/80">Excellent! Votre prononciation s'améliore.</p>
              </div>
            </div>

            {/* Voice input */}
            <div className="pb-6 pt-4">
              <div className="glass-card p-4 rounded-full flex items-center justify-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                    <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                  </svg>
                </div>
                <VoiceWaveform barCount={6} className="flex-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
