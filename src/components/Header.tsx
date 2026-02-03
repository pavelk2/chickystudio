'use client';

import Link from 'next/link';

interface HeaderProps {
  transparent?: boolean;
}

export default function Header({ transparent = true }: HeaderProps) {
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${transparent ? 'bg-transparent' : 'glass-panel'}`}>
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">CT</span>
          </div>
          <span className="font-semibold text-lg">ChickyTutor</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/create" className="text-white/70 hover:text-white transition-colors">
            Create
          </Link>
          <Link href="/explore" className="text-white/70 hover:text-white transition-colors">
            Explore
          </Link>
          <Link href="/pricing" className="text-white/70 hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="/about" className="text-white/70 hover:text-white transition-colors">
            About
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login" className="text-white/70 hover:text-white transition-colors hidden sm:block">
            Log in
          </Link>
          <Link href="/signup" className="cta-button text-sm py-2 px-5">
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}
