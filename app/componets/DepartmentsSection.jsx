"use client";

import { useState } from "react";

const departments = [
  {
    id: "cardiology",
    name: "Cardiology",
    icon: "/image/heart.png",
    banner: "/image/orthopedic.jpg",
    description:
      "Our Cardiology department offers advanced heart care using cutting-edge technology and expert doctors.Our Cardiology lorem department offers advanced heart care using cutting-edge technology and expert doctors.Our Cardiology lorem department offers advanced heart care using cutting-edge technology and expert doctors.",
    doctors: [
      { name: "Dr. Demu", title: "Cardiologist", photo: "/image/doctors/demu.jpg" },
      { name: "Dr. Tolosa", title: "Pediateric Cardiologist", photo: "/image/doctors/tolosa.jpg" },
    ],
  },{
    id: "Emergency",
    name: "Emergency and CCS",
    icon: "/image/services/car.png",
    banner: "/image/orthopedic.jpg",
    description:
      "Our Emergency and Critical Care Department is responsible for providing immediate medical attention to patients with acute illnesses or injuries. This department typically plays a vital role in the general healthcare system, addressing emergencies that require prompt intervention to prevent serious health consequences or even death. ",
    doctors: [
      { name: "Dr. Dawi ", title: "Anestesiologist and CCS", photo: "/image/doctors/dawi.jpg" },
      { name: "Dr. Dejene", title: "Anestesiologist and CCS", photo: "/image/doctors/deju.jpg" },
      { name: "Dr. Shemeles", title: "Anestesiologist and CCS", photo: "/image/doctors/ShemelesK.jpg" },
    ],
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    icon: "/image/services/child.png",
    banner: "/image/dep.jpg",
    description:
      "Our Cardiology lorem department offers advanced heart care using cutting-edge technology and expert doctors.Our Cardiology lorem department offers advanced heart care using cutting-edge technology and expert doctors.Our Cardiology lorem department offers advanced heart care using cutting-edge technology and expert doctors.",
    doctors: [
      { name: "Dr. Sisay", title: "Pediatrician", photo: "/image/doctors/sisay.jpg" },
      { name: "Dr. Tolosa", title: "Pediateric Cardiologist", photo: "/image/doctors/tolosa.jpg" },
    ],
  },
  {
    id: "internist",
    name: "Internal Medicine",
    icon: "/image/services/human.png",
    banner: "/image/dep.jpg",
    description:
      "The Internal Medicine Department at Awash General Hospital is dedicated to providing comprehensive healthcare services focused on the diagnosis, treatment, and prevention of adult diseases. With a team of highly skilled and experienced medical professionals, including internists, the department offers a wide range of specialized care to address various medical conditions. ",
    doctors: [
      { name: "Dr. Mesegana", title: "Interinst", photo: "/image/doctors/misgana.jpg" },
      { name: "Dr. Sisay", title: "Internist", photo: "/image/doctors/sisaya.jpg" },
      { name: "Dr. Demu", title: "Internist and Cardiologist", photo: "/image/doctors/demu.jpg" },
      { name: "Dr. Meakel", title: "Internist and Nephrologist", photo: "/image/doctors/meakel.jpg" },
    ],
  },
  {
    id: "OBG",
    name: "Obstetrics and Gynecology",
    icon: "/image/services/gyn.png",
    banner: "/image/dep.jpg",
    description:
      "The Obstetrics and Gynecology Department at Awash General Hospital is dedicated to providing exceptional care for women at every stage of their lives. With a team of highly skilled and compassionate healthcare professionals, the department offers a wide range of services including prenatal care, labor and delivery, gynecological exams, and family planning.  ",
    doctors: [
      // { name: "Dr. Hirqo", title: "Gynecologist", photo: "/image/doctors/hirqo.jpg" },
      { name: "Dr. Maseresha", title: "Obstetrics and Gynecologist", photo: "/image/doctors/masresha.jpg" },
      // { name: "Dr. Muleta", title: "Gynecologist", photo: "/image/doctors/muleta.jpg" },
    ],
  },
  {
    id: "gyn",
    name: "Gynecologic Oncology",
    icon: "/image/services/gyn.png",
    banner: "/image/dep.jpg",
    description:
      "The Gynecologic Oncology Department at Awash General Hospital prides itself on delivering exceptional care to women facing gynecologic cancer. Our team of skilled and compassionate professionals is dedicated to providing comprehensive and advanced treatment options tailored to each patient’s unique needs. With cutting-edge technology and a multidisciplinary approach, we ensure that our patients receive the highest standard of care throughout their journey. ",
    doctors: [
      { name: "Dr. Hirqo", title: "Gynecologist", photo: "/image/doctors/hirqo.jpg" },
      { name: "Dr. Maseresha", title: "Obstetrics and Gynecologist", photo: "/image/doctors/masresha.jpg" },
      { name: "Dr. Muleta", title: "Gynecologist", photo: "/image/doctors/muleta.jpg" },
    ],
  },
  {
    id: "surgical",
    name: "Surgical",
    icon: "/image/services/surgical.png",
    banner: "/image/dep.jpg",
    description:
      "At Awash General Hospital, the General Surgical Department stands as a beacon of excellence and dedication to providing top-notch surgical care. With a team of skilled and experienced surgeons, nurses, and staff members, this department upholds the highest standards of professionalism and expertise in delivering a wide range of surgical services.",
    doctors: [
      { name: "Dr. Shemeles", title: "Gynecologist", photo: "/image/doctors/ShemelesZ.jpg" },
      { name: "Dr. Zerihun", title: "Obstetrics and Gynecologist", photo: "/image/doctors/masresha.jpg" },
      { name: "Dr. Mekonen", title: "Gynecologist", photo: "/image/doctors/muleta.jpg" },
      { name: "Dr. Bekana", title: "Gynecologist", photo: "/image/doctors/muleta.jpg" },
    ],
  },
  // Add more departments...
];

export default function DepartmentsSection() {
  const [selectedId, setSelectedId] = useState(departments[0].id);
  const selectedDept = departments.find((d) => d.id === selectedId);

  return (
    <section className="py-16 lg:px-30 px-5">
      <h2 className="lg:text-6xl text-4xl font-bold text-left mb-10">Our Departments</h2>

      {/* Department Cards */}
      <div className="flex overflow-x-auto gap-4  pb-4 flex-wrap">
        {departments.map((dept) => (
          <button
            key={dept.id}
            onClick={() => setSelectedId(dept.id)}
            className={`flex-shrink-0 w-40 h-40 p-4 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all duration-300 ${
              dept.id === selectedId
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200 hover:border-blue-400"
            }`}
          >
            <img src={dept.icon} alt={dept.name} className="w-12 h-12 mb-3 object-contain" />
            <p className="font-medium">{dept.name}</p>
          </button>
        ))}
      </div>

      {/* Selected Department Detail */}
      {selectedDept && (
        <div className="mt-10 flex flex-col lg:flex-row justify-center items-center space-x-4 space-y-6  mx-auto">
            
            <div className="w-full">  
                <img
                src={selectedDept.banner}
                alt={selectedDept.name}
                className="w-full lg:h-[520px] h-[520px] object-cover rounded-sm shadow"
            />
            </div>
            <div className="felx-1 lg:h-[520px]  flex flex-col w-full justify-start items-start">
                <h3 className="text-3xl mb-3 font-bold">{selectedDept.name}</h3>
                <p className="text-gray-700 text-lg">{selectedDept.description}</p>

                {/* Doctors List */}
                <div className="flex lg:min-w-[540px] lg:max-w-[540px] w-full my-8 overflow-auto gap-4 scrollbar-hide mt-6">
                    {selectedDept.doctors.map((doc, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col min-w-[150px] my-2 px-3  items-center text-center bg-white rounded-xl shadow pb-5"
                    >
                        <img
                        src={doc.photo}
                        alt={doc.name}
                        className="w-20 h-20 object-cover rounded-full mb-2"
                        />
                        <p className="font-semibold">{doc.name}</p>
                        <p className="text-sm text-gray-500  ">{doc.title}</p>
                    </div>
                    ))}
                </div>

                {/* Click for More */}
                <div className="text-center">
                    <a
                    href={`/departments/${selectedDept.id}`}
                    className="inline-block mt-6 px-6 py-2 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition"
                    >
                    Click for More
                    </a>
                </div>
            </div>
          
        </div>
      )}
    </section>
  );
}
