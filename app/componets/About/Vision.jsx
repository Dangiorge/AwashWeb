"use client";

import Image from "next/image";

const content = [
  {
    title: "Our Mission",
    icon: "window.svg",
    text: "To provide compassionate, high-quality, and affordable healthcare to all individuals and communities we serve.",
  },
  {
    title: "Our Vision",
    icon: "globe.svg",
    text: "To be a trusted leader in medical excellence and patient-centered care, recognized nationwide.",
  },
  {
    title: "Our Values",
    icon: "file.svg",
    text: "Integrity, innovation, empathy, respect, and excellence guide everything we do for our patients and staff.",
  },
];

export default function MissionVisionValues() {
  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12">
          Our Mission, Vision & Values
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.map((item, idx) => (
            <div
              key={idx}
              className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition-all text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 relative">
                <Image
                  src={item.icon}
                  alt={item.title}
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <h3 className="text-2xl font-semibold text-blue-700 mb-4">
                {item.title}
              </h3>
              <p className="text-lg text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
