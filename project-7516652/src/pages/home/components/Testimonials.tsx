import { useState } from 'react';

const testimonials = [
  {
    rating: 5,
    text: "Brendon was absolutely fantastic! From my first point of contact, Brendon has been true to his word. He kept me informed, he arrived on the scheduled day, he arrived on time! AND he did a fantastic job. His has excellent customer skills, has meticulous attention to detail, and he did a quality job. Thank you Brendon!",
    author: 'Merron Davidson',
    location: 'Local Guide · 31 reviews · 13 photos',
    avatar: 'https://readdy.ai/api/search-image?query=professional-headshot-portrait-of-friendly-australian-woman-in-her-40s-smiling-warmly-natural-outdoor-lighting-casual-smart-attire-approachable-genuine-expression-high-quality-photography&width=120&height=120&seq=testimonial-avatar-1&orientation=squarish',
  },
  {
    rating: 5,
    text: "Always Reliable. Our lawns and hedges have been maintained for many years by Brendon. Takes pride in his work and it shows. Happy to recommend.",
    author: 'Christina Stone',
    location: '8 reviews',
    avatar: 'https://readdy.ai/api/search-image?query=professional-headshot-portrait-of-friendly-australian-woman-in-her-50s-smiling-confidently-natural-outdoor-lighting-casual-business-attire-trustworthy-genuine-expression-high-quality-photography&width=120&height=120&seq=testimonial-avatar-4&orientation=squarish',
  },
  {
    rating: 5,
    text: "Friendly, on time, efficient, hard working, trustworthy, affordable, responsive and so helpful in keeping on top of my large yard and gardens. Very happy and Brendon does a awesome job everytime. Highly recommend Brendo\'s Lawn and Garden Maintenance.",
    author: 'Karen W',
    location: '3 reviews',
    avatar: 'https://readdy.ai/api/search-image?query=professional-headshot-portrait-of-friendly-australian-woman-in-her-30s-smiling-professionally-natural-outdoor-lighting-business-casual-attire-confident-genuine-expression-high-quality-photography&width=120&height=120&seq=testimonial-avatar-5&orientation=squarish',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#F0F9F4]">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left Side */}
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="text-[#7ED321] text-8xl font-serif mb-4 opacity-20">"</div>
              <p className="text-sm uppercase tracking-wider text-gray-500 mb-3">(TESTIMONIALS)</p>
              <h2 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gray-900">What Our Clients</span>
                <br />
                <span className="text-gray-500">Say About Our Work</span>
              </h2>

              {/* Navigation Controls */}
              <div className="flex items-center gap-4 mt-12">
                <button
                  onClick={handlePrevious}
                  className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-gray-300 text-gray-600 hover:border-[#7ED321] hover:text-[#7ED321] transition-all duration-300 cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <i className="ri-arrow-left-line text-xl"></i>
                </button>
                <button
                  onClick={handleNext}
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-[#7ED321] text-white hover:bg-[#6BC018] transition-all duration-300 cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <i className="ri-arrow-right-line text-xl"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Review Card */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-2xl p-10 lg:p-12 relative">
              {/* Star Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-2xl text-[#7ED321]"></i>
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="text-2xl text-gray-700 leading-relaxed mb-8 font-light">
                "{currentTestimonial.text}"
              </blockquote>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 flex items-center justify-center rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">— {currentTestimonial.author}</p>
                  <p className="text-base text-gray-600">{currentTestimonial.location}</p>
                </div>
              </div>

              {/* Decorative Quote Mark */}
              <div className="absolute top-8 right-8 text-[#7ED321] text-6xl opacity-10 font-serif">"</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}