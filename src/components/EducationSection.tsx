import React from 'react';
import { GraduationCap, Calendar, Building } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Sandip University',
      board: 'Sandip University',
      year: '2025 – 2027',
      status: 'Pursuing (Postgraduate)',
      score: 'In Progress',
      scoreLabel: 'Degree Status',
      desc: 'Advanced postgraduate coursework focusing on artificial intelligence, enterprise software engineering, distributed systems, and machine learning research.',
      highlight: true,
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Sandip University',
      board: 'Sandip University',
      year: '2022 – 2025',
      status: 'Graduated',
      score: '7.75 CGPA',
      scoreLabel: 'Graduating Score',
      desc: 'Undergraduate foundation in object-oriented programming, data structures, relational database systems, web development, and capstone software engineering.',
      highlight: false,
    },
    {
      degree: 'Higher Secondary Certificate (H.S.C. Science)',
      institution: 'Ram Raj Science Institute',
      board: 'Maharashtra State Board (Nashik Division)',
      year: '2020 – 2022',
      status: 'Completed',
      score: '72.00%',
      scoreLabel: 'State Board Score',
      desc: 'Rigorous pre-university science curriculum in physics, chemistry, mathematics, and introductory computer applications.',
      highlight: false,
    },
    {
      degree: 'Secondary School Certificate (S.S.C.)',
      institution: 'New Maratha Highschool',
      board: 'Maharashtra State Board (Nashik Division)',
      year: '2020',
      status: 'Completed with Distinction',
      score: '88.00%',
      scoreLabel: 'High School Board',
      desc: 'Foundational secondary school education with academic excellence and high distinction honors.',
      highlight: false,
    },
  ];

  return (
    <section id="education" className="relative py-28 px-6 md:px-12 bg-[#8c0805] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[10px] font-mono tracking-widest uppercase text-white/90 mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-amber-300" />
              <span>Academic Trajectory</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white">
              Education & Pedagogy
            </h2>
          </div>
          <p className="text-xs md:text-sm text-white/70 max-w-sm font-light">
            Rooted in academic excellence at Sandip University, spanning computer applications, software development, and artificial intelligence.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((item, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl p-8 border transition-all duration-300 backdrop-blur-sm flex flex-col justify-between ${
                item.highlight
                  ? 'bg-black/30 border-white/35 shadow-2xl ring-1 ring-white/20'
                  : 'bg-black/20 border-white/15 hover:border-white/30'
              }`}
            >
              {/* Card Top */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-1.5 text-xs font-mono text-white/60">
                    <Calendar className="w-3.5 h-3.5 text-amber-200" />
                    <span>{item.year}</span>
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase ${
                      item.highlight
                        ? 'bg-amber-300/20 text-amber-200 border border-amber-300/30'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {item.score}
                  </span>
                </div>

                <h3 className="text-2xl font-serif text-white">{item.degree}</h3>

                <div className="space-y-1 text-xs text-white/80 font-mono">
                  <div className="flex items-center space-x-2 text-white font-medium">
                    <Building className="w-3.5 h-3.5 text-red-300" />
                    <span>{item.institution}</span>
                  </div>
                  <div className="text-white/60 pl-5">{item.board}</div>
                </div>
              </div>

              {/* Card Bottom: Description */}
              <p className="pt-6 mt-6 border-t border-white/10 text-xs md:text-sm text-white/75 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
