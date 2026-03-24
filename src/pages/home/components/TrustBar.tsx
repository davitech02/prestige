const TRUST_ITEMS = [
  { icon: 'ri-shield-check-fill', text: 'Licensed & Insured' },
  { icon: 'ri-heart-fill', text: 'Family Owned' },
  { icon: 'ri-leaf-fill', text: 'Eco-Friendly' },
  { icon: 'ri-building-2-line', text: 'Residential & Commercial' },
  { icon: 'ri-drop-fill', text: 'Soft Wash Specialists' },
];

export default function TrustBar() {
  return (
    <section className="bg-[#0a1628] py-5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {TRUST_ITEMS.map((item, i) => (
            <div key={item.text} className="flex items-center gap-2.5 text-white">
              {i > 0 && (
                <span className="hidden md:block w-px h-4 bg-white/20 -ml-4 mr-4" />
              )}
              <span className="w-5 h-5 flex items-center justify-center text-blue-400">
                <i className={`${item.icon} text-base`} />
              </span>
              <span className="text-sm font-semibold uppercase tracking-wider whitespace-nowrap">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
