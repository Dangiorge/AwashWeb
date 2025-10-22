"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";

const images = [
  "/image/gallery/img1.jpg",
  "/image/gallery/img2.jpg",
  "/image/gallery/img3.jpg",
  "/image/gallery/img4.jpg",
  "/image/gallery/img5.jpg",
  "/image/gallery/img6.jpg",
  "/image/gallery/img7.jpg",
  "/image/gallery/img8.jpg",
  "/image/gallery/img9.jpg",
  "/image/gallery/img10.jpg",
  "/image/gallery/img11.jpg",
  "/image/gallery/img12.jpg",
];
export default function DiscoverGallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);

  // Auto-cycle top image
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Go to next image manually (mobile)
  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section className="py-16 bg-white lg:px-30 relative">
      <h2 className="lg:text-5xl text-[#006bff] text-4xl font-bold text-left mb-10">Discover Our Hospital</h2>

      {/* Large Top Image */}
      <div className="w-full  mx-auto mb-6 relative">
        <img
          src={images[currentIndex]}
          alt="Hospital View"
          className="w-full h-[480px] object-cover  shadow-gray-700 shadow-lg  transition-all duration-500"
        />

        {/* Mobile Next Button */}
        <button
          onClick={goNext}
          className="lg:hidden absolute right-4 top-1/2 -translate-y-1/2 bg-[#006bff] text-white p-2 rounded-full shadow-md"
        >
          <ChevronRight size={24} />
        </button>

        {/* Dots for mobile */}
        <div className="lg:hidden absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail Gallery (Desktop Only) — fixed position, non-scrolling */}
      <div
        ref={scrollRef}
        className="hidden lg:flex  py-5 gap-4 px-4 overflow-x-auto scrollbar-hide cursor-grab"
        style={{ scrollBehavior: "smooth" }}
      >
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Thumbnail ${idx + 1}`}
            className={`h-28 w-44 object-cover rounded-sm flex-shrink-0 transition-all duration-300 ${
              idx === currentIndex ? "ring-4 ring-[#006bff] scale-105" : "opacity-70 hover:opacity-100"
            }`}
            onClick={() => setCurrentIndex(idx)}
          />
        ))}
      </div>
    </section>
  );
}
