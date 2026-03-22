const categories = [
  {
    icon: 'ri-plant-line',
    title: 'Lawn Care',
    color: '#7ED321',
    items: ['Mowing', 'Brushcutting', 'Vertical edging', 'Turf removal', 'New turf installation'],
  },
  {
    icon: 'ri-seedling-line',
    title: 'Garden Maintenance',
    color: '#7ED321',
    items: ['Planting', 'Mulching', 'Garden bed restoration', 'General garden upkeep'],
  },
  {
    icon: 'ri-scissors-cut-line',
    title: 'Hedge & Tree Services',
    color: '#7ED321',
    items: ['Hedge trimming', 'Pruning', 'Tree removal'],
  },
  {
    icon: 'ri-leaf-line',
    title: 'Weed Control',
    color: '#7ED321',
    items: ['Weed removal', 'Weed spraying'],
  },
];

export default function Services() {
  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services-section" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16">
          <div>
            <span className="inline-block text-[#7ED321] text-sm font-semibold tracking-widest uppercase mb-3">What We Do</span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Our Services
            </h2>
          </div>
          <p className="text-base sm:text-lg text-gray-500 max-w-md leading-relaxed mt-6 lg:mt-0">
            From routine lawn mowing to full garden transformations — we handle it all with care and expertise.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="group bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#7ED321] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-2xl"></div>

              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center bg-[#7ED321]/10 rounded-xl mb-5">
                <i className={`${cat.icon} text-2xl text-[#7ED321]`}></i>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">{cat.title}</h3>

              {/* Service list */}
              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-600 text-sm">
                    <span className="w-4 h-4 flex items-center justify-center">
                      <i className="ri-check-line text-[#7ED321] text-base"></i>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Pricing Note + CTA */}
        <div className="bg-[#f7fdf0] border border-[#7ED321]/25 rounded-2xl px-6 sm:px-10 py-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 flex items-center justify-center bg-[#7ED321]/15 rounded-full shrink-0 mt-0.5">
                <i className="ri-information-line text-[#7ED321] text-xl"></i>
              </div>
              <div>
                <p className="text-gray-800 font-semibold text-base mb-2">Transparent, Flexible Pricing</p>
                <div className="flex flex-col sm:flex-row gap-3 mb-3">
                  <div className="flex items-center gap-2 bg-white border border-[#7ED321]/20 rounded-lg px-3 py-2">
                    <i className="ri-time-line text-[#7ED321] text-base"></i>
                    <span className="text-sm text-gray-700"><strong className="text-gray-900">$60/hr</strong> labour</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white border border-[#7ED321]/20 rounded-lg px-3 py-2">
                    <i className="ri-gas-station-line text-[#7ED321] text-base"></i>
                    <span className="text-sm text-gray-700"><strong className="text-gray-900">$20</strong> flat fuel levy per visit</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white border border-[#7ED321]/20 rounded-lg px-3 py-2">
                    <i className="ri-shopping-basket-line text-[#7ED321] text-base"></i>
                    <span className="text-sm text-gray-700">Materials at cost</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xl">
                  Pricing varies depending on job size, time required, and materials used (such as mulch, plants, or turf). Contact us for a free quote tailored to your property.
                </p>
              </div>
            </div>
            <button
              onClick={scrollToContact}
              className="shrink-0 bg-[#7ED321] hover:bg-[#6BC018] text-gray-900 font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-300 flex items-center gap-2 whitespace-nowrap cursor-pointer shadow hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
            >
              Get a Free Quote
              <span className="w-6 h-6 flex items-center justify-center bg-white/25 rounded-full">
                <i className="ri-arrow-right-line text-base"></i>
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
