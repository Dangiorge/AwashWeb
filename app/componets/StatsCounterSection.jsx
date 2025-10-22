"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Departments", value: 36 },
  { label: "Patients", value: 5000 },
  { label: "Operations", value: 2000 },
  { label: "Doctors", value: 56 },
  { label: "Deliveries", value: 120 },
];

function useCounter(target, startWhenVisible) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startWhenVisible) return;

    let current = 0;
    const duration = 2000; // total duration
    const steps = 60;
    const increment = target / steps;
    const delay = duration / steps;

    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      setCount(Math.floor(current));
    }, delay);

    return () => clearInterval(interval);
  }, [startWhenVisible, target]);

  return count;
}

export default function StatsCounterSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#006bff] py-16 px-5 lg:px-30 flex flex-col items-center justify-center"
    >
      <h2 className="text-4xl lg:text-6xl text-left text-white  font-bold  mb-10">Our Achievements</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl w-full text-center">
        {stats.map((stat, idx) => {
          const count = useCounter(stat.value, visible);
          return (
            <div key={idx} className="bg-white p-6 rounded-xl shadow text-[#006bff]">
              <p className="text-4xl font-bold">{count.toLocaleString()}</p>
              <p className="mt-2 text-lg text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
