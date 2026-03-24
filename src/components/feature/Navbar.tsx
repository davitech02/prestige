import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Home', target: 'home' },
  { label: 'Services', target: 'services' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white border-b border-slate-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => scrollTo(e, 'home')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <img
            src="https://public.readdy.ai/ai/img_res/ddf29820-3646-409a-a0af-0e35b9a8ebca.png"
            alt="Prestige Pressure Washing Services Logo"
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => scrollTo(e, link.target)}
              className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                scrolled
                  ? 'text-slate-700 hover:text-[#1a3fa8]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:8634527177"
            className={`flex items-center gap-2 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              scrolled ? 'text-slate-700 hover:text-[#1a3fa8]' : 'text-white hover:text-blue-300'
            }`}
          >
            <span className="w-5 h-5 flex items-center justify-center">
              <i className="ri-phone-fill text-[#1a3fa8] text-base" />
            </span>
            (863) 452-7177
          </a>
          <a
            href="#quote"
            onClick={(e) => scrollTo(e, 'quote')}
            className="bg-[#1a3fa8] hover:bg-[#15317e] text-white text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-md transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            Get a Free Quote
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden cursor-pointer p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <i
            className={`text-2xl transition-colors ${
              scrolled ? 'text-slate-800' : 'text-white'
            } ${menuOpen ? 'ri-close-line' : 'ri-menu-line'}`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => scrollTo(e, link.target)}
              className="text-slate-800 font-semibold uppercase tracking-wider text-sm cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={(e) => scrollTo(e, 'quote')}
            className="bg-[#1a3fa8] text-white text-center font-bold uppercase tracking-wider px-5 py-3 rounded-md cursor-pointer whitespace-nowrap"
          >
            Get a Free Quote
          </a>
          <a
            href="tel:8634527177"
            className="text-[#1a3fa8] font-bold text-center cursor-pointer"
          >
            Call (863) 452-7177
          </a>
        </div>
      )}
    </header>
  );
}
