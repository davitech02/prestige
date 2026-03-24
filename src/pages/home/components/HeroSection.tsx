import { useState, useEffect } from 'react';

const SLIDES = [
  {
    src: 'https://readdy.ai/api/search-image?query=professional%20male%20technician%20in%20uniform%20pressure%20washing%20car%20vehicle%20outdoor%20powerful%20water%20jet%20spray%20cleaning%20automobile%20action%20shot%20sunny%20day%20suburban%20driveway%20residential%20service%20worker%20detailed%20close%20up%20water%20mist&width=1920&height=1080&seq=ppws-slide001&orientation=landscape',
    alt: 'Professional pressure washing a car',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=professional%20male%20cleaner%20in%20uniform%20mopping%20cleaning%20bright%20modern%20commercial%20office%20room%20interior%20shiny%20spotless%20floor%20wide%20angle%20professional%20service%20worker%20cleaning%20company%20indoor&width=1920&height=1080&seq=ppws-slide002&orientation=landscape',
    alt: 'Professional cleaner cleaning a room interior',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=professional%20man%20pressure%20washing%20concrete%20driveway%20powerful%20high%20pressure%20water%20jet%20spray%20outdoor%20residential%20property%20action%20close%20up%20water%20droplets%20surface%20cleaning%20sunny%20day%20florida&width=1920&height=1080&seq=ppws-slide003&orientation=landscape',
    alt: 'Professional pressure washing a driveway',
  },
  {
    src: 'https://readdy.ai/api/search-image?query=professional%20male%20worker%20soft%20washing%20house%20exterior%20siding%20residential%20home%20clean%20results%20service%20technician%20outdoor%20equipment%20hose%20spray%20suburban%20neighborhood%20bright%20sunny%20florida%20day&width=1920&height=1080&seq=ppws-slide004&orientation=landscape',
    alt: 'Professional soft washing a house exterior',
  },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % SLIDES.length);
        setFading(false);
      }, 600);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goTo = (index: number) => {
    if (index === current) return;
    setFading(true);
    setTimeout(() => {
      setCurrent(index);
      setFading(false);
    }, 400);
  };

  const goPrev = () => goTo((current - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => goTo((current + 1) % SLIDES.length);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Slideshow Background */}
      <div className="absolute inset-0">
        <img
          src={SLIDES[current].src}
          alt={SLIDES[current].alt}
          className={`w-full h-full object-cover object-center transition-opacity duration-700 ${fading ? 'opacity-0' : 'opacity-100'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-[#0a1628]/75 to-[#0a1628]/50" />
      </div>

      {/* Prev / Next Arrows */}
      <button
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/25 border border-white/20 rounded-full transition-all duration-200 cursor-pointer"
      >
        <i className="ri-arrow-left-s-line text-white text-xl" />
      </button>
      <button
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/25 border border-white/20 rounded-full transition-all duration-200 cursor-pointer"
      >
        <i className="ri-arrow-right-s-line text-white text-xl" />
      </button>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32 flex flex-col items-start">
        {/* Badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 bg-blue-800/40 border border-blue-500/40 text-blue-300 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
          <i className="ri-map-pin-2-fill" />
          Avon Park &amp; Highlands County, FL
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up delay-100 text-white text-5xl md:text-7xl font-bold leading-tight max-w-3xl mb-6">
          We Make Your<br />
          <span className="text-blue-400">Property Shine.</span>
        </h1>

        {/* Subtext */}
        <p className="animate-fade-in-up delay-200 text-white/80 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
          Family-owned pressure washing pros serving Avon Park &amp; Highlands County.
          Licensed, insured, and ready to transform your property.
        </p>

        {/* Buttons */}
        <div className="animate-fade-in-up delay-300 flex flex-wrap gap-4 mb-12">
          <button
            onClick={() => scrollTo('quote')}
            className="bg-[#1a3fa8] hover:bg-[#15317e] text-white font-bold uppercase tracking-wider px-8 py-4 rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap text-sm"
          >
            Get a Free Quote
          </button>
          <a
            href="tel:8634527177"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold uppercase tracking-wider px-8 py-4 rounded-md transition-all duration-200 cursor-pointer whitespace-nowrap text-sm"
          >
            <i className="ri-phone-fill text-blue-400" />
            Call (863) 452-7177
          </a>
        </div>

        {/* Trust Badges */}
        <div className="animate-fade-in-up delay-400 flex flex-wrap gap-4">
          {[
            { icon: 'ri-star-fill', text: '5★ Rated', color: 'text-amber-400' },
            { icon: 'ri-time-line', text: '24/7 Available', color: 'text-blue-400' },
            { icon: 'ri-shield-check-line', text: '100% Satisfaction Guaranteed', color: 'text-blue-400' },
          ].map((badge) => (
            <div
              key={badge.text}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium px-4 py-2.5 rounded-full"
            >
              <span className={`w-4 h-4 flex items-center justify-center ${badge.color}`}>
                <i className={badge.icon} />
              </span>
              {badge.text}
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              i === current
                ? 'w-8 h-2.5 bg-white'
                : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
