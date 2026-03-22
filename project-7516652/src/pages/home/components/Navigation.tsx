interface NavigationProps {
  scrolled: boolean;
}

export default function Navigation({ scrolled }: NavigationProps) {
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-black/30'
      }`}
    >
      <div className="w-full pl-2 pr-4 lg:pl-4 lg:pr-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo + Brand Name */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img
              src="https://static.readdy.ai/image/039ee5f26b506d36eb93f8ce6e7a7031/b71b3b2bf34f5df0ea27eab56ce25a7a.jpeg"
              alt="Brando's Lawn and Garden Maintenance"
              className="h-16 w-auto"
            />
            <span className={`hidden md:block text-lg font-bold whitespace-nowrap ${scrolled ? 'text-[#7ED321]' : 'text-[#7ED321]'}`}>
              Brando's Lawn and Garden Maintenance
            </span>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-6">
            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('services-section')}
                className={`text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#7ED321]' : 'text-white hover:text-[#7ED321]'
                }`}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('gallery-section')}
                className={`text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#7ED321]' : 'text-white hover:text-[#7ED321]'
                }`}
              >
                Our Work
              </button>
              <button
                onClick={() => scrollToSection('faq-section')}
                className={`text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#7ED321]' : 'text-white hover:text-[#7ED321]'
                }`}
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('contact-section')}
                className={`text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled ? 'text-gray-700 hover:text-[#7ED321]' : 'text-white hover:text-[#7ED321]'
                }`}
              >
                Contact
              </button>
            </div>

            <a
              href="tel:0401428626"
              className={`hidden sm:flex items-center gap-2 text-base font-medium transition-colors ${
                scrolled ? 'text-gray-700 hover:text-[#7ED321]' : 'text-white hover:text-[#7ED321]'
              }`}
            >
              <i className="ri-phone-line text-lg"></i>
              <span className="whitespace-nowrap">0401 428 626</span>
            </a>
            <button
              onClick={() => scrollToSection('contact-section')}
              className="bg-[#7ED321] hover:bg-[#6BC018] text-gray-900 font-semibold px-6 py-3 rounded-full text-sm transition-all duration-300 whitespace-nowrap cursor-pointer"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}