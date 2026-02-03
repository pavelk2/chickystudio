import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTAButton from '@/components/CTAButton';
import GlassCard from '@/components/GlassCard';
import VoiceWaveform from '@/components/VoiceWaveform';
import GlowOrbs from '@/components/GlowOrbs';
import StarField from '@/components/StarField';
import LogoStrip from '@/components/LogoStrip';

const tutorCategories = [
  {
    category: 'Languages',
    tutors: ['French', 'Spanish', 'Japanese', 'Mandarin'],
    emoji: '🌍',
  },
  {
    category: 'Skills',
    tutors: ['Public Speaking', 'Sales', 'Negotiation', 'Interviews'],
    emoji: '💼',
  },
  {
    category: 'Knowledge',
    tutors: ['Philosophy', 'History', 'Science', 'Literature'],
    emoji: '📚',
  },
  {
    category: 'Mindset',
    tutors: ['Stoicism', 'Meditation', 'Confidence', 'Creativity'],
    emoji: '🧠',
  },
];

const benefits = [
  {
    title: 'Design the personality',
    desc: 'Strict or gentle? Funny or serious? You decide how your tutor talks.',
    icon: '🎭',
  },
  {
    title: 'Define the curriculum',
    desc: 'What should it teach? From beginner basics to advanced mastery.',
    icon: '📋',
  },
  {
    title: 'Set the voice',
    desc: 'Choose how your tutor sounds — formal, casual, or somewhere in between.',
    icon: '🎤',
  },
  {
    title: 'Share with one link',
    desc: 'Anyone with the link can start learning immediately.',
    icon: '🔗',
  },
];

const useCases = [
  { title: 'Language learning', desc: 'Conversational practice with native-level tutors' },
  { title: 'Interview prep', desc: 'Mock interviews with realistic feedback' },
  { title: 'Public speaking', desc: 'Practice speeches and get pronunciation help' },
  { title: 'Debate training', desc: 'Argue ideas with tutors who push back' },
  { title: 'Sales roleplay', desc: 'Handle objections and close deals' },
  { title: 'Philosophy discussions', desc: 'Explore ideas through dialogue' },
];

export default function VoiceAITutorsPage() {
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
              <VoiceWaveform barCount={5} className="scale-75" />
              <span className="text-sm text-pink-400">Voice-First Learning</span>
            </div>

            <h1 className="hero-headline mb-6">
              The{' '}
              <span className="gradient-text">Lovable</span>
              {' '}for Voice AI Tutors
            </h1>

            <p className="subheadline mb-8 max-w-2xl mx-auto">
              Create AI tutors that teach through conversation.
              Any subject. Any style. In under a minute.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton href="/create">Create Your Tutor</CTAButton>
              <CTAButton href="/explore" variant="secondary">Browse Gallery</CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Voice Visualization */}
      <section className="py-16 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-8 flex items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
              </svg>
            </div>
            <VoiceWaveform barCount={12} color="bg-gradient-to-r from-pink-500 to-violet-500" />
            <span className="text-white/60 text-lg">Teaching through natural conversation</span>
          </div>
        </div>
      </section>

      {/* Logo Strip */}
      <LogoStrip />

      {/* Categories */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            Tutors for <span className="gradient-text">everything</span>
          </h2>
          <p className="text-center text-white/50 mb-16">
            If it can be learned through conversation, you can create a tutor for it.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutorCategories.map((cat, i) => (
              <GlassCard key={i} className="p-6">
                <span className="text-4xl mb-4 block">{cat.emoji}</span>
                <h3 className="font-semibold text-lg mb-3">{cat.category}</h3>
                <ul className="space-y-2">
                  {cat.tutors.map((tutor, j) => (
                    <li key={j} className="text-sm text-white/60 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                      {tutor}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <h2 className="section-headline text-center mb-16">
            Build a tutor in <span className="gradient-text">four steps</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, i) => (
              <GlassCard key={i} className="p-8 flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">{benefit.icon}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-white/60">{benefit.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-headline text-center mb-4">
            Perfect for <span className="gradient-text-blue">these use cases</span>
          </h2>
          <p className="text-center text-white/50 mb-16">
            Voice tutors excel where practice and repetition matter most.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {useCases.map((useCase, i) => (
              <GlassCard key={i} className="p-6">
                <h3 className="font-semibold mb-2">{useCase.title}</h3>
                <p className="text-sm text-white/60">{useCase.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Creator Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard className="p-10">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">For Creators</h3>
              <p className="text-white/60 mb-6">
                Turn your expertise into a scalable teaching tool.
                Create once, teach thousands.
              </p>
              <CTAButton href="/create">Start Creating</CTAButton>
            </GlassCard>

            <GlassCard className="p-10">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">For Learners</h3>
              <p className="text-white/60 mb-6">
                Find a tutor that matches your learning style.
                Practice without pressure.
              </p>
              <CTAButton href="/explore" variant="secondary">Explore Tutors</CTAButton>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 relative">
        <StarField starCount={30} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="hero-headline mb-6">
            Voice is the future of{' '}
            <span className="gradient-text">learning.</span>
          </h2>
          <p className="subheadline mb-10">
            Create a tutor that teaches through conversation. It takes less than a minute.
          </p>
          <CTAButton href="/create" className="text-lg px-10 py-5">
            Create Your Voice AI Tutor
          </CTAButton>
        </div>
      </section>

      <Footer />
    </main>
  );
}
