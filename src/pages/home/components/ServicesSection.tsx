import { useState } from 'react';

const SERVICES = [
  {
    icon: 'ri-home-4-line',
    title: 'House Washing',
    desc: 'Safe soft-wash system for vinyl, stucco, wood & painted surfaces. Removes mold, mildew, algae & grime.',
    steps: ['Pre-soak landscaping', 'Soft wash application', 'Deep clean treatment', 'Gentle rinse'],
  },
  {
    icon: 'ri-road-map-line',
    title: 'Driveway Cleaning',
    desc: 'Commercial-grade cleaning for a like-new finish. Breaks down stains, oil & organic growth — every edge covered.',
    steps: ['Pre-treatment', 'Surface cleaning', 'Edge detailing', 'Post-treatment'],
  },
  {
    icon: 'ri-building-3-line',
    title: 'Roof Soft Washing',
    desc: 'We never high-pressure a roof. Kills black streaks, mold, mildew & algae at the root without voiding warranties.',
    steps: ['Property protection', 'Soft wash applied', 'Root-level treatment', 'Light rinse if needed'],
  },
  {
    icon: 'ri-drop-line',
    title: 'Rust Stain Removal',
    desc: 'Professional rust elimination from concrete, driveways & sidewalks. Restores surfaces to their original appearance.',
    steps: ['Assessment & plan', 'Professional application', 'Restoration rinse'],
  },
  {
    icon: 'ri-store-2-line',
    title: 'Commercial Cleaning',
    desc: 'Storefronts, parking lots & multi-unit buildings. Professional results that make your business look its best.',
    steps: ['Custom assessment', 'Scheduled or one-time', 'All surfaces covered'],
  },
  {
    icon: 'ri-layout-grid-line',
    title: 'Fences, Pools & More',
    desc: 'Fences, gates, pool decks, patios & sidewalks. If it\'s on your property — we clean it.',
    steps: ['Fences & gates', 'Pool decks', 'Patios & sidewalks'],
  },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function ServicesSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <p className="text-[#1a3fa8] text-sm font-bold uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2 className="text-slate-900 text-4xl md:text-5xl font-bold mb-5">
            Professional Cleaning Services
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed font-light">
            We use the right method for every surface. Deep, lasting results without damage.
          </p>
          <div className="mt-6 mx-auto w-20 h-1 bg-[#1a3fa8] rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, idx) => (
            <div
              key={svc.title}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              className={`relative bg-white rounded-lg p-8 border transition-all duration-300 cursor-default ${
                hovered === idx
                  ? 'border-[#1a3fa8] -translate-y-1'
                  : 'border-slate-100'
              }`}
            >
              {/* Accent bar */}
              <div
                className={`absolute top-0 left-0 w-full h-1 rounded-t-lg transition-all duration-300 ${
                  hovered === idx ? 'bg-[#1a3fa8]' : 'bg-transparent'
                }`}
              />

              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center bg-blue-50 rounded-lg mb-5">
                <i className={`${svc.icon} text-2xl text-[#1a3fa8]`} />
              </div>

              {/* Title */}
              <h3 className="text-slate-900 text-xl font-bold mb-3">{svc.title}</h3>

              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{svc.desc}</p>

              {/* Steps */}
              <ul className="space-y-2">
                {svc.steps.map((step) => (
                  <li key={step} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <span className="w-4 h-4 flex items-center justify-center text-[#1a3fa8] flex-shrink-0">
                      <i className="ri-arrow-right-s-fill text-base" />
                    </span>
                    {step}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => scrollTo('quote')}
                className="mt-6 text-[#1a3fa8] hover:text-[#15317e] text-sm font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                Get a Quote
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-line" />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
