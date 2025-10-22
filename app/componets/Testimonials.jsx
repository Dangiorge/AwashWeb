"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "The care I received was exceptional. The doctors were very kind and professional.A well-organized and clean hospital. The service was very satisfying.",
    name: "Sarah Amanuel",
    title: "Patient",
    image: "/image/doctors.jpg",
    rating: 5,
  },
  {
    quote:
      "A well-organized and clean hospital. The service was very satisfying. A well-organized and clean hospital. The service was very satisfying.",
    name: "Daniel Bekele",
    title: "Family Member",
    image: "/image/doctors.jpg",
    rating: 4,
  },
  {
    quote:
      "Excellent experience during my surgery. Everything went smoothly.A well-organized and clean hospital. The service was very satisfying.",
    name: "Marta Lemma",
    title: "Patient",
    image: "/image/doctors.jpg",
    rating: 5,
  },
  {
    quote:
      "Friendly staff, clean environment, and fast service. Highly recommend.A well-organized and clean hospital. The service was very satisfying.",
    name: "Tewodros H.",
    title: "Patient",
    image: "/image/doctors.jpg",
    rating: 5,
  },
  {
    quote:
      "My son received excellent treatment. We’re thankful for the entire team.A well-organized and clean hospital. The service was very satisfying.",
    name: "Aster K.",
    title: "Mother",
    image: "/image/doctors.jpg",
    rating: 5,
  },
  {
    quote:
      "I appreciate the professionalism and attention to detail from the nurses.A well-organized and clean hospital. The service was very satisfying.",
    name: "Meron F.",
    title: "Patient",
    image: "/image/doctors.jpg",
    rating: 4,
  },
];

export default function Testimonials() {
  const scrollRef = useRef(null);
  const intervalRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const cardWidth = 580; // new card width in pixels
  const scrollSpeed = 1;
  const scrollDelay = 10;

  // Start auto scroll loop
  const startAutoScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    intervalRef.current = setInterval(() => {
      if (!hovering) {
        container.scrollLeft += scrollSpeed;

        // Loop when at halfway (since content is duplicated)
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }

        // Set dot index
        const index =
          Math.floor(container.scrollLeft / cardWidth) % testimonials.length;
        setCurrentIndex(index);
      }
    }, scrollDelay);
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    // Duplicate content for seamless scroll
    const originalContent = container.innerHTML;
    container.innerHTML += originalContent;

    startAutoScroll();

    return () => clearInterval(intervalRef.current);
  }, []);

  const scrollToIndex = (index) => {
    const container = scrollRef.current;
    if (!container) return;
    const scrollTarget = index * cardWidth;
    container.scrollTo({
      left: scrollTarget,
      behavior: "smooth",
    });
    setCurrentIndex(index);
  };

  return (
    <section className="py-20 lg:px-30 bg-gray-50">
      <h2 className="md:text-6xl text-4xl px-5 lg:px-0 md:px-10 text-[#006bff] mb-4  font-bold text-left ">
        Testimonials
      </h2>
      <h2 className="md:text-4xl text-2xl px-5 md:px-10 text-gray-400 mb-10 font-bold text-left ">
        What Our Patients Say About Us
      </h2>

      <div
        ref={scrollRef}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        className="flex space-x-6 overflow-x-auto scroll-smooth whitespace-nowrap  lg:px-20 scrollbar-hidden"
        style={{ scrollBehavior: "smooth" }}
      >
        {[...testimonials, ...testimonials].map((t, index) => (
          <div
            key={index}
            className="inline-block bg-white rounded-2xl shadow-lg p-8 mx-8 my-9"
          >
            <p className="text-gray-700 text-2xl italic mb-6 leading-relaxed text-wrap min-w-[480px]">
              “{t.quote}”
            </p>
            <div className="flex items-center space-x-4">
              <img
                src={t.image}
                alt={t.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="text-xl font-semibold">{t.name}</h4>
                <p className="text-sm text-gray-500">{t.title}</p>
              </div>
            </div>
            <div className="mt-4 flex text-yellow-400">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            className={`h-2 w-2 rounded-full transition-all ${
              index === currentIndex ? "bg-blue-500 w-4" : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}
