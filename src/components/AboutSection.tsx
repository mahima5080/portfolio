import React from 'react';
import { Target, Heart, Sparkles, UserCheck, MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-28 px-6 md:px-12 bg-[#7a0604] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 gap-6">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-white/60">
              Biography & Narrative
            </span>
            <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white mt-2">
              About Mahima
            </h2>
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono text-white/80">
            <MapPin className="w-4 h-4 text-red-300" />
            <span>Based in Nashik, Maharashtra, India</span>
          </div>
        </div>

        {/* Bio Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden bg-black/40 border border-white/20 shadow-2xl aspect-[4/5] max-w-md mx-auto group">
              <img
                src="/mahima_portrait.png"
                alt="Mahima Chaudhari"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <div className="font-serif text-xl font-bold">Mahima S. Chaudhari</div>
                <div className="text-xs font-mono text-amber-200">
                  AI Engineer • Multi-Agent Researcher
                </div>
              </div>
            </div>
          </div>

          {/* Text & Objective Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Objective Quote Card */}
            <div className="p-8 rounded-2xl bg-black/30 border border-white/15 backdrop-blur-md space-y-4">
              <div className="flex items-center space-x-2 text-amber-200 text-xs font-mono uppercase tracking-widest">
                <Target className="w-4 h-4" />
                <span>Career Objective</span>
              </div>
              <blockquote className="text-base sm:text-lg font-serif italic text-white/95 leading-relaxed">
                "To begin my career in the IT industry where I can apply my skills in Python, SQL, databases, and web technologies while continuously learning new technologies and contributing to organizational goals."
              </blockquote>
            </div>

            {/* Narrative Body */}
            <div className="space-y-4 text-sm md:text-base text-white/80 font-light leading-relaxed">
              <p>
                I am a postgraduate scholar pursuing my <strong className="text-white font-medium">Master of Computer Applications (MCA)</strong> at Sandip University, with an academic foundation built during my Bachelor of Computer Applications (BCA) graduated with a 7.75 CGPA.
              </p>
              <p>
                My work synthesizes artificial intelligence, machine learning, and full-stack web engineering. In 2025, I co-authored and published peer-reviewed research on <strong className="text-white font-medium">Machine Learning-Enhanced Multi-Agent Reinforcement Learning (ML-MARL)</strong> in the <em>Journal of Ad-hoc Network and Mobile Computing</em>, focusing on adaptive collaboration in decentralized autonomous ad hoc systems.
              </p>
              <p>
                Alongside research, I have built production-oriented solutions ranging from an <strong className="text-white font-medium">AI-powered resume ranking engine</strong> to a <strong className="text-white font-medium">real-time cryptocurrency analytical dashboard</strong> and full-stack personal finance managers.
              </p>
            </div>

            {/* Key Strengths Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <div className="font-semibold text-xs text-white">Algorithmic Rigor</div>
                <div className="text-[11px] text-white/60">GNNs, MARL, and mathematical modeling</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <UserCheck className="w-4 h-4 text-emerald-300" />
                <div className="font-semibold text-xs text-white">Continuous Learner</div>
                <div className="text-[11px] text-white/60">Accredited by Oracle, Google, IBM & Microsoft</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <Heart className="w-4 h-4 text-pink-300" />
                <div className="font-semibold text-xs text-white">Collaborative Spirit</div>
                <div className="text-[11px] text-white/60">Multi-agent and team engineering experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
