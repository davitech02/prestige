const AREAS = [
  { icon: 'ri-map-pin-fill', name: 'Avon Park' },
  { icon: 'ri-map-pin-fill', name: 'Sebring' },
  { icon: 'ri-map-pin-fill', name: 'Lake Placid' },
  { icon: 'ri-map-pin-fill', name: 'Highlands County' },
  { icon: 'ri-map-pin-fill', name: 'Surrounding Areas' },
];

export default function ServiceAreaSection() {
  return (
    <section id="service-area" className="py-24 bg-[#0a1628] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="https://readdy.ai/api/search-image?query=aerial%20satellite%20view%20florida%20highlands%20county%20avon%20park%20landscape%20green%20residential%20neighborhoods%20roads%20bird%20eye%20view%20overhead%20cartographic%20map%20style%20photography&width=1920&height=600&seq=ppws-area001&orientation=landscape"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] via-[#0a1628]/95 to-[#0a1628]/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-blue-400 text-sm font-bold uppercase tracking-widest mb-4">
              Where We Work
            </p>
            <h2 className="text-white text-4xl md:text-5xl font-bold leading-tight mb-6">
              We Serve Highlands County<br />
              <span className="text-blue-400">&amp; Beyond</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Based in Avon Park, FL — serving the surrounding region.
              Not sure if we reach you? Just call!
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              {AREAS.map((area) => (
                <div
                  key={area.name}
                  className="flex items-center gap-2 border border-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
                >
                  <span className="w-4 h-4 flex items-center justify-center text-blue-400">
                    <i className={area.icon} />
                  </span>
                  {area.name}
                </div>
              ))}
            </div>

            <a
              href="tel:8634527177"
              className="inline-flex items-center gap-3 bg-[#1a3fa8] hover:bg-[#15317e] text-white font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span className="w-5 h-5 flex items-center justify-center">
                <i className="ri-phone-fill" />
              </span>
              Call to Check Your Area
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { number: '5★', label: 'Google Rating', sub: 'Consistently top-rated' },
              { number: '24/7', label: 'Availability', sub: 'Always ready to help' },
              { number: '100%', label: 'Satisfaction', sub: 'Guaranteed on every job' },
              { number: '0', label: 'Hidden Fees', sub: 'Honest pricing, always' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-lg p-6 text-center"
              >
                <div className="text-blue-400 text-3xl font-bold mb-1">{stat.number}</div>
                <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-slate-500 text-xs">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
