import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';
import VoiceWaveform from '@/components/VoiceWaveform';
import GlowOrbs from '@/components/GlowOrbs';
import StarField from '@/components/StarField';
import LogoStrip from '@/components/LogoStrip';
import PhoneMockup from '@/components/PhoneMockup';

const languageTutors = [
  { flag: '🇫🇷', language: 'French', personality: 'Patient & encouraging' },
  { flag: '🇪🇸', language: 'Spanish', personality: 'Playful & flirty' },
  { flag: '🇯🇵', language: 'Japanese', personality: 'Anime-obsessed' },
  { flag: '🇩🇪', language: 'German', personality: 'Precise & thorough' },
  { flag: '🇮🇹', language: 'Italian', personality: 'Expressive & warm' },
  { flag: '🇰🇷', language: 'Korean', personality: 'K-drama inspired' },
  { flag: '🇨🇳', language: 'Mandarin', personality: 'Calm & methodical' },
  { flag: '🇵🇹', language: 'Portuguese', personality: 'Rhythmic & musical' },
];

const features = [
  {
    icon: '🎭',
    title: 'Unique Personalities',
    desc: 'Every tutor has its own character, making conversations feel natural and engaging.',
  },
  {
    icon: '🎯',
    title: 'Adaptive Learning',
    desc: 'Your tutor adjusts to your level, pushing you just enough to grow.',
  },
  {
    icon: '🔄',
    title: 'Instant Corrections',
    desc: 'Get real-time feedback on pronunciation, grammar, and vocabulary.',
  },
  {
    icon: '🌍',
    title: 'Cultural Context',
    desc: 'Learn not just the language, but the culture and nuances behind it.',
  },
];

const testimonials = [
  {
    quote: "I've tried dozens of language apps. Nothing compares to actually speaking with my AI tutor.",
    author: 'Maria S.',
    role: 'Learning Spanish',
  },
  {
    quote: "My Japanese tutor gets my anime references. That's when I knew this was different.",
    author: 'Alex K.',
    role: 'Learning Japanese',
  },
];

export default function LanguageTutorsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] relative">
      <GlowOrbs />
      <StarField />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8">
              <span className="text-sm text-pink-400">Lovable for Voice AI</span>
            </div>

            <h1 className="hero-headline mb-6">
              The{' '}
              <span className="gradient-text">Lovable</span>
              {' '}for Voice AI Language Tutors
            </h1>

            <p className="subheadline mb-8 max-w-2xl mx-auto">
              Create a language tutor with any personality, for any language.
              Share it with learners worldwide. Make language learning feel like conversation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/create">Create a Language Tutor</CTAButton>
              <CTAButton href="/explore" variant="secondary">Explore Tutors</CTAButton>
            </div>

            {/* Language flags */}
            <div className="flex flex-wrap justify-center gap-3 mt-12">
              {languageTutors.slice(0, 6).map((tutor, i) => (
                <span key={i} className="text-3xl animate-float" style={{ animationDelay: `${i * 0.2}s` }}>
                  {tutor.flag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Logo Strip */}
      <LogoStrip />

      {/* Language Grid */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            Any language. <span className="gradient-text">Any personality.</span>
          </h2>
          <p className="text-center text-white/50 mb-16">
            From strict grammar coaches to laid-back conversation partners.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {languageTutors.map((tutor, i) => (
              <GlassCard key={i} className="text-center p-6">
                <span className="text-5xl mb-4 block">{tutor.flag}</span>
                <h3 className="font-semibold text-lg">{tutor.language}</h3>
                <p className="text-sm text-white/50 mt-1">{tutor.personality}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes It Different */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-headline mb-6">
                Not just another{' '}
                <span className="gradient-text">language app.</span>
              </h2>
              <p className="text-white/60 mb-8">
                Traditional apps drill you with exercises. We give you a conversation partner
                who actually cares about your progress — and has a personality you&apos;ll love talking to.
              </p>

              <div className="space-y-6">
                {features.map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-2xl">{feature.icon}</span>
                    <div>
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-white/60 text-sm">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* For Creators */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <GlassCard className="p-12 text-center">
            <h2 className="section-headline mb-6">
              Built for <span className="gradient-text">language creators</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto mb-8">
              Whether you&apos;re a polyglot, language teacher, or just passionate about sharing
              your native tongue — create a tutor and help millions learn through conversation.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">60s</div>
                <p className="text-white/50 text-sm">To create a tutor</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">0</div>
                <p className="text-white/50 text-sm">Code required</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text mb-2">∞</div>
                <p className="text-white/50 text-sm">Learners can access</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, i) => (
              <GlassCard key={i} className="p-8">
                <VoiceWaveform className="opacity-40 mb-6" barCount={6} />
                <p className="text-lg text-white/80 mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-white/50">{testimonial.role}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 relative">
        <StarField starCount={30} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="hero-headline mb-6">
            The fastest way to create{' '}
            <span className="gradient-text">language tutors.</span>
          </h2>
          <p className="subheadline mb-10">
            Give learners a conversation partner they&apos;ll actually want to talk to.
          </p>
          <CTAButton href="/create" className="text-lg px-10 py-5">
            Create Your Language Tutor
          </CTAButton>
        </div>
      </section>

      <Footer />
    </main>
  );
}
