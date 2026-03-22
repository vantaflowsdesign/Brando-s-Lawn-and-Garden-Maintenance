import { useState, useEffect } from 'react';
import Navigation from './Navigation';

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    // Trigger entrance animations after mount
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Keyframe styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&display=swap');
        @keyframes kenBurns {
          0%   { transform: scale(1.08) translateX(0px); }
          50%  { transform: scale(1.13) translateX(-18px); }
          100% { transform: scale(1.08) translateX(0px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(36px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes floatBadge {
          0%, 100% { transform: translateY(0px); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .ken-burns {
          animation: kenBurns 18s ease-in-out infinite;
        }
        .float-badge {
          animation: floatBadge 3.5s ease-in-out infinite;
        }
        .headline-font {
          font-family: 'Cormorant Garamond', Georgia, serif;
          letter-spacing: -0.02em;
        }
      `}</style>

      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=ultra-realistic-commercial-photography-of-professional-lawn-care-scene-showing-perfectly-maintained-residential-lawn-with-visible-bright-green-mowing-stripes-demonstrating-expert-results-professional-gardener-wearing-practical-work-boots-gloves-and-cap-mowing-with-modern-push-mower-positioned-on-right-side-of-frame-focused-on-work-clean-suburban-backyard-with-neat-modern-house-trimmed-hedges-small-trees-garden-beds-in-background-well-maintained-neighborhood-left-side-open-with-negative-space-for-text-natural-early-morning-sunlight-soft-shadows-fresh-clean-inviting-atmosphere-newly-completed-lawn-care-job-sunlight-highlighting-grass-texture-and-stripes-depth-of-field-sharp-foreground-soft-background-professional-photography-natural-vibrant-colors-strong-green-tones-calm-organized-visually-satisfying-premium-landscaping-advertisement-aesthetic-cinematic-horizontal-composition&width=1920&height=1080&seq=hero-lawn-care-main&orientation=landscape"
          alt="Professional lawn care service"
          className="ken-burns w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>
      </div>

      {/* Navigation */}
      <Navigation scrolled={scrolled} />

      {/* Hero Content */}
      <div className="relative h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          <div className="w-full lg:w-1/2 flex flex-col">

            {/* Floating badge */}
            <div
              className="float-badge self-end -mr-2 sm:-mr-4 inline-flex items-center gap-2 bg-[#7ED321]/20 backdrop-blur-sm border border-[#7ED321]/40 text-[#c8f06a] text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-5 sm:mb-8"
              style={{
                opacity: loaded ? 1 : 0,
                animation: loaded
                  ? 'fadeUp 0.7s ease forwards, floatBadge 3.5s ease-in-out 0.7s infinite'
                  : 'none',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#7ED321] inline-block" style={{ animation: 'fadeIn 1s ease 0.7s both' }}></span>
              Serving QLD &amp; Brisbane Regions
            </div>

            {/* Headline */}
            <h1
              className="headline-font text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-none mb-4 sm:mb-6"
              style={{
                textShadow: '0 2px 24px rgba(0,0,0,0.4)',
                opacity: loaded ? 1 : 0,
                animation: loaded ? 'fadeUp 0.8s ease 0.2s both' : 'none',
              }}
            >
              Professional<br />
              Lawn Care<br />
              <span
                style={{
                  background: 'linear-gradient(90deg, #a8e063, #7ED321, #c8f06a, #7ED321)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'shimmer 4s linear 1.2s infinite',
                  display: 'inline-block',
                }}
              >
                That Transforms
              </span>
            </h1>

            {/* Subheading */}
            <p
              className="text-base sm:text-xl lg:text-2xl text-white/90 font-light mb-7 sm:mb-10 leading-relaxed"
              style={{
                textShadow: '0 1px 10px rgba(0,0,0,0.3)',
                opacity: loaded ? 1 : 0,
                animation: loaded ? 'fadeUp 0.8s ease 0.45s both' : 'none',
              }}
            >
              Premium garden maintenance services<br />for your outdoor space
            </p>

            {/* Buttons */}
            <div
              className="flex flex-col sm:flex-row gap-3 sm:gap-5"
              style={{
                opacity: loaded ? 1 : 0,
                animation: loaded ? 'fadeUp 0.8s ease 0.65s both' : 'none',
              }}
            >
              <button
                onClick={scrollToContact}
                className="group bg-[#7ED321] hover:bg-[#6BC018] text-gray-900 font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg transition-all duration-300 flex items-center justify-center gap-3 whitespace-nowrap cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0"
              >
                Get Free Quote
                <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-white/20 rounded-full group-hover:translate-x-1 transition-transform duration-300">
                  <i className="ri-arrow-right-line text-lg sm:text-xl"></i>
                </span>
              </button>
              <button
                onClick={scrollToServices}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg border-2 border-white/70 hover:border-white transition-all duration-300 whitespace-nowrap cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                View Services
              </button>
            </div>

            {/* Stats row */}
            <div
              className="flex gap-5 sm:gap-8 mt-8 sm:mt-12"
              style={{
                opacity: loaded ? 1 : 0,
                animation: loaded ? 'fadeUp 0.8s ease 0.85s both' : 'none',
              }}
            >
              {[
                { value: '10+', label: 'Years Experience' },
                { value: '500+', label: 'Happy Clients' },
                { value: '5★', label: 'Google Rating' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-[#7ED321]" style={{ textShadow: '0 0 20px rgba(126,211,33,0.4)' }}>
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-xs sm:text-sm mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{
          opacity: loaded ? 1 : 0,
          animation: loaded ? 'fadeIn 1s ease 1.4s both' : 'none',
        }}
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" style={{ animation: 'floatBadge 2s ease-in-out infinite' }}></div>
      </div>
    </section>
  );
}
