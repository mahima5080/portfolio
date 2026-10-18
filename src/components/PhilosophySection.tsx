import React from 'react';
import { Cpu, ShieldCheck, Eye, Zap, RefreshCw, Palette } from 'lucide-react';

export const PhilosophySection: React.FC = () => {
  const pillars = [
    {
      icon: Cpu,
      title: 'Zero Runtime Video Seeking',
      description:
        'Standard browser video.currentTime seeking causes severe keyframe stutter and frame drops. By pre-extracting 64 lossless WebP frames via OpenCV, animation is 100% deterministic and instantaneous.',
    },
    {
      icon: ShieldCheck,
      title: 'Zero 3D Transform Motion',
      description:
        'Strictly zero CSS perspective, rotateX, or rotateY. The canvas and body remain rock-solid motionless while only the head orientation articulates, preserving physical anatomical grounding.',
    },
    {
      icon: RefreshCw,
      title: 'Shortest-Path Angular Lerp',
      description:
        'Custom circular interpolation calculates the minimal arc across boundary discontinuities with a 0.26 factor, achieving zero lag tracking in ~35ms with zero overshoot.',
    },
    {
      icon: Eye,
      title: '12% Deadzone Eye Contact',
      description:
        'When the cursor enters the intimate proximity zone around the character’s face, she seamlessly shifts her gaze directly forward into the user’s eyes with a warm, natural smile.',
    },
    {
      icon: Zap,
      title: 'Zero-Ghosting 60 FPS Canvas',
      description:
        'Eliminating alpha-blending across frames removes double-face motion ghosting. Exactly one crisp frame is drawn per requestAnimationFrame cycle at 100% opacity.',
    },
    {
      icon: Palette,
      title: 'Seamless RGB Background Match',
      description:
        'Computer vision edge analysis identified the studio backdrop color at RGB(194, 12, 8). The page and canvas blend continuously without boundary lines.',
    },
  ];

  return (
    <section id="philosophy" className="relative py-28 px-6 md:px-12 bg-[#c20c08] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-white/60">
            Engineering Precision
          </span>
          <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white">
            Architecture & Principles
          </h2>
          <p className="text-sm md:text-base text-white/80 font-light leading-relaxed">
            Crafting luxury interactive digital experiences requires uncompromising engineering discipline.
            Every frame, radian, and millisecond is calibrated for natural presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-black/20 border border-white/15 backdrop-blur-sm space-y-4 hover:border-white/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-serif text-white">{pillar.title}</h3>
                <p className="text-xs md:text-sm text-white/75 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
