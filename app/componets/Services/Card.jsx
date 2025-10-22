"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const services = [
  {
    id: 1,
    title: "Advanced Cardiology",
    image: "/image/services/pharmacy.jpg",
    heading: "Heart Care You Can Trust",
    description: `
      <h4>What We Offer</h4>
      <ul>
        <li>24/7 Emergency Response</li>
        <li>State-of-the-art Cath Lab</li>
        <li>Post-surgery Rehabilitation</li>
      </ul>
      <h4>Technologies Used</h4>
      <p>We utilize ECG, Echo, and MRI tools to deliver fast and accurate results.</p>
    `,
    details: `
      <h4>What We Offer</h4>
      <ul>
        <li>24/7 Emergency Response</li>
        <li>State-of-the-art Cath Lab</li>
        <li>Post-surgery Rehabilitation</li>
      </ul>
      <h4>Technologies Used</h4>
      <p>We utilize ECG, Echo, and MRI tools to deliver fast and accurate results.</p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad, facilis mollitia aspernatur repellendus ratione sed vero excepturi ducimus necessitatibus vel culpa quos voluptates eum non maxime rem perferendis nihil! Praesentium quasi laboriosam dolor molestiae, reprehenderit distinctio, quos reiciendis eveniet at dolorum fuga doloremque sapiente aperiam illo quaerat.</p>
    `,
  },
  {
    id: 2,
    title: "Pediatric Excellence",
    image: "/image/services/EDM.jpg",
    heading: "Care from Birth to Adolescence",
    description: `
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad, </p>
      <ol>
        <li>Vaccinations and wellness checks</li>
        <li>Nutrition and growth monitoring</li>
        <li>Developmental screening</li>
      </ol>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad,</p>
    `,
    details: `
      <h4>Child Care Programs</h4>
      <ul>
        <li>Early development workshops</li>
        <li>Parent-child bonding sessions</li>
      </ul>
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad, facilis mollitia aspernatur repellendus ratione sed vero excepturi ducimus necessitatibus vel culpa quos voluptates eum non maxime rem perferendis nihil! Praesentium quasi laboriosam dolor molestiae, reprehenderit distinctio, quos reiciendis eveniet at dolorum fuga doloremque sapiente aperiam illo quaerat.</p>
    `,
  },
  {
    id: 3,
    title: "Advanced Cardiology",
    image: "/image/services/pharmacy.jpg",
    heading: "Heart Care You Can Trust",
    description: `
      <h4>What We Offer</h4>
      <ul>
        <li>24/7 Emergency Response</li>
        <li>State-of-the-art Cath Lab</li>
        <li>Post-surgery Rehabilitation</li>
      </ul>
      <h4>Technologies Used</h4>
      <p>We utilize ECG, Echo, and MRI tools to deliver fast and accurate results.</p>
    `,
    details: `
      <h4>What We Offer</h4>
      <ul>
        <li>24/7 Emergency Response</li>
        <li>State-of-the-art Cath Lab</li>
        <li>Post-surgery Rehabilitation</li>
      </ul>
      <h4>Technologies Used</h4>
      <p>We utilize ECG, Echo, and MRI tools to deliver fast and accurate results.</p>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad, facilis mollitia aspernatur repellendus ratione sed vero excepturi ducimus necessitatibus vel culpa quos voluptates eum non maxime rem perferendis nihil! Praesentium quasi laboriosam dolor molestiae, reprehenderit distinctio, quos reiciendis eveniet at dolorum fuga doloremque sapiente aperiam illo quaerat.</p>
    `,
  },
  {
    id: 4,
    title: "Pediatric Excellence",
    image: "/image/services/EDM.jpg",
    heading: "Care from Birth to Adolescence",
    description: `
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad, </p>
      <ol>
        <li>Vaccinations and wellness checks</li>
        <li>Nutrition and growth monitoring</li>
        <li>Developmental screening</li>
      </ol>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad,</p>
    `,
    details: `
      <h4>Child Care Programs</h4>
      <ul>
        <li>Early development workshops</li>
        <li>Parent-child bonding sessions</li>
      </ul>
       <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos velit accusantium ad, facilis mollitia aspernatur repellendus ratione sed vero excepturi ducimus necessitatibus vel culpa quos voluptates eum non maxime rem perferendis nihil! Praesentium quasi laboriosam dolor molestiae, reprehenderit distinctio, quos reiciendis eveniet at dolorum fuga doloremque sapiente aperiam illo quaerat.</p>
    `,
  },
];

export default function ServiceCardsSection() {
  const [expandedId, setExpandedId] = useState(null);
  const toggleExpanded = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="pb-16 pt-5 px-4 space-y-10 max-w-7xl mx-auto">
      {services.map((service, idx) => {
        const reversed = idx % 2 !== 0;
        const isExpanded = expandedId === service.id;
        return (
          <AnimatedServiceCard
            key={service.id}
            service={service}
            reversed={reversed}
            isExpanded={isExpanded}
            onToggle={() => toggleExpanded(service.id)}
          />
        );
      })}
    </section>
  );
}

function AnimatedServiceCard({ service, reversed, isExpanded, onToggle }) {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  const slideFrom = reversed ? 100 : -100;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: slideFrom }}
      animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : slideFrom }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`space-y-3 bg-gray-5 lg:p-10 p-5 shadow-xl ${
        reversed ? " bg-[#006bff] text-white" : ""
      }`}
    >
      {/* IMAGE + TEXT ROW */}
      <div
        className={`flex flex-col lg:flex-row ${
          reversed ? "lg:flex-row-reverse  text-white" : ""
        } items-start gap-8`}
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full lg:w-1/2 h-64 object-cover rounded- shadow-md"
        />

        <div className="w-full lg:w-1/2 relative">
          <h3
            className={`text-xl text-[#05a1ff] ${
              reversed ? " text-white" : ""
            } font-semibold mb-1`}
          >
            {service.heading}
          </h3>
          <h2 className="text-3xl font-bold mb-4">{service.title}</h2>

          <div
            className={`prose prose-blue max-w-none overflow-hidden transition-all duration-300 ${
              isExpanded ? "max-h-full" : "max-h-[120px] lg:max-h-[160px]"
            }`}
            dangerouslySetInnerHTML={{ __html: service.description }}
          />

          {!isExpanded && (
            <div className="absolute bottom-0 left-0 right-0 h-16  pointer-events-none" />
          )}

          <button
            onClick={onToggle}
            className={`mt-4 text-[#05a1ff] font-medium underline hover:text-[#006bff] ${
              reversed
                ? "lg:flex-row-reverse hover:text-gray-200  text-white"
                : ""
            } `}
          >
            {isExpanded ? "Show Less" : "Show More"}
          </button>
        </div>
      </div>

      {/* FULL-WIDTH DETAILS SECTION */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "linear" }}
            className="  max-w-none  0  "
          >
            <div dangerouslySetInnerHTML={{ __html: service.details }} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
