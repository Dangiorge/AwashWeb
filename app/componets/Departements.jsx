"use client";
import Image from "next/image";
import React, { useState } from "react";
//Image Imports
import Lab from "@/public/Lab.jpg";
import Sergical from "@/public/Image/stethoscope.png";
import Orthopedic from "@/public/Image/orthopedic.jpg";
import Sergery from "@/public/Image/sergery.jpg";
import Brain from "@/public/Image/Brain.png";
// local Imports
import Card from "./Card";

// Swiper Imports
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";

const Departements = () => {
  const departements = [
    {
      id: 1,
      title: "Labratory",
      image: Lab,
      discription: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
      text: "This is a rondome text about sergical department ",
      doctors: "Dr Shemeles Zewday # Dr. Zerihun # Dr . Alemayehu ",
    },
    {
      id: 2,
      title: "Surgical",
      text: "This is a rondome text about sergical department ",
      image: Sergical,
      discription: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
      text: "This is a rondome text about sergical department ",
      doctors: "Dr Shemeles Zewday # Dr. Zerihun # Dr . Alemayehu ",
    },
    {
      id: 3,
      title: "Orthopedic",
      image: Orthopedic,
      discription: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
      text: "This is a rondome text about sergical department ",
      doctors: "Dr Shemeles Zewday # Dr. Zerihun # Dr . Alemayehu ",
    },
    {
      id: 4,
      title: "Urology",
      image: Sergery,
      discription: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
      text: "This is a rondome text about sergical department ",
      doctors: "Dr Shemeles Zewday # Dr. Zerihun # Dr . Alemayehu ",
    },
    {
      id: 5,
      title: "Nurology",
      image: Brain,
      discription: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
      text: "This is a rondome text about sergical department ",
      doctors: "Dr Abu  # Dr. Zerihun # Dr . Alemayehu ",
    },
  ];
  const [output, setOutput] = useState(departements[0]);
  // const [outputIndex, setOutputIndex] = useState(0);
  const data = output.doctors;
  const doctors = data.split("#");

  const funOutput = (dep) => {
    setOutput(dep);
  };

  return (
    <div className=" bg-gradient-to-r text-white from-[#006bff] to-[#05a1ff] py-15 px-8 flex justify-center items-center flex-col space-y-10">
      <div id="title-area text-center w-full">
        <h1 className="text-4xl  text-center font-bold mb-2">Departments</h1>
        <div
          className="h-[1px] w-30
         animate-ping m-auto mb-4 bg-white"
        ></div>
        <div className="text-center text-sm text-white tracking-wide max-w-[900px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste quisquam
          maiores nostrum esse suscipit. Perferendis fuga ducimus fugit
          laboriosam cum, facere repellendus tempora corporis doloremque. Unde
          libero consectetur esse recusandae.
        </div>
      </div>
      <div className="w-[90%] max-w-[980px] shadow-none flex justify-center items-center space-x-15">
        <Swiper
          breakpoints={{
            340: {
              slidesPerView: 1,
              spaceBetween: 20,
            },
            720: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          centeredSlides={true}
          freeMode={true}
          pagination={{
            clickable: true,
          }}
          modules={[FreeMode, Pagination]}
          className="w-full flex justify-center items-center "
        >
          {departements.map((department, index) => (
            <SwiperSlide
              key={index}
              onClick={() => funOutput(department)}
              href="#discription"
            >
              <Card
                id="card"
                img={department.image}
                title={department.title}
                discription={department.discription}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="flex justify-center flex-col bg-white text-gray-700 items-center w-full border-[1px] border-blue-400  m-3  max-w-[900px]">
        <div
          id="discription"
          className={`flex flex-col md:flex-row  w-full justify-center items-center `}
        >
          <div className="w-full flex bg-origin-border justify-center items-center">
            <Image
              alt="disciption"
              className="object-cover w-full max-h-[200px] hidden sm:block md:max-h-[350px]"
              src={output.image}
            />
          </div>
          <div className="md:px-8 py-8 px-3 backdrop-blur-md w-full">
            <div className="text-3xl text-gray-700  uppercase pb-2 font-semibold tracking-wide">
              {output.title}
            </div>
            <div className="text-sm tracking-wider font-bold text-gray-600">
              {output.text}
            </div>
            <ul>
              <div className="my-2 text-md text-gray-400 font-semibold tracking-wider">
                Our Specalistes
              </div>
              {doctors.map((doctor, index) => (
                <li
                  key={index}
                  className="border-[1px] text-sm text-gray-600 mb-1 rounded-sm border-blue-400 tracking-widest w-[70%] py-1 px-5"
                >
                  <a href="">{doctor}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="">
          <div className="md:pt-10 pb-10 px-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas atque
            molestias corrupti labore. Error illum nostrum doloremque cupiditate
            eum quisquam a placeat consectetur cumque nihil eveniet, nisi
            ducimus veritatis at cum hic unde? Eos est dolorum praesentium
            natus, nemo fugit quas porro dolore, similique numquam vitae
            suscipit officiis nulla aliquam?
          </div>
        </div>
      </div>
      <div className="flex justify-center pt-10 items-center w-full max-w-[900px]">
        <div className=" h-[2px] w-[70%] bg-[#05a1ff] "></div>
        <a
          href=""
          className=" border-1 w-[100%] cursor-pointer text-center font-bold text-lg tracking-wide text-nowrap hover:bg-[#05a1ff] text-white rounded-4xl py-3 px-10 bg -[#006bff] border-gray-300 "
        >
          More On Departments
        </a>
        <div className=" h-[2px] w-[70%] bg-[#05a1ff] "></div>
      </div>
    </div>
  );
};

export default Departements;
