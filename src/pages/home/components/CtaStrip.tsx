export default function CtaStrip() {
  return (
    <section className="bg-[#1a3fa8] py-14">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">
            Call or Text Anytime — 24/7
          </p>
          <h2 className="text-white text-3xl md:text-4xl font-bold">
            Ready to Get Started?
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="tel:8634527177"
            className="pulse-phone flex items-center gap-3 bg-white text-[#1a3fa8] font-bold text-xl px-8 py-4 rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap hover:bg-blue-50"
          >
            <span className="w-6 h-6 flex items-center justify-center">
              <i className="ri-phone-fill text-[#1a3fa8] text-xl" />
            </span>
            (863) 452-7177
          </a>
          <button
            onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border-2 border-white text-white font-bold uppercase tracking-wider text-sm px-8 py-4 rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            Get a Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}
