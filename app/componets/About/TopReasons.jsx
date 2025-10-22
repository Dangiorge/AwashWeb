"use client";

import Image from "next/image";

const reasons = [
  {
    icon: "/image/doctor.png",
    title: "Expert Doctors",
    description: "Our team includes leading specialists in every department.",
  },
  {
    icon: "/image/heart.png",
    title: "24/7 Emergency Care",
    description: "We’re always ready for critical medical attention.",
  },
  {
    icon: "/image/lungs.png",
    title: "Modern Facilities",
    description: "Our hospital is equipped with the latest medical technology.",
  },
  {
    icon: "/image/kidney.png",
    title: "Patient-Centered",
    description: "Compassionate care focused on individual needs.",
  },
  {
    icon: "/image/brain.png",
    title: "High Hygiene Standards",
    description: "Clean, safe, and comfortable environment for all.",
  },
  {
    icon: "/image/medical-kit.png",
    title: "Affordable Services",
    description: "Quality care at a price you can afford.",
  },
];

export default function TopReasons() {
  return (
    <section className="py-16 bg-[#006bff] ">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="lg:text-6xl text-3xl font-bold text-gray-50 mb-20">
          Top Reasons to Choose Us
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-4 relative">
                <Image
                  src={item.icon}
                  alt={item.title}
                  layout="fill"
                  objectFit="contain"
                />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
