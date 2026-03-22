import { useState } from 'react';

const galleryImages = [
  {
    id: 1,
    src: 'https://static.readdy.ai/image/039ee5f26b506d36eb93f8ce6e7a7031/42e3821a910f39abf8af8922c8ce20f5.webp',
    title: 'Hedge Shaping',
    location: 'Gold Coast, QLD',
    tag: 'Hedge Trimming',
  },
  {
    id: 2,
    src: 'https://static.readdy.ai/image/039ee5f26b506d36eb93f8ce6e7a7031/d4b54d6c467de5c92f7ae6309f5cef00.webp',
    title: 'Lawn Mowing',
    location: 'Labrador, QLD',
    tag: 'Lawn Mowing',
  },
  {
    id: 3,
    src: 'https://static.readdy.ai/image/039ee5f26b506d36eb93f8ce6e7a7031/2cee6cef01aabf948d9bde09ff69ba01.jpeg',
    title: 'Lawn Mowing & Edging',
    location: 'Mansfield, QLD',
    tag: 'Lawn Mowing',
  },
  {
    id: 4,
    src: 'https://static.readdy.ai/image/039ee5f26b506d36eb93f8ce6e7a7031/73f6a32a2c89498f2dc2d1e1a3cb7fc7.jpeg',
    title: 'Garden Pruning',
    location: 'Arundel, QLD',
    tag: 'Garden Beds',
  },
  {
    id: 5,
    src: 'https://static.readdy.ai/image/039ee5f26b506d36eb93f8ce6e7a7031/ef82d61fdf55cb431f45705bedeb8323.jpeg',
    title: 'Garden Bed Cleanup',
    location: 'Arundel, QLD',
    tag: 'Garden Beds',
  },
  {
    id: 6,
    src: 'https://static.readdy.ai/image/039ee5f26b506d36eb93f8ce6e7a7031/82e87c65132ced8b72154c944cd32561.jpeg',
    title: 'Hedge Trimming & Pruning',
    location: 'Greenslopes, QLD',
    tag: 'Hedge Trimming',
  },
];

const tags = ['All', 'Lawn Mowing', 'Hedge Trimming', 'Garden Beds', 'Full Service'];

export default function BeforeAfter() {
  const [activeTag, setActiveTag] = useState('All');
  const [lightbox, setLightbox] = useState<null | typeof galleryImages[0]>(null);

  const filtered = activeTag === 'All'
    ? galleryImages
    : galleryImages.filter((img) => img.tag === activeTag);

  return (
    <section id="gallery-section" className="py-24 px-8 lg:px-16 bg-[#f7f9f4]">
      <style>{`
        @keyframes fadeUpGallery {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .gallery-item {
          animation: fadeUpGallery 0.55s ease both;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-[#7ED321]/15 text-[#5a9a18] text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
            <i className="ri-image-2-line"></i>
            Our Work
          </span>
          <h2
            className="text-5xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: '-0.02em' }}
          >
            Real Results, Real Yards
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            A snapshot of the work we do every day across the Gold Coast &amp; surrounds.
          </p>
        </div>

        {/* Filter Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                activeTag === tag
                  ? 'bg-[#7ED321] text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#7ED321] hover:text-[#5a9a18]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((img, i) => (
            <div
              key={img.id}
              className="gallery-item group relative overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-300"
              style={{ animationDelay: `${i * 0.08}s` }}
              onClick={() => setLightbox(img)}
            >
              <div className="w-full h-72 overflow-hidden">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <span className="inline-block bg-[#7ED321] text-white text-xs font-bold px-3 py-1 rounded-full mb-2 w-fit">
                  {img.tag}
                </span>
                <h3 className="text-white font-semibold text-base leading-snug">{img.title}</h3>
                <p className="text-white/70 text-xs flex items-center gap-1 mt-1">
                  <i className="ri-map-pin-2-line"></i>
                  {img.location}
                </p>
              </div>

              {/* Zoom icon */}
              <div className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="ri-zoom-in-line text-gray-700 text-sm"></i>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-16 bg-[#7ED321] rounded-2xl px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">Want results like these?</h3>
            <p className="text-white/80 text-base">Get a free, no-obligation quote today.</p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('contact-section');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white hover:bg-gray-50 text-gray-900 font-semibold px-8 py-3.5 rounded-full text-base transition-all duration-300 flex items-center gap-2 whitespace-nowrap cursor-pointer shadow-md hover:-translate-y-0.5"
          >
            Get Free Quote
            <i className="ri-arrow-right-line"></i>
          </button>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-[480px]">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-5 flex items-center justify-between">
              <div>
                <span className="inline-block bg-[#7ED321]/15 text-[#5a9a18] text-xs font-bold px-3 py-1 rounded-full mb-1">
                  {lightbox.tag}
                </span>
                <h3 className="text-gray-900 font-semibold text-lg">{lightbox.title}</h3>
                <p className="text-gray-400 text-sm flex items-center gap-1 mt-0.5">
                  <i className="ri-map-pin-2-line"></i>
                  {lightbox.location}
                </p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-gray-700 text-lg"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
