export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="text-[#1a3fa8] text-sm font-bold uppercase tracking-widest mb-3">
            Get In Touch
          </p>
          <h2 className="text-slate-900 text-4xl md:text-5xl font-bold mb-4">
            Contact Us
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 bg-[#1a3fa8] rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info */}
          <div className="bg-white rounded-lg p-8 border border-slate-100">
            <h3 className="text-slate-900 text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center text-[#1a3fa8]">
                <i className="ri-contacts-fill" />
              </span>
              Contact Info
            </h3>
            <div className="space-y-5">
              <a href="tel:8634527177" className="flex items-start gap-3 text-slate-700 hover:text-[#1a3fa8] transition-colors cursor-pointer">
                <span className="w-5 h-5 flex items-center justify-center text-[#1a3fa8] mt-0.5 flex-shrink-0">
                  <i className="ri-phone-fill" />
                </span>
                <span className="font-semibold">(863) 452-7177</span>
              </a>
              <div className="flex items-start gap-3 text-slate-600">
                <span className="w-5 h-5 flex items-center justify-center text-[#1a3fa8] mt-0.5 flex-shrink-0">
                  <i className="ri-map-pin-fill" />
                </span>
                <span className="text-sm leading-relaxed">201 S Delaney Ave,<br />Avon Park, FL 33825</span>
              </div>
              <a href="https://prestigepressurewashingservices.org" target="_blank" rel="nofollow noreferrer" className="flex items-start gap-3 text-slate-600 hover:text-[#1a3fa8] transition-colors cursor-pointer">
                <span className="w-5 h-5 flex items-center justify-center text-[#1a3fa8] mt-0.5 flex-shrink-0">
                  <i className="ri-global-line" />
                </span>
                <span className="text-sm">prestigepressurewashingservices.org</span>
              </a>
              <a href="https://facebook.com/share/1EdnA1Cmhs" target="_blank" rel="nofollow noreferrer" className="flex items-start gap-3 text-slate-600 hover:text-[#1a3fa8] transition-colors cursor-pointer">
                <span className="w-5 h-5 flex items-center justify-center text-[#1a3fa8] mt-0.5 flex-shrink-0">
                  <i className="ri-facebook-fill" />
                </span>
                <span className="text-sm">Follow us on Facebook</span>
              </a>
            </div>
          </div>

          {/* Hours & Payment */}
          <div className="bg-white rounded-lg p-8 border border-slate-100">
            <h3 className="text-slate-900 text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-6 h-6 flex items-center justify-center text-[#1a3fa8]">
                <i className="ri-time-fill" />
              </span>
              Hours & Payment
            </h3>
            <div className="mb-7">
              <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3">Business Hours</p>
              <div className="flex justify-between items-center py-2 border-b border-slate-50">
                <span className="text-slate-600 text-sm">Monday – Sunday</span>
                <span className="text-[#1a3fa8] font-bold text-sm">Open 24 Hours</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3">We Accept</p>
              <div className="flex flex-wrap gap-2">
                {['Cash', 'Credit Card', 'Zelle', 'Venmo', 'Check'].map((method) => (
                  <span key={method} className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-semibold px-3 py-1.5 rounded-full">
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Google Review */}
          <div className="bg-[#0a1628] rounded-lg p-8 flex flex-col items-center justify-center text-center">
            <div className="flex gap-1 mb-4">
              {[1,2,3,4,5].map((s) => (
                <span key={s} className="w-6 h-6 flex items-center justify-center text-amber-400">
                  <i className="ri-star-fill text-xl" />
                </span>
              ))}
            </div>
            <h3 className="text-white text-xl font-bold mb-2">Happy With Our Work?</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Your review helps other Highlands County homeowners find us. Takes just 30 seconds!
            </p>
            <a
              href="https://www.google.com/search?q=Prestige+Pressure+Washing+Services+Avon+Park+FL+reviews"
              target="_blank"
              rel="nofollow noreferrer"
              className="bg-[#1a3fa8] hover:bg-[#15317e] text-white font-bold uppercase tracking-wider text-sm px-7 py-3 rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap flex items-center gap-2"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-google-fill" />
              </span>
              Leave a Google Review
            </a>
          </div>
        </div>

        {/* Google Map */}
        <div className="rounded-lg overflow-hidden border border-slate-100 h-72">
          <iframe
            title="Prestige Pressure Washing Services location map"
            src="https://www.google.com/maps?q=201+S+Delaney+Ave,+Avon+Park,+FL+33825&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Map showing location of Prestige Pressure Washing Services in Avon Park FL"
          />
        </div>
      </div>
    </section>
  );
}
