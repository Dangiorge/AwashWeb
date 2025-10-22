"use client";

import { useState } from "react";

const services = [
  {
    title: "Cardiology",
    description:
      "Heart care and diagnostics. Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/doctors.jpg",
  },
  {
    title: "Pediatrics",
    description:
      "Children's health and wellness.Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/ampoules.jpg",
  },
  {
    title: "Radiology",
    description:
      "X-ray, CT, MRI & more.Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/sergery.jpg",
  },
  {
    title: "Orthopedics",
    description:
      "Bone and joint care.Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/doctors.jpg",
  },
  {
    title: "Gynecology",
    description:
      "Bone and joint care..Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/doctors.jpg",
  },
  {
    title: "Neurology",
    description:
      "Brain & nerve treatment.Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/doctors.jpg",
  },
  {
    title: "General Surgery",
    description:
      "Surgical treatments.Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/doctors.jpg",
  },
  {
    title: "Emergency",
    description:
      "24/7 emergency care.Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/doctors.jpg",
  },
  {
    title: "Emergency",
    description:
      "24/7 emergency care.Children's health and wellness. Bone and joint care.Bone and joint care.",
    image: "/image/doctors.jpg",
  },
  // Add more as needed
];

const ITEMS_PER_PAGE = 4;

function ServicesSection() {
  const [hoveredImage, setHoveredImage] = useState(services[0].image);
  const [currentPage, setCurrentPage] = useState(1);

  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentServices = services.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(services.length / ITEMS_PER_PAGE);

  return (
    <div className="py-20 px-5 md:px-20 bg-white">
      <div className="flex justify-center items-center">
        <div className="text-center font-bold tracking-wider lg:text-6xl text-4xl mb-20 max-w-[780px]">
          Our Specality
        </div>
      </div>
      <div className="flex flex-col lg:flex-row items-stretch ">
        {/* Left Image */}
        <div className="w-full flex-1 bg-white flex items-start justify-center p-4">
          <img
            src={hoveredImage}
            alt="Service Preview"
            className="rounded-xl w-full md:h-[620px] h-[380px] object-cover transition duration-300"
          />
        </div>

        {/* Right Services */}
        <div className="w-full flex-1 md:p-6 py-5 flex flex-col justify-between">
          <div className="flex flex-col gap-6 h-[600px]">
            {currentServices.map((service, idx) => (
              <div
                key={idx}
                className="bg-white p-3 rounded-xl shadow hover:bg-blue-50 cursor-pointer transition"
                onMouseEnter={() => setHoveredImage(service.image)}
              >
                <h3 className="md:text-2xl text-xl text-gray-900 mb-4 font-semibold">
                  {service.title}
                </h3>
                <p className="md:text-xl text-md  text-gray-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-10 flex  justify-center ">
            <div className="border px-8 py-2 border-gray-300 rounded-lg">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 mr-2 border-gray-400 rounded-sm border ${
                    currentPage === i + 1
                      ? "bg-[#05a1ff] text-white"
                      : "bg-white text-gray-600"
                  } hover:bg-blue-500 hover:text-white transition`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicesSection;
