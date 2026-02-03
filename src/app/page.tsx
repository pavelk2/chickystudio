import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';
import VoiceWaveform from '@/components/VoiceWaveform';
import GlowOrbs from '@/components/GlowOrbs';
import StarField from '@/components/StarField';
import LogoStrip from '@/components/LogoStrip';
import PhoneMockup from '@/components/PhoneMockup';

const tutorExamples = [
  { emoji: '🇪🇸', name: 'Spanish Tutor', style: 'playful & flirty' },
  { emoji: '🏛', name: 'Stoic Philosophy Mentor', style: 'wise & challenging' },
  { emoji: '💼', name: 'Startup Pitch Coach', style: 'direct & encouraging' },
];

const createExamples = [
  { emoji: '🇫🇷', title: 'French tutor', desc: 'who corrects gently' },
  { emoji: '🇯🇵', title: 'Japanese tutor', desc: 'obsessed with anime slang' },
  { emoji: '🧠', title: 'Critical thinking', desc: 'coach' },
  { emoji: '🏛', title: 'Philosophy tutor', desc: 'who argues back' },
  { emoji: '💼', title: 'Job interview', desc: 'simulator' },
  { emoji: '🎭', title: 'Storytelling', desc: 'mentor' },
];

const howItWorks = [
  {
    step: '01',
    title: 'Define the character',
    desc: 'Personality, tone, teaching style',
  },
  {
    step: '02',
    title: 'Choose what it teaches',
    desc: 'Language, skill, theme, or mindset',
  },
  {
    step: '03',
    title: 'Share it with the world',
    desc: 'One link. Anyone can talk to it.',
  },
];

const voiceBenefits = [
  'Real conversation, not exercises',
  'Instant feedback',
  'No fear, no judgment',
  'Practice anytime, anywhere',
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] relative">
      <GlowOrbs />
      <StarField />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="hero-headline mb-6">
                Create a Voice AI Tutor{' '}
                <span className="gradient-text">in 60 Seconds.</span>
              </h1>
              <p className="subheadline mb-8 max-w-xl mx-auto lg:mx-0">
                Give it a personality, a curriculum, and a voice.
                <br />
                Teach languages, skills, or ideas — through real conversation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <CTAButton href="/create">Create Your Tutor</CTAButton>
                <CTAButton href="/explore" variant="secondary">See Examples</CTAButton>
              </div>

              {/* Voice waveform */}
              <div className="mt-12 flex items-center gap-4 justify-center lg:justify-start">
                <VoiceWaveform className="opacity-60" />
                <span className="text-white/40 text-sm">Voice-first learning</span>
              </div>
            </div>

            {/* Floating cards */}
            <div className="relative h-80 lg:h-auto hidden lg:block">
              {tutorExamples.map((tutor, i) => (
                <div
                  key={i}
                  className={`glass-card p-4 absolute ${
                    i === 0 ? 'right-20 top-0 animate-float' :
                    i === 1 ? 'right-0 top-32 animate-float-delay-1' :
                    'right-32 top-56 animate-float-delay-2'
                  }`}
                  style={{ minWidth: '220px' }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{tutor.emoji}</span>
                    <div>
                      <p className="font-medium">{tutor.name}</p>
                      <p className="text-sm text-white/60">{tutor.style}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Logo Strip */}
      <LogoStrip />

      {/* How It Works */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            From idea to talking tutor — <span className="gradient-text">instantly.</span>
          </h2>
          <p className="text-center text-white/50 mb-16">No code. No setup. No friction.</p>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((item, i) => (
              <GlassCard key={i} className="text-center">
                <span className="text-5xl font-bold gradient-text-blue opacity-30">{item.step}</span>
                <h3 className="text-xl font-semibold mt-4 mb-2">{item.title}</h3>
                <p className="text-white/60">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Create */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            What you can <span className="gradient-text">create</span>
          </h2>
          <p className="text-center text-white/50 mb-16">
            If it can be taught through conversation — you can build it.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {createExamples.map((item, i) => (
              <GlassCard key={i} className="flex items-start gap-4">
                <span className="text-3xl">{item.emoji}</span>
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-white/60">{item.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Voice Changes Everything */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="section-headline mb-6">
                Learning happens <span className="gradient-text">when you speak.</span>
              </h2>
              <ul className="space-y-4">
                {voiceBenefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white/80">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard className="p-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3">Creators & Teachers</h3>
              <p className="text-white/60">
                Turn your knowledge into a talking tutor.
                <br />Share it. Teach at scale.
              </p>
            </GlassCard>

            <GlassCard className="p-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-3">Learners</h3>
              <p className="text-white/60">
                Talk your way to fluency, confidence, and understanding.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-2xl md:text-3xl text-white/70 font-light leading-relaxed">
            "Imagine millions of tutors — each with a unique{' '}
            <span className="text-white font-medium">voice</span>,{' '}
            <span className="text-white font-medium">style</span>, and{' '}
            <span className="text-white font-medium">soul</span>."
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <span className="px-4 py-2 glass-card text-sm text-white/60">Built by ChickyTutor</span>
            <span className="px-4 py-2 glass-card text-sm text-white/60">Voice-first learning</span>
            <span className="px-4 py-2 glass-card text-sm text-white/60">Made for humans</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 relative">
        <StarField starCount={30} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="hero-headline mb-6">
            The fastest way to teach — and learn —{' '}
            <span className="gradient-text">through conversation.</span>
          </h2>
          <p className="subheadline mb-10">It takes less than a minute.</p>
          <CTAButton href="/create" className="text-lg px-10 py-5">
            Create Your AI Tutor Now
          </CTAButton>
        </div>
      </section>

      <Footer />
    </main>
  );
}
