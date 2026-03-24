const BENEFITS = [
  {
    icon: 'ri-shield-check-fill',
    title: 'Licensed & Insured',
    desc: 'Full protection on every job — zero risk for you.',
  },
  {
    icon: 'ri-tools-fill',
    title: 'Pro Equipment',
    desc: 'Top-tier tools that deliver superior, lasting results.',
  },
  {
    icon: 'ri-leaf-fill',
    title: 'Eco-Friendly',
    desc: 'Safe for your family, pets, and landscaping.',
  },
  {
    icon: 'ri-money-dollar-circle-fill',
    title: 'Honest Pricing',
    desc: 'No hidden fees — ever. Transparent quotes, always.',
  },
  {
    icon: 'ri-time-fill',
    title: 'Always On Time',
    desc: 'We show up when we say we will. Period.',
  },
  {
    icon: 'ri-focus-3-fill',
    title: 'Detail Oriented',
    desc: 'We don\'t cut corners — we clean them.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="w-full h-96 lg:h-[520px] rounded-lg overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20pressure%20washing%20technician%20in%20uniform%20cleaning%20house%20exterior%20vinyl%20siding%20with%20soft%20wash%20wand%20florida%20suburban%20home%20bright%20sunny%20day%20green%20lawn%20pristine%20clean%20results%20friendly%20worker%20outdoor%20service%20equipment&width=700&height=520&seq=ppws-about001&orientation=portrait"
                alt="Professional pressure washing team at work"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-[#1a3fa8] text-white px-7 py-5 rounded-lg">
              <div className="text-4xl font-bold">24/7</div>
              <div className="text-blue-100 text-sm font-medium mt-1">Always Available</div>
            </div>
            {/* Accent block */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#0a1628] rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-[#1a3fa8] text-sm font-bold uppercase tracking-widest mb-4">
              About Us
            </p>
            <h2 className="text-slate-900 text-4xl md:text-5xl font-bold leading-tight mb-6">
              Family Owned.<br />
              <span className="text-[#1a3fa8]">Community Driven.</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-10">
              At Prestige Pressure Washing Services, we treat every client like family.
              We bring pride, integrity, and accountability to every job — no shortcuts,
              no excuses, just exceptional results you can count on.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {BENEFITS.map((b) => (
                <div key={b.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-blue-50 rounded-lg flex-shrink-0 mt-0.5">
                    <i className={`${b.icon} text-[#1a3fa8] text-lg`} />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold text-sm mb-1">{b.title}</h4>
                    <p className="text-slate-500 text-sm leading-snug">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
