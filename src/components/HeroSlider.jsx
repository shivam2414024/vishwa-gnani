import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    badge: "कमाल की तैयारी 2026",
    title: "Ready for School Initiative",
    description: "Vishwa Gnani's summer initiative in collaboration with partner organizations to ensure every child entering Grade 1 is ready for school.",
    ctaText: "Read More",
    ctaLink: "/program/read-india",
    bgImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: 2,
    badge: "Empowering Youth",
    title: "Vocational Skill Development",
    description: "Providing employment-oriented technical training, digital literacy, and entrepreneurship opportunities for youth.",
    ctaText: "Explore Courses",
    ctaLink: "/program/vocational-training",
    bgImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1600&auto=format&fit=crop"
  },
  {
    id: 3,
    badge: "Early Learning",
    title: "Childhood Care & Education",
    description: "Supporting community pre-school centers and Anganwadis to build strong foundational literacy and cognitive skills.",
    ctaText: "Learn More",
    ctaLink: "/program/early-childhood",
    bgImage: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1600&auto=format&fit=crop"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[480px] md:h-[550px] overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Slide Background Image */}
          <img
            src={slide.bgImage}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          {/* Dark Overlay gradient for high text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent flex items-center">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-white">
              
              {/* Pratham-Style Yellow Banner Badge */}
              <div className="inline-block bg-amber-400 text-gray-900 font-extrabold px-4 py-2 rounded-lg text-lg md:text-2xl mb-4 shadow-lg transform -rotate-1">
                {slide.badge}
              </div>

              <h1 className="text-3xl md:text-5xl font-black mb-4 max-w-xl leading-tight">
                {slide.title}
              </h1>

              <p className="text-gray-200 text-base md:text-lg max-w-xl mb-6 leading-relaxed">
                {slide.description}
              </p>

              <Link
                to={slide.ctaLink}
                className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-full transition-all shadow-md text-lg"
              >
                {slide.ctaText} →
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Auto-scroll Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
              index === current
                ? 'bg-amber-400 w-8'
                : 'bg-white/50 hover:bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}