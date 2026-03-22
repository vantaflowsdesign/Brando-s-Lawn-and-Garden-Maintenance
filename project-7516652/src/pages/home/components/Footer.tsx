import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribeStatus('idle');

    try {
      const formBody = new URLSearchParams();
      formBody.append('email', email);

      const response = await fetch('https://readdy.ai/api/form/d6np5qahfaca3v9jd9pg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });

      if (response.ok) {
        setSubscribeStatus('success');
        setEmail('');
      } else {
        setSubscribeStatus('error');
      }
    } catch (error) {
      setSubscribeStatus('error');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#1A1A1A] rounded-t-3xl mx-8 lg:mx-16 mt-24">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-16">
        {/* Upper Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-12 mb-20">
          {/* Newsletter Signup */}
          <div className="lg:col-span-4">
            <h3 className="text-5xl font-light text-white mb-4 leading-tight">Stay Updated</h3>
            <p className="text-base text-gray-400 leading-relaxed mb-6">
              Get lawn care tips and seasonal offers delivered to your inbox
            </p>
            <form id="newsletter-form" data-readdy-form onSubmit={handleSubscribe} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="w-full bg-transparent border-b-2 border-white/30 focus:border-white text-white placeholder-gray-500 py-3 outline-none transition-colors text-base"
                />
              </div>
              <button
                type="submit"
                className="bg-white hover:bg-gray-100 text-gray-900 font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                Subscribe
                <i className="ri-arrow-right-line"></i>
              </button>
              {subscribeStatus === 'success' && (
                <p className="text-[#7ED321] text-sm">Thank you for subscribing!</p>
              )}
              {subscribeStatus === 'error' && (
                <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
              )}
            </form>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-base text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => scrollToSection('services-section')}
                  className="text-base text-white hover:text-[#7ED321] transition-colors underline cursor-pointer"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq-section')}
                  className="text-base text-white hover:text-[#7ED321] transition-colors underline cursor-pointer"
                >
                  Service Areas
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact-section')}
                  className="text-base text-white hover:text-[#7ED321] transition-colors underline cursor-pointer"
                >
                  Get a Quote
                </button>
              </li>
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="text-base text-white hover:text-[#7ED321] transition-colors underline cursor-pointer"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-base text-white uppercase tracking-wider mb-6">Contact</h4>
            <div className="space-y-4">
              <a
                href="tel:0401428626"
                className="flex items-center gap-3 text-base text-white hover:text-[#7ED321] transition-colors"
              >
                <i className="ri-phone-line text-xl text-[#7ED321]"></i>
                <span>0401 428 626</span>
              </a>
              <a
                href="mailto:brub02@hotmail.com"
                className="flex items-center gap-3 text-base text-white hover:text-[#7ED321] transition-colors"
              >
                <i className="ri-mail-line text-xl text-[#7ED321]"></i>
                <span>brub02@hotmail.com</span>
              </a>
              <div className="pt-4">
                <p className="text-sm text-white uppercase tracking-wider mb-3">Location</p>
                <p className="text-base text-gray-400 leading-relaxed">
                  110–112 Boxer Avenue<br />
                  Shailer Park QLD 4128
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Section - Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Media */}
            <div className="flex items-center gap-6">
              <a
                href="https://www.facebook.com/profile.php?id=100065466519819"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#7ED321] transition-colors underline text-sm"
              >
                Facebook
              </a>
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-400 text-center">
              © 2025 Brando's Lawn and Garden Maintenance. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              <a href="#" className="text-white hover:text-[#7ED321] transition-colors underline text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-white hover:text-[#7ED321] transition-colors underline text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}