"use client";

import { useState, useEffect } from "react";
import { DoctorsCard, DoctorsCardMobile } from "./DoctorsCard";


const ITEMS_PER_PAGE = 4;

export default function Doctors() {
  const [selectedDept, setSelectedDept] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [doctors, setDoctors] = useState([]);
  // const special = doctors.map(d => d.specialty).flat()
  const departments = [
    "All",
    // ...special
    ...Array.from(new Set(doctors.map((d) => d.specialty))),
  ];
  // console.log(departments)
  useEffect((async) => {
    fetchDoctors();
  }, []);

  async function fetchDoctors() {
    const res = await fetch("/api/doctors");
    const data = await res.json();
    setDoctors(data || []);
    // console.log(data);
  }

  const filteredDoctors =
    selectedDept === "All"
      ? doctors
      : doctors.filter((doc) => doc.specialty === selectedDept );

  const totalPages = Math.ceil(filteredDoctors.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedDoctors = filteredDoctors.slice(
    startIdx,
    startIdx + ITEMS_PER_PAGE,
  );
  

  const handleDeptChange = (dept) => {
    setSelectedDept(dept);
    setCurrentPage(1);
  };

  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold text-center mb-6">Our Doctors</h2>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-start md:px-30 px-5 md:gap-4 gap-2 mb-15">
        {departments.map((dept) => (
          <button
            key={dept}
            onClick={() => handleDeptChange(dept)}
            className={`px-4 py-2 rounded-full border transition ${
              selectedDept === dept
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 hover:bg-blue-50"
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="hidden lg:grid grid-cols-1 min-h-[725px] px-30 md:grid-cols-2 lg:grid-cols-3  gap-6 xl:grid-cols-2 ">
        {paginatedDoctors.map((doc, idx) => (
          <DoctorsCard session="" doc={doc} key={doc.id} />
        ))}
      </div>

      {/* Mobile scrollable cards */}
      <div className="lg:hidden w-full mb-10 min-h-[280px] overflow-x-auto scrollbar-hide px-4">
        <div className="flex  gap-4 w-max">
          {paginatedDoctors.map((doc, idx) => (
            <DoctorsCardMobile doc={doc} key={idx} />
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex justify-center space-x-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 rounded-full border text-sm ${
              currentPage === i + 1
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700"
            } hover:bg-blue-500 hover:text-white transition`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </section>
  );
}
