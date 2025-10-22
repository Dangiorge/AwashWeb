"use client";

import { motion } from "framer-motion";
import { Stethoscope, HeartPulse, Microscope, Activity, BriefcaseMedical } from "lucide-react"; // nice icons
import { FaXRay } from "react-icons/fa6";
import { GiUltrasound,GiMedicalPack } from "react-icons/gi";
import { MdOutlinePregnantWoman } from "react-icons/md";
const services = [
  {
    icon: <Stethoscope className="w-10 h-10 text-[#05a1ff]" />,
    title: "Medical Services",
    description:
      "Comprehensive patient care with experienced doctors across all specialties.",
  },
  {
    icon: <HeartPulse className="w-10 h-10 text-[#05a1ff]" />,
    title: "Emergency Care",
    description:
      "24/7 emergency services with rapid response and modern facilities.",
  },
  {
    icon: <Microscope className="w-10 h-10 text-[#05a1ff]" />,
    title: "Laboratory",
    description:
      "State-of-the-art diagnostic services with quick and reliable results.",
  },
  {
    icon: <Activity className="w-10 h-10 text-[#05a1ff]" />,
    title: "Surgical Services",
    description:
      "Modern operating theaters with highly skilled surgical teams.",
  },
  {
    icon: <BriefcaseMedical className="w-10 h-10 text-[#05a1ff]" />,
    title: "Pharmacy",
    description:
      "Fully stocked pharmacy providing safe and reliable medications with expert guidance.",
  },
  {
    icon: <FaXRay className="w-10 h-10 text-[#05a1ff]" />,
    title: "X-Ray",
    description:
      "Advanced digital X-ray services for accurate and fast diagnostic imaging.",
  },
  {
    icon: <MdOutlinePregnantWoman className="w-10 h-10 text-[#05a1ff]" />,
    title: "Ultrasound",
    description:
      "High-quality ultrasound scanning for precise and safe medical diagnostics.",
  },
  {
    icon: <GiMedicalPack className="w-10 h-10 text-[#05a1ff]" />,
    title: "ICU",
    description:
      "24/7 intensive care unit equipped with modern technology and skilled specialists.",
  },
];

export default function ServicesMession() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-[#05a1ff] mb-4"
        >
          Our Services
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-600 max-w-2xl mx-auto mb-12"
        >
          At Awash General Hospital, we provide a wide range of healthcare
          services with dedication and compassion.
        </motion.p>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-transform hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-[#05a1ff] mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
