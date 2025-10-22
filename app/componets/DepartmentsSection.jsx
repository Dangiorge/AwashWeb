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
      {
        name: "Dr. Demu",
        title: "Cardiologist",
        photo: "/image/doctors/demu.jpg",
      },
      {
        name: "Dr. Tolosa",
        title: "Pediateric Cardiologist",
        photo: "/image/doctors/tolosa.jpg",
      },
    ],
  },
  {
    id: "Emergency",
    name: "Emergency and ICU",
    icon: "/image/services/car.png",
    banner: "/image/orthopedic.jpg",
    description:
      "Our Emergency and Critical Care Department is responsible for providing immediate medical attention to patients with acute illnesses or injuries. This department typically plays a vital role in the general healthcare system, addressing emergencies that require prompt intervention to prevent serious health consequences or even death. ",
    doctors: [
      {
        name: "Dr. Dawi ",
        title: "Anestesiologist and CCS",
        photo: "/image/doctors/dawi.jpg",
      },
      {
        name: "Dr. Dejene",
        title: "Anestesiologist and CCS",
        photo: "/image/doctors/deju.jpg",
      },
      {
        name: "Dr. Shemeles",
        title: "Anestesiologist and CCS",
        photo: "/image/doctors/ShemelesK.jpg",
      },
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
      {
        name: "Dr. Sisay",
        title: "Pediatrician",
        photo: "/image/doctors/sisay.jpg",
      },
      {
        name: "Dr. Tolosa",
        title: "Pediateric Cardiologist",
        photo: "/image/doctors/tolosa.jpg",
      },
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
      {
        name: "Dr. Mesegana",
        title: "Interinst",
        photo: "/image/doctors/misgana.jpg",
      },
      {
        name: "Dr. Sisay",
        title: "Internist",
        photo: "/image/doctors/sisaya.jpg",
      },
      {
        name: "Dr. Demu",
        title: "Internist and Cardiologist",
        photo: "/image/doctors/demu.jpg",
      },
      {
        name: "Dr. Meakel",
        title: "Internist and Nephrologist",
        photo: "/image/doctors/meakel.jpg",
      },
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
      {
        name: "Dr. Maseresha",
        title: "Obstetrics and Gynecologist",
        photo: "/image/doctors/masresha.jpg",
      },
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
      {
        name: "Dr. Hirqo",
        title: "Gynecologist",
        photo: "/image/doctors/hirqo.jpg",
      },
      {
        name: "Dr. Maseresha",
        title: "Obstetrics and Gynecologist",
        photo: "/image/doctors/masresha.jpg",
      },
      {
        name: "Dr. Muleta",
        title: "Gynecologist",
        photo: "/image/doctors/muleta.jpg",
      },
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
      {
        name: "Dr. Shemeles",
        title: "General Surgeon",
        photo: "/image/doctors/ShemelesZ.jpg",
      },
      {
        name: "Dr. Zerihun",
        title: "General Surgeon",
        photo: "/image/doctors/masresha.jpg",
      },
      {
        name: "Dr. Mekonen",
        title: "General Surgeon",
        photo: "/image/doctors/muleta.jpg",
      },
      {
        name: "Dr. Bekana",
        title: "General Surgeon",
        photo: "/image/doctors/muleta.jpg",
      },
    ],
  },
  {
    id: "neuro",
    name: "Neurosurgery",
    icon: "/image/services/nuro.png",
    banner: "/image/dep.jpg",
    description:
      "The Neurosurgery Department at Awash General Hospital is at the forefront of providing exceptional care to patients with intricate neurological conditions. With a team of highly skilled neurosurgeons and cutting-edge technology, the department specializes in diagnosing and treating disorders of the brain, spine, and nervous system with precision and expertise. ",
    doctors: [
      {
        name: "Dr. Abu",
        title: "Neuro Surgeon",
        photo: "/image/doctors/abu.jpg",
      },
    ],
  },
  {
    id: "Orho",
    name: "Orthopedics",
    icon: "/image/services/ortho.png",
    banner: "/image/dep.jpg",
    description:
      "The Orthopedics Department at Awash General Hospital is renowned for providing top-notch orthopedic care to patients in need. The department is staffed with highly skilled orthopedic specialists who are dedicated to delivering personalized and effective treatment options. From diagnosing complex bone and joint conditions to performing advanced surgical procedures, the team at Awash General Hospital’s Orthopedics Department is committed to ensuring the best possible outcomes for every patient.  ",
    doctors: [
      {
        name: "Dr. Fitsum Lakew",
        title: "Orthopedics Surgeon",
        photo: "/image/doctors/Fetsum.jpg",
      },
      {
        name: "Dr. Nagaasaa Habtamu",
        title: "Orthopedics Surgeon",
        photo: "/image/doctors/negasa.jpg",
      },
      {
        name: "Dr. Assefa Chukala",
        title: "Orthopedics Surgeon",
        photo: "/image/doctors/asefa.jpg",
      },
    ],
  },
  {
    id: "Plas",
    name: "Plastic Surgery",
    icon: "/image/services/plastic.png",
    banner: "/image/dep.jpg",
    description:
      "At Awash General Hospital, our Plastic Surgery Department is dedicated to providing top-notch care to help patients achieve their aesthetic goals and improve their quality of life. Led by a team of skilled and experienced surgeons, we offer a wide range of cosmetic and reconstructive procedures tailored to meet each individual’s unique needs.  ",
    doctors: [
      {
        name: "Dr. Amanuel Tebikew",
        title: "Plastic Surgeon",
        photo: "/image/doctors/amanu.jpg",
      },
    ],
  },
  {
    id: "cardio",
    name: "Cardiothoracic surgery",
    icon: "/image/services/cardio.png",
    banner: "/image/dep.jpg",
    description:
      "The Cardiothoracic Surgery Department at Awash General Hospital upholds a standard of excellence in providing specialized care for patients with heart and chest conditions. Our dedicated team of highly skilled surgeons and medical staff ensures the highest level of expertise and precision in diagnosing and treating complex cardiovascular and thoracic cases.   ",
    doctors: [
      {
        name: "Dr. Mekonnen Feyisa",
        title: "Cardiothoracic Surgeon",
        photo: "/image/doctors/mekonen.jpg",
      },
    ],
  },
  {
    id: "urologic",
    name: "Urologic Surgery",
    icon: "/image/services/urology.png",
    banner: "/image/dep.jpg",
    description:
      "The Urologic Surgery Department at Awash General Hospital stands as a beacon of excellence in delivering high-quality care for patients with urological conditions. Comprising a team of dedicated and skilled surgeons, nurses, and support staff, the department prides itself on its commitment to professionalism and patient-centered care. Awash General Hospital’s Urologic Surgery Department, excellence, compassion, and expertise converge to provide exceptional care for patients seeking treatment for urological issues.",
    doctors: [
      {
        name: "Dr. Fedhesa Temam",
        title: "Urologic surgeon",
        photo: "/image/doctors/fedhesa.jpg",
      },
    ],
  },
  {
    id: "pathology",
    name: "Pathology Surgery",
    icon: "/image/services/pathology.png",
    banner: "/image/dep.jpg",
    description:
      "The Pathology Department at Awash General Hospital is an essential pillar of the hospital’s healthcare services, dedicated to the precise diagnosis and monitoring of diseases for patients. The department comprises a team of highly skilled pathologists, laboratory technicians, and support staff who work diligently to analyze tissue samples, blood tests, and other specimens with exacting accuracy. At Awash General Hospital, the Pathology Department embodies professionalism, precision, and a commitment to excellence in the delivery of diagnostic services.",
    doctors: [
      {
        name: "Dr. Roba Elala",
        title: "Pathologist",
        photo: "/image/doctors/roba.jpg",
      },
      {
        name: "Dr. Akmel Umer",
        title: "Pathologist",
        photo: "/image/doctors/doctor.png",
      },
    ],
  },
  {
    id: "Anesthesiology",
    name: "Anesthesiology And CC",
    icon: "/image/services/icu.png",
    banner: "/image/dep.jpg",
    description:
      "The Anesthesiology, Critical Care, and Pain Medicine Department at Awash General Hospital is at the forefront of providing exceptional healthcare services to patients. This department plays a crucial role in ensuring the comfort and safety of patients undergoing various medical procedures by administering anesthesia and monitoring their vital signs throughout surgeries or treatments. The highly skilled and dedicated team of medical professionals at Awash General Hospital’s Anesthesiology, Critical Care, and Pain Medicine Department are trained to handle complex cases with precision and care, making them an integral part of the hospital’s healthcare system. ",
    doctors: [
      {
        name: "Dr. Dejene Dibaba ",
        title: "Anesthesiologist and CC. specialist",
        photo: "/image/doctors/deju.jpg",
      },
      {
        name: "Dr. Dawi Girma ",
        title: "Anesthesiologist and CC. specialist",
        photo: "/image/doctors/dawi.jpg",
      },
      {
        name: "Dr. Misgana",
        title: "Anesthesiologist and CC. specialist",
        photo: "/image/doctors/mesegana.jpg",
      },
    ],
  },
  {
    id: "Radio",
    name: "Radiology",
    icon: "/image/services/radio.png",
    banner: "/image/dep.jpg",
    description:
      "Situated within the walls of Awash General Hospital, the Radiology Department stands as a beacon of excellence and dedication in the realm of healthcare imaging. With a team of skilled radiologists and technicians at its helm, this department embodies professionalism through its unwavering commitment to precision and accuracy in diagnostic imaging. Equipped with state-of-the-art technology and cutting-edge equipment, including X-rays, MRIs, and CT scans, the Radiology Department at Awash General Hospital ensures that patients receive the highest standard of care and diagnostic imaging services.",
    doctors: [
      {
        name: "Dr. Gezahegn Ejere ",
        title: "Radiologist",
        photo: "/image/doctors/doctor.png",
      },
      {
        name: "Dr. Abebe Alemu",
        title: "Radiologist",
        photo: "/image/doctors/abebe.jpg",
      },
      {
        name: "Dr. Gulilat Sisay",
        title: "Radiologist",
        photo: "/image/doctors/gulilat.jpg",
      },
    ],
  },
  {
    id: "Psy",
    name: "Psychiatry ",
    icon: "/image/services/psy.png",
    banner: "/image/dep.jpg",
    description:
      "The Psychiatry Department at Awash General Hospital is dedicated to providing comprehensive mental health services with empathy and professionalism. Staffed with highly trained psychiatrists, psychologists, and mental health professionals, the department offers a wide range of treatment options tailored to meet the needs of each patient. From individual counseling sessions to group therapy programs, the focus is on promoting mental well-being and improving the quality of life for those seeking help. ",
    doctors: [
      {
        name: "Dr. Dawit Mulugeta",
        title: "Psychiatrist",
        photo: "/image/doctors/dawit.jpg",
      },
    ],
  },
  {
    id: "Pul",
    name: "Pulmonary and CC. Medicine",
    icon: "/image/services/lungs.png",
    banner: "/image/dep.jpg",
    description:
      "The Pulmonary and Critical Care Medicine Department at Awash General Hospital is dedicated to providing top-tier medical care for patients with respiratory and critical health conditions. As a vital component of the hospital’s healthcare services, the department is equipped with state-of-the-art technologies and staffed by a committed team of highly skilled pulmonologists and critical care specialists. Patients benefit from a comprehensive range of diagnostic and treatment options tailored to their individual needs, ensuring optimal care and outcomes.  ",
    doctors: [
      {
        name: "Dr. Bethelhem Bekele",
        title: "Pulmonary and CC and Internist",
        photo: "/image/doctors/doctor.png",
      },
    ],
  },
  // Add more departments...
];

export default function DepartmentsSection() {
  const [selectedId, setSelectedId] = useState(departments[0].id);
  const selectedDept = departments.find((d) => d.id === selectedId);

  return (
    <section className="py-16 lg:px-30 px-5">
      <h2 className="lg:text-6xl text-4xl font-bold text-left mb-10">
        Our Departments
      </h2>

      {/* Department Cards */}
      <div className="flex overflow-x-auto gap-4  pb-4 ">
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
            <img
              src={dept.icon}
              alt={dept.name}
              className="w-12 h-12 mb-3 object-contain"
            />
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
              className="w-full lg:h-[620px] h-[520px] object-cover rounded-sm shadow"
            />
          </div>
          <div className="felx-1 lg:h-[620px]  flex flex-col w-full justify-start items-start">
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
