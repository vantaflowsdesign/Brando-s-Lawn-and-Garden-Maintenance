import { useState } from 'react';

const faqs = [
  {
    question: 'How often should I mow my lawn?',
    answer: 'During the growing season (spring and summer), we recommend mowing every 7-10 days. In autumn and winter, every 2-3 weeks is usually sufficient. The frequency depends on grass type, weather conditions, and your desired lawn appearance.',
  },
  {
    question: 'Do you bring your own equipment?',
    answer: 'Yes, we bring all professional-grade equipment needed for the job, including mowers, trimmers, edgers, and blowers. Our tools are regularly maintained and serviced to ensure the best results for your lawn.',
  },
  {
    question: 'Do you service rental properties?',
    answer: 'Absolutely! We work with many property managers and landlords throughout the Gold Coast area. We can set up regular maintenance schedules and provide invoicing that makes property management easier.',
  },
  {
    question: 'Do you offer one-time yard cleanups?',
    answer: 'Yes, we offer comprehensive one-time cleanup services for overgrown yards, seasonal cleanups, or pre-sale property preparation. This includes mowing, trimming, weeding, debris removal, and general tidying.',
  },
  {
    question: 'What areas do you service?',
    answer: 'We service Labrador and surrounding Gold Coast suburbs including Southport, Main Beach, Surfers Paradise, Broadbeach, Burleigh Heads, and nearby areas. Contact us to confirm if we service your specific location.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">Everything you need to know about our services</p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white border border-gray-200 rounded-xl overflow-hidden transition-all duration-300 hover:border-l-4 hover:border-l-[#7ED321] cursor-pointer ${
                openIndex === index ? 'border-l-4 border-l-[#7ED321]' : ''
              }`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex items-center justify-between p-6">
                <h3 className="text-xl font-medium text-gray-900 pr-8">{faq.question}</h3>
                <div
                  className={`w-10 h-10 flex items-center justify-center flex-shrink-0 bg-gray-100 rounded-full transition-all duration-300 ${
                    openIndex === index ? 'bg-[#7ED321] rotate-45' : ''
                  }`}
                >
                  <i
                    className={`ri-add-line text-2xl transition-colors ${
                      openIndex === index ? 'text-white' : 'text-gray-600'
                    }`}
                  ></i>
                </div>
              </div>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 pt-0">
                  <p className="text-base text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => {
              const contactSection = document.getElementById('contact-section');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="text-[#7ED321] font-medium text-base hover:underline cursor-pointer whitespace-nowrap"
          >
            Still have questions? Contact us
          </button>
        </div>
      </div>
    </section>
  );
}