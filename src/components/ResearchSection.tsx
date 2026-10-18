import React from 'react';
import { BookOpen, ExternalLink, Network, ShieldCheck, GitFork, TreePine, Bot, Radio, Flame } from 'lucide-react';

export const ResearchSection: React.FC = () => {
  const frameworkComponents = [
    {
      icon: Network,
      name: 'Graph Neural Networks (GNNs)',
      role: 'Inter-Agent Communication & Topology',
      desc: 'Models dynamic agent connectivity, dynamic message passing, and continuous knowledge dissemination across decentralized nodes.',
      badge: 'Communication Layer',
    },
    {
      icon: ShieldCheck,
      name: 'Support Vector Machines (SVMs)',
      role: 'Cooperative Behavior Verification',
      desc: 'Differentiates cooperative from non-cooperative actions in real time, building trust matrices and fortifying resilience against adversarial disruptions.',
      badge: 'Trust & Resilience',
    },
    {
      icon: GitFork,
      name: 'Decision Trees (DTs)',
      role: 'Rule-Based Action Advice',
      desc: 'Acts as an interpretable lightweight policy initializer, accelerating policy convergence during early exploratory phases.',
      badge: 'Policy Initialization',
    },
    {
      icon: TreePine,
      name: 'Random Forests (RFs)',
      role: 'Environmental Uncertainty Modeling',
      desc: 'Ensemble feature weighting to accurately predict reward outcomes and maintain system stability under non-stationary conditions.',
      badge: 'Predictive Modeling',
    },
  ];

  const applications = [
    {
      icon: Bot,
      title: 'Swarm Robotics',
      desc: 'Decentralized multi-robot pathfinding and collaborative spatial mapping without central orchestrators.',
    },
    {
      icon: Flame,
      title: 'Disaster Management',
      desc: 'Adaptive multi-agent rescue fleets reallocating priority tasks in hostile, rapidly shifting environments.',
    },
    {
      icon: Radio,
      title: 'Ad Hoc Mobile Networks',
      desc: 'Self-healing mesh packet routing with dynamic neighbor discovery and zero-latency failover.',
    },
  ];

  return (
    <section id="research" className="relative py-28 px-6 md:px-12 bg-[#b50b07] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono tracking-widest uppercase">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>Peer-Reviewed Publication • 2025</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white">
              AI Research Paper
            </h2>
          </div>
          <a
            href="https://doi.org/10.46610/JAHNMC.2025.v02i03.003"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white text-[#c20c08] text-xs font-bold uppercase tracking-wider hover:bg-white/90 transition-all shadow-lg self-start md:self-auto"
          >
            <span>Read Publication</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Paper Main Card */}
        <div className="rounded-2xl bg-black/30 border border-white/20 p-8 md:p-12 backdrop-blur-md space-y-8 shadow-2xl">
          <div className="space-y-4">
            <span className="text-xs uppercase font-mono tracking-[0.2em] text-white/60">
              Journal of Ad-hoc Network and Mobile Computing (JAHNMC)
            </span>
            <h3 className="text-2xl md:text-4xl font-serif leading-snug text-white">
              "Machine Learning-Enhanced Multi-Agent Reinforcement Learning for Adaptive Collaboration in Autonomous Ad Hoc Systems"
            </h3>
            <p className="text-sm md:text-base text-white/80 font-light leading-relaxed max-w-4xl">
              This research paper introduces the <strong className="font-semibold text-white">ML-MARL framework</strong>, addressing key challenges in conventional Multi-Agent Reinforcement Learning—including non-stationarity, state space explosion, and uncoordinated role assignment—by synthesizing four specialized machine learning paradigms.
            </p>
          </div>

          {/* Paper Metadata Pills */}
          <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs text-white/75">
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-white/50">DOI:</span>{' '}
              <span className="text-amber-200">10.46610/JAHNMC.2025.v02i03.003</span>
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-white/50">Core Focus:</span> MARL, GNNs, Multi-Agent Systems
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-white/50">Team Size:</span> 6 Collaborators
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
              <span className="text-white/50">Status:</span> Published & Indexed (2025)
            </div>
          </div>

          {/* 4 Pillars of the ML-MARL Framework */}
          <div className="space-y-4 pt-6 border-t border-white/15">
            <h4 className="text-sm uppercase tracking-widest font-mono text-white/80">
              The 4 Architectural Pillars of ML-MARL:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {frameworkComponents.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-amber-200">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-serif text-lg text-white">{item.name}</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-white/80">
                        {item.badge}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-amber-100/90">{item.role}</div>
                    <p className="text-xs text-white/70 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real-World Applications */}
          <div className="space-y-4 pt-6 border-t border-white/15">
            <h4 className="text-sm uppercase tracking-widest font-mono text-white/80">
              Autonomous Systems & Deployment Domains:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {applications.map((app, idx) => {
                const Icon = app.icon;
                return (
                  <div key={idx} className="p-5 rounded-xl bg-black/20 border border-white/10 space-y-2">
                    <div className="flex items-center space-x-2 text-white">
                      <Icon className="w-4 h-4 text-emerald-300" />
                      <span className="font-semibold text-sm">{app.title}</span>
                    </div>
                    <p className="text-xs text-white/70 font-light leading-relaxed">
                      {app.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
