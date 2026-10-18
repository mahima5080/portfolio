import React from 'react';

export const AccoladesSection: React.FC = () => {
  const awards = [
    {
      year: '2026',
      title: 'Site of the Year Nominee',
      organization: 'Awwwards International',
      project: 'Maison Lumineuse Haute Couture',
    },
    {
      year: '2025',
      title: 'Digital Craft of the Year',
      organization: 'FWA (Favorite Website Awards)',
      project: 'Solaris Chronometry Spatial Concierge',
    },
    {
      year: '2025',
      title: 'Cannes Lions Silver',
      organization: 'Cannes Lions International',
      project: 'Neural Editorial Visage Series',
    },
    {
      year: '2024',
      title: 'Best Visual Design & UI',
      organization: 'The Webby Awards',
      project: 'Aura Joaillerie Caustics Lookbook',
    },
  ];

  return (
    <section id="accolades" className="relative py-28 px-6 md:px-12 bg-[#ab0a07] text-white">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/20 pb-8 gap-6">
          <div>
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-white/60">
              Recognition & Honours
            </span>
            <h2 className="text-3xl md:text-5xl font-normal text-editorial text-white mt-2">
              Accolades
            </h2>
          </div>
          <p className="text-xs md:text-sm text-white/70 max-w-sm font-light">
            Recognized by global design institutions for excellence in interactive direction and digital luxury.
          </p>
        </div>

        <div className="divide-y divide-white/15">
          {awards.map((award, idx) => (
            <div
              key={idx}
              className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:bg-white/5 px-4 -mx-4 rounded-xl transition-all duration-200"
            >
              <div className="flex items-center space-x-6">
                <span className="font-mono text-sm text-white/40 tracking-wider">
                  {award.year}
                </span>
                <div>
                  <h3 className="text-xl md:text-2xl font-serif text-white group-hover:text-amber-200 transition-colors">
                    {award.title}
                  </h3>
                  <p className="text-xs text-white/60 uppercase tracking-wider font-mono mt-1">
                    {award.organization}
                  </p>
                </div>
              </div>

              <div className="md:text-right">
                <span className="text-xs md:text-sm font-light text-white/80 italic">
                  {award.project}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
