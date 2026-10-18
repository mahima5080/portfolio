import React from 'react';

export const Navigation: React.FC = () => {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 select-none">
      {/* Floating Centered Frosted-Glass Navigation Pill */}
      <nav
        className="flex items-center space-x-1 sm:space-x-3 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full border border-white/20 shadow-2xl transition-all duration-300"
        style={{
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.25), inset 0 0 0 1px rgba(255, 255, 255, 0.15)',
        }}
      >
        <a
          href="#projects"
          className="px-3 py-1 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-white/80 hover:text-white hover:bg-white/15 rounded-full transition-all duration-200"
        >
          [WORK]
        </a>

        <span className="text-white/30 text-xs select-none">•</span>

        <a
          href="#about"
          className="px-3 py-1 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-white/80 hover:text-white hover:bg-white/15 rounded-full transition-all duration-200"
        >
          [ABOUT]
        </a>

        <span className="text-white/30 text-xs select-none">•</span>

        <a
          href="#contact"
          className="px-3 py-1 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-white/80 hover:text-white hover:bg-white/15 rounded-full transition-all duration-200"
        >
          [CONTACT]
        </a>
      </nav>
    </header>
  );
};
