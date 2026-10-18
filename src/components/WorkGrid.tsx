import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  scope: string;
  duration: string;
  languages: string[];
  description: string;
  highlights: string[];
  gradient: string;
}

const projects: Project[] = [
  {
    id: '01',
    title: 'AI-Powered Resume Screening & Ranking System',
    category: 'Artificial Intelligence & NLP',
    scope: 'Internship Project (Individual Lead)',
    duration: '6 Weeks',
    languages: ['Python', 'MySQL', 'NLP', 'Scikit-Learn'],
    description:
      'Engineered an intelligent screening engine that automates candidate profile evaluation, tokenizes structured & unstructured resumes, and computes semantic similarity against technical job descriptions.',
    highlights: [
      'Automated semantic similarity ranking algorithms',
      'Structured MySQL schema for candidate history',
      'Significantly reduced manual recruitment screening overhead',
    ],
    gradient: 'from-[#800705] to-[#c20c08]',
  },
  {
    id: '02',
    title: 'Real-Time Cryptocurrency Analytics Dashboard',
    category: 'Data Science & FinTech',
    scope: 'BCA SEM VI Capstone Project',
    duration: '4 Months',
    languages: ['Python', 'MySQL', 'Power BI', 'REST APIs'],
    description:
      'A real-time financial telemetry dashboard streaming multi-asset cryptocurrency price movements, calculating moving averages, and rendering interactive Power BI analytical charts with transactional persistence.',
    highlights: [
      'Real-time automated data ingestion pipeline',
      'Integrated Power BI visual metrics & trend lines',
      'Relational database architecture for tick volatility logging',
    ],
    gradient: 'from-[#660504] to-[#a30a07]',
  },
  {
    id: '03',
    title: 'Personal Finance Manager & Budget Forecaster',
    category: 'Full-Stack Web Engineering',
    scope: 'Internship Project (Individual Lead)',
    duration: '6 Weeks',
    languages: ['React.js', 'Node.js', 'Express', 'MySQL', 'Tailwind'],
    description:
      'A full-stack financial tracking suite enabling users to budget income streams, monitor discretionary expenses, set recurring savings targets, and visualize expenditure ratios across categories.',
    highlights: [
      'Full MERN-style architecture backed by MySQL',
      'Dynamic budgeting alerts & categorization breakdown',
      'Clean, accessible responsive dashboard interface',
    ],
    gradient: 'from-[#730605] to-[#b30b08]',
  },
  {
    id: '04',
    title: 'Intelligent AI Desktop Assistant',
    category: 'System Automation & UX',
    scope: 'BCA SEM V Project',
    duration: '3 Months',
    languages: ['JavaScript', 'HTML5', 'CSS3', 'Web APIs'],
    description:
      'An interactive desktop assistant acting as a real-time information delivery hub, executing quick utility workflows, voice feedback, and system automation tasks.',
    highlights: [
      'Real-time information synthesis & query dispatch',
      'Clean modern interface with zero-latency responses',
      'Built with clean vanilla web APIs and modular architecture',
    ],
    gradient: 'from-[#540403] to-[#8f0806]',
  },
];

export const WorkGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Artificial Intelligence & NLP', 'Data Science & FinTech', 'Full-Stack Web Engineering', 'System Automation & UX'];

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-28 px-6 md:px-12 bg-[#c20c08] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 gap-6">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-white/60">
              Technical Portfolio
            </span>
            <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white mt-2">
              Featured Projects
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-white text-[#c20c08] font-bold shadow-md'
                    : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/15'
                }`}
              >
                {filter === 'All' ? 'All Projects' : filter.split(' & ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl overflow-hidden bg-black/25 border border-white/15 p-8 transition-all duration-300 hover:border-white/40 hover:-translate-y-1 flex flex-col justify-between shadow-xl"
            >
              {/* Background Ambient Glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-300`}
              />

              {/* Card Header */}
              <div className="relative z-10 flex items-start justify-between">
                <span className="font-mono text-xs text-white/50 tracking-widest">
                  PROJECT [{project.id}]
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] uppercase font-mono tracking-wider text-amber-200">
                  {project.scope}
                </span>
              </div>

              {/* Card Body */}
              <div className="relative z-10 space-y-4 my-auto py-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-mono">
                    {project.category} • Duration: {project.duration}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif text-white group-hover:text-amber-100 transition-colors mt-1">
                    {project.title}
                  </h3>
                </div>

                <p className="text-xs md:text-sm text-white/80 leading-relaxed font-light">
                  {project.description}
                </p>

                {/* Key Bullet Highlights */}
                <ul className="space-y-1.5 pt-2 text-xs text-white/70">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer with Tech Stack */}
              <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {project.languages.map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-0.5 rounded-md bg-white/10 text-[10px] text-white/90 font-mono border border-white/10"
                    >
                      {lang}
                    </span>
                  ))}
                </div>

                <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-[#c20c08] transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
