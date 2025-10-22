import Image from "next/image";
import React from "react";
import Lab from "@/public/Lab.jpg";
import Card from "./Card";

const Services = () => {
  return (
    <div className=" bg-blue-50  py-20 px-8 flex justify-center items-center flex-col space-y-10">
      <div id="title-area text-center w-full">
        <h1 className="text-4xl  text-center font-bold mb-2">Services</h1>
        <div className="h-[1px] w-15 animate-ping m-auto mb-6 bg-gray-900"></div>
        <div className="text-center text-gray-800 tracking-wide max-w-[900px]">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste quisquam
          maiores nostrum esse suscipit. Perferendis fuga ducimus fugit
          laboriosam cum, facere repellendus tempora corporis doloremque. Unde
          libero consectetur esse recusandae.
        </div>
      </div>
      <div
        id="cards"
        className=" grid sm:grid-cols-2 gap-y-8 gap-x-8 lg:grid-cols-3"
      >
        <Card img={Lab} />
        <Card img={Lab} />
        <Card img={Lab} />
        <Card img={Lab} />
        <Card img={Lab} />
        <Card img={Lab} />
      </div>
      <div className="flex justify-center pt-10 items-center w-full max-w-[900px]">
        <div className=" h-[2px] w-[70%] bg-gray-300 "></div>
        <div className=" border-1 w-[100%] text-center font-bold text-lg text-gray-800 tracking-wide text-nowrap hover:bg-[#006bff] hover:text-white rounded-4xl py-3 px-10 bg-white border-gray-300 ">
          More Services
        </div>
        <div className=" h-[2px] w-[70%] bg-gray-300 "></div>
      </div>
    </div>
  );
};

export default Services;
