"use client";

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const stats = [
  { label: "Departments", value: 14 },
  { label: "Doctors", value: 68 },
  { label: "Patients Treated", value: 12450 },
  { label: "Surgeries", value: 780 },
];

export default function IntroSection() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  const [counts, setCounts] = useState(
    stats.map(() => 0)
  );

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setCounts((prevCounts) =>
          prevCounts.map((count, i) =>
            count < stats[i].value
              ? Math.min(count + Math.ceil(stats[i].value / 50), stats[i].value)
              : count
          )
        );
      }, 40);

      return () => clearInterval(interval);
    }
  }, [inView]);

  return (
    <section className=" mt-30 max-w-7xl mx-auto px-4 py-16 flex flex-col lg:flex-row items-center gap-12">
      {/* Left Text Section */}
      <div className="flex-1 space-y-6" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-800"
        >
          About Our Hospital
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-lg text-gray-600 max-w-xl"
        >
          We are a modern healthcare facility dedicated to patient-centered care,
          offering a wide range of services with experienced medical professionals.
        </motion.p>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              className="bg-blue-100 rounded-lg p-4 text-center shadow-sm"
            >
              <p className="text-2xl font-bold text-blue-700">
                {counts[index].toLocaleString()}
              </p>
              <p className="text-sm text-blue-900">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Image Section */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex-1"
      >
        <img
          src="/image/dep.jpg"
          alt="Hospital"
          className="rounded-2xl shadow-lg w-full h-auto max-h-[500px] object-cover"
        />
      </motion.div>
    </section>
  );
}
