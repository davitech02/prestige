import { useState, FormEvent } from 'react';

const SERVICES = [
  'House Washing',
  'Driveway Cleaning',
  'Roof Soft Washing',
  'Rust Removal',
  'Commercial Cleaning',
  'Fences & More',
  'Multiple Services',
];

export default function QuoteForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [charCount, setCharCount] = useState(0);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value || '';
    if (message.length > 500) {
      alert('Message must be 500 characters or less.');
      return;
    }

    setStatus('submitting');
    try {
      const data = new URLSearchParams(new FormData(form) as unknown as URLSearchParams);
      const res = await fetch('https://readdy.ai/api/form/d71du0bk1jkj467r5ee0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
        setCharCount(0);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-md px-4 py-3 outline-none focus:border-[#1a3fa8] transition-colors duration-200 placeholder-slate-400';
  const labelClass = 'block text-sm font-semibold text-slate-700 mb-1.5';

  return (
    <section id="quote" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#1a3fa8] text-sm font-bold uppercase tracking-widest mb-3">
            Free Estimate
          </p>
          <h2 className="text-slate-900 text-4xl md:text-5xl font-bold mb-4">
            Get Your Free Quote Today
          </h2>
          <p className="text-slate-500 text-base mb-4">
            No obligation. Honest pricing. Fast response.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500 mb-4">
            {['No Obligation', 'Honest Pricing', 'Fast Response'].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-4 h-4 flex items-center justify-center text-[#1a3fa8]">
                  <i className="ri-checkbox-circle-fill" />
                </span>
                {t}
              </span>
            ))}
          </div>
          <a
            href="tel:8634527177"
            className="inline-flex items-center gap-2 text-[#1a3fa8] font-semibold text-sm cursor-pointer hover:text-[#15317e]"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-phone-fill" />
            </span>
            Prefer to call? (863) 452-7177
          </a>
        </div>

        {/* Form */}
        {status === 'success' ? (
          <div className="text-center py-16 bg-blue-50 border border-blue-100 rounded-lg">
            <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full mx-auto mb-4">
              <i className="ri-checkbox-circle-fill text-[#1a3fa8] text-3xl" />
            </div>
            <h3 className="text-slate-900 text-2xl font-bold mb-2">Quote Request Sent!</h3>
            <p className="text-slate-500 text-sm">
              We&apos;ll get back to you shortly. Or call us at{' '}
              <a href="tel:8634527177" className="text-[#1a3fa8] font-semibold">
                (863) 452-7177
              </a>
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            method="POST"
            data-readdy-form
            className="bg-slate-50 border border-slate-100 rounded-lg p-8 md:p-10 border-l-4 border-l-[#1a3fa8]"
          >
            {/* Name row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="first_name" className={labelClass}>First Name *</label>
                <input
                  id="first_name"
                  name="first_name"
                  type="text"
                  required
                  placeholder="John"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="last_name" className={labelClass}>Last Name *</label>
                <input
                  id="last_name"
                  name="last_name"
                  type="text"
                  required
                  placeholder="Smith"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="phone" className={labelClass}>Phone *</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="(863) 000-0000"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Service */}
            <div className="mb-5">
              <label htmlFor="service" className={labelClass}>Service Needed *</label>
              <select
                id="service"
                name="service"
                required
                className={inputClass}
                defaultValue=""
              >
                <option value="" disabled>Select a service...</option>
                {SERVICES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Address */}
            <div className="mb-5">
              <label htmlFor="address" className={labelClass}>Property Address *</label>
              <input
                id="address"
                name="address"
                type="text"
                required
                placeholder="123 Main St, Avon Park, FL 33825"
                className={inputClass}
              />
            </div>

            {/* Message */}
            <div className="mb-7">
              <label htmlFor="message" className={labelClass}>
                Message{' '}
                <span className="text-slate-400 font-normal">({charCount}/500)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={500}
                placeholder="Tell us about your property, what needs cleaning, or any special requests..."
                className={`${inputClass} resize-none`}
                onChange={(e) => setCharCount(e.target.value.length)}
              />
            </div>

            {/* Error */}
            {status === 'error' && (
              <p className="text-red-600 text-sm mb-4">
                Something went wrong. Please try again or call us at (863) 452-7177.
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-[#1a3fa8] hover:bg-[#15317e] disabled:bg-blue-400 text-white font-bold uppercase tracking-wider text-sm py-4 rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
            >
              {status === 'submitting' ? (
                <>
                  <i className="ri-loader-4-line animate-spin" />
                  Sending Request...
                </>
              ) : (
                <>
                  <i className="ri-send-plane-fill" />
                  Submit Free Quote Request
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
