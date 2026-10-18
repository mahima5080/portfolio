import React, { useState } from 'react';
import { CharacterCanvas } from './CharacterCanvas';
import { ArrowUpRight, Eye, Activity } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [telemetry, setTelemetry] = useState<{
    angleDeg: number;
    frameIndex: number;
    isDeadzone: boolean;
    compassLabel: string;
    fps: number;
  }>({
    angleDeg: 0,
    frameIndex: 0,
    isDeadzone: true,
    compassLabel: 'DIRECT EYE CONTACT (CENTER)',
    fps: 60,
  });

  return (
    <section
      id="hero"
      className="relative w-screen h-screen min-h-screen overflow-hidden bg-[#c20c08] text-white select-none"
      style={{
        transform: 'none',
      }}
    >
      {/* Full-Screen Canvas covering 100vw x 100vh */}
      <div className="absolute inset-0 w-full h-full z-0">
        <CharacterCanvas
          onTrackingUpdate={setTelemetry}
          className="w-full h-full"
        />
      </div>

      {/* Subtle Bottom Ambient Gradient so typography reads crisp without altering background */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(to top, rgba(160, 10, 7, 0.75) 0%, rgba(194, 12, 8, 0.2) 35%, rgba(194, 12, 8, 0) 65%)',
        }}
      />

      {/* Top-Right Live Eye Contact / Tracking Badge */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-10 z-20 pointer-events-none">
        <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-white text-[11px] font-mono shadow-xl">
          {telemetry.isDeadzone ? (
            <>
              <Eye className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="text-emerald-300 font-semibold tracking-wider uppercase text-[10px]">
                Eye Contact
              </span>
            </>
          ) : (
            <>
              <Activity className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span className="text-white/80 font-mono tracking-wider text-[10px]">
                Tracking {telemetry.angleDeg}°
              </span>
            </>
          )}
        </div>
      </div>

      {/* Hero Typography (Bottom-Left) */}
      <div className="absolute bottom-10 left-6 sm:bottom-14 sm:left-12 md:bottom-16 md:left-16 z-20 pointer-events-auto max-w-[360px] space-y-4">
        {/* "Hi, I'm" in clean, spaced modern sans-serif */}
        <div className="text-xs sm:text-sm font-sans tracking-[0.3em] uppercase text-white/90 font-medium">
          Hi, I'm
        </div>

        {/* Name in large, elegant cursive script (Dancing Script) with soft drop shadow */}
        <h1
          className="text-6xl sm:text-7xl md:text-8xl font-cursive text-white leading-[0.9] tracking-normal drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] -mt-1 -mb-1"
          style={{
            fontFamily: '"Dancing Script", cursive',
          }}
        >
          Mahima
        </h1>

        {/* Compact 3-line bio about Full Stack Development (max-width ~340px) */}
        <p className="text-xs sm:text-sm text-white/90 font-light leading-relaxed max-w-[340px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
          Full Stack Developer crafting high-performance web systems and intelligent AI interfaces.
          Postgraduate scholar at Sandip University & published researcher.
        </p>

        {/* Two stylish white pill buttons: Resume & Let's Talk */}
        <div className="flex items-center space-x-3 pt-2">
          {/* Resume (solid white with arrow icon) */}
          <a
            href="/Mahima_Chaudhari_Resume.pdf"
            download="Mahima_Chaudhari_Resume.pdf"
            className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-white text-[#c20c08] font-bold text-xs uppercase tracking-wider hover:bg-white/90 transition-all shadow-xl flex items-center space-x-2 group"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Let's Talk (frosted glass / white border) */}
          <a
            href="#contact"
            className="px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/40 text-white font-medium text-xs uppercase tracking-wider transition-all backdrop-blur-md shadow-lg"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
};
