import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    propertySize: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formBody = new URLSearchParams();
      formBody.append('name', formData.name);
      formBody.append('email', formData.email);
      formBody.append('phone', formData.phone);
      formBody.append('service', formData.service);
      formBody.append('propertySize', formData.propertySize);
      formBody.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/form/d6np5qahfaca3v9jd9pg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formBody.toString(),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          propertySize: '',
          message: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact-section" className="py-24 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">

        {/* Service Areas Banner */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="inline-block bg-[#7ED321]/10 text-[#5EA016] text-sm font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-4">Where We Work</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Our Service Areas</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We proudly provide lawn and garden maintenance services across the Logan, Brisbane, Bayside, and Gold Coast areas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {[
              { icon: 'ri-map-pin-2-line', area: 'Logan Area', desc: 'Shailer Park, Springwood, Loganholme, Daisy Hill & surrounds' },
              { icon: 'ri-building-2-line', area: 'Brisbane Area', desc: 'South Brisbane, Carindale, Sunnybank, Eight Mile Plains & surrounds' },
              { icon: 'ri-anchor-line', area: 'Bayside Area', desc: 'Redland Bay, Cleveland, Victoria Point, Capalaba & surrounds' },
              { icon: 'ri-sun-line', area: 'Gold Coast Area', desc: 'Labrador, Southport, Biggera Waters, Parkwood, Helensvale, Runaway Bay & surrounds' },
            ].map((item) => (
              <div key={item.area} className="bg-white rounded-xl p-6 border border-gray-100 flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-[#7ED321]/10 rounded-xl flex-shrink-0">
                  <i className={`${item.icon} text-2xl text-[#7ED321]`}></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{item.area}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#7ED321]/8 border border-[#7ED321]/20 rounded-xl px-6 py-4 text-center" style={{ backgroundColor: 'rgba(126, 211, 33, 0.06)' }}>
            <p className="text-gray-700 text-sm">
              <strong>Not sure if we service your location?</strong> Contact us today and we'll be happy to help.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Zone - Map */}
          <div className="lg:col-span-3 relative">
            <div className="rounded-xl overflow-hidden h-[600px]">
              <iframe
                src="https://maps.google.com/maps?q=110+Boxer+Avenue,+Shailer+Park+QLD+4128,+Australia&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Floating Info Card */}
            <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-xl p-6 max-w-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Brando's Lawn and Garden Maintenance</h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <i className="ri-map-pin-line text-xl text-[#7ED321] mt-1"></i>
                  <div>
                    <p className="text-sm text-gray-700 leading-relaxed">110–112 Boxer Avenue, Shailer Park QLD 4128</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <i className="ri-phone-line text-xl text-[#7ED321]"></i>
                  <a href="tel:0401428626" className="text-sm text-gray-700 hover:text-[#7ED321] transition-colors cursor-pointer">
                    0401 428 626
                  </a>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs font-semibold text-gray-900 mb-2">Business Hours</p>
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex justify-between">
                      <span>Mon - Sat</span>
                      <span>7:00 am - 5:00 pm</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-red-600">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Zone - Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-4xl font-bold text-gray-900 mb-3">Request Your Free Quote</h3>
              <p className="text-base text-gray-600 mb-8">Get a response within 24 hours</p>

              <form id="quote-form" data-readdy-form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    required
                    className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#7ED321] transition-colors text-sm"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                    className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#7ED321] transition-colors text-sm"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                    className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#7ED321] transition-colors text-sm"
                  />
                </div>

                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#7ED321] transition-colors text-sm text-gray-700 cursor-pointer"
                  >
                    <option value="">Select Service Needed</option>
                    <option value="Lawn Mowing & Maintenance">Lawn Mowing & Maintenance</option>
                    <option value="Garden Bed Care">Garden Bed Care</option>
                    <option value="Hedge Trimming & Pruning">Hedge Trimming & Pruning</option>
                    <option value="Yard Cleanup Services">Yard Cleanup Services</option>
                    <option value="Multiple Services">Multiple Services</option>
                  </select>
                </div>

                <div>
                  <select
                    name="propertySize"
                    value={formData.propertySize}
                    onChange={handleChange}
                    required
                    className="w-full h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:border-[#7ED321] transition-colors text-sm text-gray-700 cursor-pointer"
                  >
                    <option value="">Property Size</option>
                    <option value="Small">Small</option>
                    <option value="Medium">Medium</option>
                    <option value="Large">Large</option>
                    <option value="Not Sure">Not Sure</option>
                  </select>
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your lawn care needs..."
                    rows={4}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#7ED321] transition-colors text-sm resize-none"
                  ></textarea>
                  <p className="text-xs text-gray-500 mt-1">{formData.message.length}/500 characters</p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-[#7ED321] hover:bg-[#6BC018] text-white font-semibold rounded-full transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {isSubmitting ? 'Sending...' : 'Send Request'}
                  <i className="ri-send-plane-line text-lg"></i>
                </button>

                {submitStatus === 'success' && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg text-sm">
                    Thank you! We'll get back to you within 24 hours.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
                    Something went wrong. Please try again or call us directly.
                  </div>
                )}

                <p className="text-xs text-gray-500 text-center">
                  We respect your privacy and will never share your information.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}