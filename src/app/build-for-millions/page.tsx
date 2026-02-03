import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';
import VoiceWaveform from '@/components/VoiceWaveform';
import GlowOrbs from '@/components/GlowOrbs';
import StarField from '@/components/StarField';
import LogoStrip from '@/components/LogoStrip';

const impactStats = [
  { number: '60', unit: 'seconds', desc: 'to create a tutor' },
  { number: '∞', unit: 'learners', desc: 'can access it' },
  { number: '24/7', unit: '', desc: 'always available' },
  { number: '0', unit: 'code', desc: 'required' },
];

const tutorShowcase = [
  { emoji: '🇪🇸', name: 'Maria', subject: 'Spanish Conversation', learners: '12.4K' },
  { emoji: '🧘', name: 'Sage', subject: 'Mindfulness & Meditation', learners: '8.7K' },
  { emoji: '💼', name: 'Alex', subject: 'Interview Preparation', learners: '15.2K' },
  { emoji: '🎸', name: 'Jazz', subject: 'Music Theory', learners: '6.3K' },
  { emoji: '📊', name: 'Data', subject: 'Statistics & Analytics', learners: '9.1K' },
  { emoji: '🏛', name: 'Marcus', subject: 'Stoic Philosophy', learners: '7.8K' },
];

const creatorBenefits = [
  {
    title: 'Reach millions',
    desc: 'Your tutor is available to anyone, anywhere, anytime. Scale your teaching without limits.',
    icon: '🌍',
  },
  {
    title: 'Teach while you sleep',
    desc: 'Your AI tutor handles conversations 24/7. Wake up to thousands of learning sessions.',
    icon: '🌙',
  },
  {
    title: 'No technical skills needed',
    desc: 'If you can describe what you want to teach, you can create a tutor. That simple.',
    icon: '✨',
  },
  {
    title: 'Iterate and improve',
    desc: 'Refine your tutor based on real conversations. Make it better over time.',
    icon: '🔄',
  },
];

const voices = [
  'Teachers wanting to reach more students',
  'Experts ready to share their knowledge',
  'Creators building educational content',
  'Coaches scaling their practice',
  'Parents teaching their children',
  'Anyone with something to share',
];

export default function BuildForMillionsPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] relative">
      <GlowOrbs />
      <StarField />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-5xl mx-auto">
            <h1 className="hero-headline mb-6">
              Build a Voice AI Tutor{' '}
              <span className="gradient-text">in 60 Seconds</span>
              <br />
              and Let Millions Learn With It
            </h1>

            <p className="subheadline mb-8 max-w-2xl mx-auto">
              Your knowledge deserves to reach everyone.
              Create a tutor once, and let it teach the world through conversation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/create">Build Your Tutor Now</CTAButton>
              <CTAButton href="/explore" variant="secondary">See What Others Built</CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="glass-panel p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {impactStats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold gradient-text">
                    {stat.number}
                    {stat.unit && <span className="text-xl ml-1">{stat.unit}</span>}
                  </div>
                  <p className="text-white/50 text-sm mt-2">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Logo Strip */}
      <LogoStrip />

      {/* Tutor Showcase */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            Tutors already <span className="gradient-text">teaching millions</span>
          </h2>
          <p className="text-center text-white/50 mb-16">
            Join the creators who are scaling education with voice AI.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {tutorShowcase.map((tutor, i) => (
              <GlassCard key={i} className="p-6 flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500/20 to-violet-500/20 flex items-center justify-center">
                  <span className="text-3xl">{tutor.emoji}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{tutor.name}</h3>
                  <p className="text-sm text-white/60">{tutor.subject}</p>
                  <p className="text-xs text-pink-400 mt-1">{tutor.learners} learners</p>
                </div>
                <VoiceWaveform barCount={4} className="opacity-40" />
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Build */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-headline text-center mb-16">
            Why creators <span className="gradient-text-blue">love this</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {creatorBenefits.map((benefit, i) => (
              <GlassCard key={i} className="p-8">
                <span className="text-4xl mb-4 block">{benefit.icon}</span>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-white/60">{benefit.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-12">
            <h2 className="section-headline text-center mb-8">
              Built for <span className="gradient-text">everyone with knowledge to share</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {voices.map((voice, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-500" />
                  <span className="text-white/80">{voice}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Scale Story */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block mb-8">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center">
                <span className="text-4xl">👤</span>
              </div>
              <svg className="w-8 h-8 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                <span className="text-4xl">🤖</span>
              </div>
              <svg className="w-8 h-8 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="flex -space-x-4">
                {['👨', '👩', '👦', '👧', '👴'].map((emoji, i) => (
                  <div key={i} className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/50 to-violet-500/50 flex items-center justify-center border-2 border-[#0a0a0f]">
                    <span className="text-xl">{emoji}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h3 className="text-2xl font-semibold mb-4">
            You → AI Tutor → <span className="gradient-text">Millions of learners</span>
          </h3>
          <p className="text-white/60 max-w-2xl mx-auto">
            Your expertise becomes an AI that can teach 24/7, in any language,
            to anyone in the world. That&apos;s the power of voice-first education.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 relative">
        <StarField starCount={40} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="hero-headline mb-6">
            Your knowledge can{' '}
            <span className="gradient-text">change the world.</span>
          </h2>
          <p className="subheadline mb-10">
            Build a tutor in 60 seconds. Teach millions for a lifetime.
          </p>
          <CTAButton href="/create" className="text-lg px-10 py-5">
            Start Building Now
          </CTAButton>
          <p className="text-white/40 text-sm mt-6">
            No credit card required. No code needed.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
