import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';
import VoiceWaveform from '@/components/VoiceWaveform';
import GlowOrbs from '@/components/GlowOrbs';
import StarField from '@/components/StarField';
import LogoStrip from '@/components/LogoStrip';

const principles = [
  {
    title: 'Conversation over lecture',
    desc: 'True learning happens through dialogue, not passive consumption.',
    icon: '💬',
  },
  {
    title: 'Personalization at scale',
    desc: 'Every learner deserves a tutor that adapts to their needs.',
    icon: '🎯',
  },
  {
    title: 'Available to everyone',
    desc: 'Quality education shouldn\'t depend on geography or wealth.',
    icon: '🌍',
  },
  {
    title: 'Created by anyone',
    desc: 'The best teachers aren\'t always in classrooms.',
    icon: '✨',
  },
];

const timeline = [
  { year: 'Past', title: 'One teacher, one classroom', desc: 'Limited reach, limited time' },
  { year: 'Present', title: 'One video, millions of views', desc: 'Scalable but passive' },
  { year: 'Future', title: 'One tutor, millions of conversations', desc: 'Scalable AND personal' },
];

const visionPoints = [
  'A world where anyone can create educational experiences',
  'Where every learner has a patient, tireless mentor',
  'Where knowledge flows through conversation, not just content',
  'Where education is as natural as talking to a friend',
];

const creatorTypes = [
  { emoji: '👨‍🏫', title: 'Teachers', desc: 'Extend your classroom to the world' },
  { emoji: '🎓', title: 'Experts', desc: 'Share specialized knowledge at scale' },
  { emoji: '🌍', title: 'Polyglots', desc: 'Help millions learn your languages' },
  { emoji: '📚', title: 'Authors', desc: 'Bring your books to life through dialogue' },
  { emoji: '💼', title: 'Coaches', desc: 'Scale your practice without limits' },
  { emoji: '🧠', title: 'Thinkers', desc: 'Spread ideas through conversation' },
];

export default function FutureOfEducationPage() {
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
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-white/70">The future is being built</span>
            </div>

            <h1 className="hero-headline mb-6">
              Create for the{' '}
              <span className="gradient-text">Future of Education</span>
            </h1>

            <p className="subheadline mb-8 max-w-2xl mx-auto">
              Education is evolving from passive consumption to active conversation.
              Be part of creating what comes next.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/create">Start Creating</CTAButton>
              <CTAButton href="/about" variant="secondary">Learn Our Vision</CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Voice Visualization */}
      <section className="py-12 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-12 text-center">
            <VoiceWaveform barCount={16} className="mb-8 justify-center" />
            <p className="text-2xl text-white/80 font-light">
              &ldquo;The future of education is a conversation.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* Logo Strip */}
      <LogoStrip />

      {/* Principles */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            What we <span className="gradient-text">believe</span>
          </h2>
          <p className="text-center text-white/50 mb-16">
            The principles guiding the future of learning.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {principles.map((principle, i) => (
              <GlassCard key={i} className="p-8 flex gap-6">
                <span className="text-4xl">{principle.icon}</span>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{principle.title}</h3>
                  <p className="text-white/60">{principle.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-headline text-center mb-16">
            The evolution of <span className="gradient-text-blue">teaching</span>
          </h2>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-pink-500/50 via-violet-500/50 to-blue-500/50 hidden md:block" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div key={i} className={`flex items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <GlassCard className={`p-8 flex-1 ${i === timeline.length - 1 ? 'border-pink-500/30' : ''}`}>
                    <span className={`text-sm font-semibold ${i === timeline.length - 1 ? 'gradient-text' : 'text-white/40'}`}>
                      {item.year}
                    </span>
                    <h3 className="text-xl font-semibold mt-2 mb-2">{item.title}</h3>
                    <p className="text-white/60">{item.desc}</p>
                  </GlassCard>

                  <div className="w-4 h-4 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 hidden md:block relative z-10" />

                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-12">
            <h2 className="section-headline text-center mb-8">
              We&apos;re building towards <span className="gradient-text">a vision</span>
            </h2>

            <div className="space-y-4">
              {visionPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/5">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-white/80 text-lg">{point}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Creator Types */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            Join the <span className="gradient-text">creators</span> shaping education
          </h2>
          <p className="text-center text-white/50 mb-16">
            You don&apos;t need to be in a classroom to change how the world learns.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {creatorTypes.map((creator, i) => (
              <GlassCard key={i} className="p-6 text-center">
                <span className="text-5xl mb-4 block">{creator.emoji}</span>
                <h3 className="font-semibold text-lg mb-2">{creator.title}</h3>
                <p className="text-sm text-white/60">{creator.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto Quote */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <span className="text-9xl text-white/5 absolute -top-12 left-0">&ldquo;</span>
            <p className="text-2xl md:text-3xl text-white/80 font-light leading-relaxed relative z-10">
              We believe every person has something worth teaching,
              and every person deserves a mentor who speaks their language,
              understands their pace, and never runs out of patience.
            </p>
            <span className="text-9xl text-white/5 absolute -bottom-20 right-0">&rdquo;</span>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <span className="glass-card px-4 py-2 text-sm text-white/60">Voice-first</span>
            <span className="glass-card px-4 py-2 text-sm text-white/60">Creator-powered</span>
            <span className="glass-card px-4 py-2 text-sm text-white/60">Globally accessible</span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 relative">
        <StarField starCount={50} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="hero-headline mb-6">
            Help us build the{' '}
            <span className="gradient-text">future of education.</span>
          </h2>
          <p className="subheadline mb-10">
            Create a tutor. Share your knowledge. Change how the world learns.
          </p>
          <CTAButton href="/create" className="text-lg px-10 py-5">
            Start Creating Today
          </CTAButton>
          <p className="text-white/40 text-sm mt-6">
            Join thousands of creators already building the future.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
