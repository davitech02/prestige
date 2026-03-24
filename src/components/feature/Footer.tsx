const SERVICES_LINKS = [
  'House Washing',
  'Driveway Cleaning',
  'Roof Washing',
  'Rust Removal',
  'Commercial',
  'Fences & Pools',
];

const COMPANY_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Service Area', target: 'service-area' },
  { label: 'Contact', target: 'contact' },
  { label: 'Free Quote', target: 'quote' },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer() {
  return (
    <footer className="bg-[#0d1f3c] text-white">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="https://public.readdy.ai/ai/img_res/ddf29820-3646-409a-a0af-0e35b9a8ebca.png"
              alt="Prestige Pressure Washing Services"
              className="h-16 w-auto object-contain mb-5"
            />
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Family-owned. Licensed &amp; Insured. Serving Avon Park, FL &amp; surrounding areas.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com/share/1EdnA1Cmhs"
                target="_blank"
                rel="nofollow noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#1a3fa8] rounded-full transition-colors duration-200 cursor-pointer"
                aria-label="Facebook"
              >
                <i className="ri-facebook-fill text-sm" />
              </a>
              <a
                href="https://www.google.com/search?q=Prestige+Pressure+Washing+Services+Avon+Park+FL"
                target="_blank"
                rel="nofollow noreferrer"
                className="w-9 h-9 flex items-center justify-center bg-white/10 hover:bg-[#1a3fa8] rounded-full transition-colors duration-200 cursor-pointer"
                aria-label="Google"
              >
                <i className="ri-google-fill text-sm" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-5">
              <a id="footer-services">Services</a>
            </h4>
            <ul className="space-y-3">
              {SERVICES_LINKS.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                  >
                    <i className="ri-arrow-right-s-line text-[#1a3fa8]" />
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-5">
              <a id="footer-company">Company</a>
            </h4>
            <ul className="space-y-3">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.target)}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                  >
                    <i className="ri-arrow-right-s-line text-[#1a3fa8]" />
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="https://www.google.com/search?q=Prestige+Pressure+Washing+Services+Avon+Park+FL+reviews"
                  target="_blank"
                  rel="nofollow noreferrer"
                  className="text-slate-400 hover:text-blue-400 text-sm transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5"
                >
                  <i className="ri-arrow-right-s-line text-[#1a3fa8]" />
                  Leave a Review
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider text-sm mb-5">
              <a id="footer-contact">Contact</a>
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:8634527177"
                  className="flex items-start gap-3 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <span className="w-4 h-4 flex items-center justify-center text-[#1a3fa8] flex-shrink-0 mt-0.5">
                    <i className="ri-phone-fill text-sm" />
                  </span>
                  <span className="text-sm">(863) 452-7177</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <span className="w-4 h-4 flex items-center justify-center text-[#1a3fa8] flex-shrink-0 mt-0.5">
                  <i className="ri-map-pin-fill text-sm" />
                </span>
                <span className="text-sm">201 S Delaney Ave,<br />Avon Park FL 33825</span>
              </li>
              <li>
                <a
                  href="https://prestigepressurewashingservices.org"
                  target="_blank"
                  rel="nofollow noreferrer"
                  className="flex items-start gap-3 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <span className="w-4 h-4 flex items-center justify-center text-[#1a3fa8] flex-shrink-0 mt-0.5">
                    <i className="ri-global-line text-sm" />
                  </span>
                  <span className="text-sm">prestigepressurewashingservices.org</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            &copy; 2025 Prestige Pressure Washing Services &middot; Avon Park, FL
          </p>
          <span className="bg-[#1a3fa8]/30 text-blue-300 border border-[#1a3fa8]/40 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
            Licensed &amp; Insured
          </span>
        </div>
      </div>
    </footer>
  );
}
