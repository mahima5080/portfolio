import React from 'react';
import { Code2, Database, Layout, Terminal, Palette, Languages, Sparkles } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      skills: ['Python', 'Java', 'SQL', 'C', 'C++', 'JavaScript (ES6+)'],
      badge: 'Core Logic',
    },
    {
      title: 'Databases & Storage',
      icon: Database,
      skills: ['MySQL', 'Relational Schema Design', 'Query Optimization', 'Database Normalization'],
      badge: 'Data Layer',
    },
    {
      title: 'Web & Full-Stack',
      icon: Layout,
      skills: ['HTML5', 'CSS3', 'React.js', 'Bootstrap', 'Tailwind CSS', 'MERN Stack Architecture'],
      badge: 'Frontend & UI',
    },
    {
      title: 'AI, Data & Machine Learning',
      icon: Sparkles,
      skills: ['Multi-Agent Reinforcement Learning', 'Graph Neural Networks', 'Power BI Analytics', 'Generative AI Studio'],
      badge: 'Intelligence',
    },
    {
      title: 'Creative Design & Ideation',
      icon: Palette,
      skills: ['Figma', 'Adobe Photoshop', 'Canva', 'UI/UX Wireframing'],
      badge: 'Visual Craft',
    },
    {
      title: 'Environments & Systems',
      icon: Terminal,
      skills: ['Windows', 'Linux', 'VS Code', 'Git Version Control'],
      badge: 'DevOps & OS',
    },
  ];

  const verbalLanguages = [
    { lang: 'English', proficiency: 'Professional Working Proficiency' },
    { lang: 'Hindi', proficiency: 'Native / Bilingual' },
    { lang: 'Marathi', proficiency: 'Native / Bilingual' },
    { lang: 'Sanskrit', proficiency: 'Classical Linguistic Proficiency' },
    { lang: 'French', proficiency: 'Elementary / Conversational' },
  ];

  return (
    <section id="skills" className="relative py-28 px-6 md:px-12 bg-[#9e0906] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 gap-6">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-white/60">
              Technical Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white mt-2">
              Skills & Expertise
            </h2>
          </div>
          <p className="text-xs md:text-sm text-white/70 max-w-md font-light">
            A comprehensive matrix of programming languages, databases, web technologies, and AI frameworks applied across academic research and enterprise projects.
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-black/25 border border-white/15 backdrop-blur-sm space-y-4 hover:border-white/35 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amber-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg text-white">{cat.title}</h3>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-white/70">
                    {cat.badge}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3 py-1 rounded-lg bg-white/10 border border-white/10 text-xs font-mono text-white/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Spoken Languages Row */}
        <div className="p-8 rounded-2xl bg-black/35 border border-white/15 space-y-6">
          <div className="flex items-center space-x-3">
            <Languages className="w-5 h-5 text-amber-300" />
            <h3 className="text-xl font-serif text-white">Verbal & Linguistic Fluency</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {verbalLanguages.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <div className="font-serif text-lg text-white">{item.lang}</div>
                <div className="text-[11px] text-white/60 font-mono leading-tight">{item.proficiency}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
