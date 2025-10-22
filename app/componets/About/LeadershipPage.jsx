"use client";

import Image from "next/image";

const staff = [
  {
    name: "Dr. Sara Lemma",
    position: "Chief Medical Officer",
    image: "/image/doctors/Demu.jpg",
  },
  {
    name: "Amanuel Getachew",
    position: "Finance Director",
    image: "/image/doctors/Gulilat.jpg",
  },
  {
    name: "Helen Tadesse",
    position: "Head Nurse",
    image: "/image/doctors/Meakel.jpg",
  },
  {
    name: "Bereket Abebe",
    position: "IT Systems Lead",
    image: "/image/doctors/Muleta.jpg",
  },
];

export default function LeadershipPage() {
  return (
    <main className="w-full   text-white py-20 space-y-15">
      {/* === CEO Section === */}
      <section className="flex flex-col lg:px-30 px-5 md:flex-row  items-center gap-">
        <div className=" flex-1 felx justify-center items-center">
          <img
            src="/image/doctors/Misgana.jpg"
            alt="CEO Photo"
            
            className="rounded-2xl shadow-xl object-cover  w-[500px] h-[580px]"
          />
        </div>

        <div className="w-full flex-1 space-y-4 px-15 py-20 rounded-md bg-[#006bff]  ">
          <h2 className="text-5xl font-bold text-white">Meet Our CEO</h2>
          <h4 className="text-2xl text-gray-300 font-semibold">Mr. Daniel Kassa</h4>
          <p className="text-white text-xl tracking-wide">
            Mr. Daniel brings over 20 years of leadership in the healthcare sector.
            Under his guidance, our hospital has grown to become a center of excellence
            for patient care, medical innovation, and community impact.
          </p>
        </div>
      </section>

      {/* === Staff Section === */}
      <section className="text-center bg-[#006bff]  lg:px-30 px-5 py-15 ">
        <h3 className="lg:text-6xl text-3xl font-bold text-white mb-12">
          Meet the Rest of Our Staff
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {staff.map((person, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <img
                src={person.image}
                alt={person.name}
                
                className="w-full h-[360px] object-cover rounded-t-xl"
              />
              <div className="p-4">
                <p className="text-2xl font-semibold text-gray-800">
                  {person.name}
                </p>
                <p className="text-xl text-blue-600">{person.position}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
