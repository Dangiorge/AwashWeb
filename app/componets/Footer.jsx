import React from "react";
import Logo from "@/public/logo-no.png";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="grid gap-4  md:grid-cols-3 sm:grid-cols-2   w-full flex-wrap bg-gradient-to-r from-[#006bff] to-[#05a1ff] text-white  py-10 px-5">
      <div className="flex-1 w-full px-4 flex flex-col justify-center items-center space-y-2">
        <Image src={Logo} width={70} alt="Logo" className="" />
        <div className="text-3xl text-nowrap">Awash General Hospital</div>
        <div className=" flex flex-col justify-start items-start w-full px-11 sm:px-1 ">
          <h1>Location : </h1>
          <p>Adama, Ethiopia</p>
          <p>Behind Dada Mole</p>
        </div>
      </div>
      <div className="flex-1 w-full sm:px-5 px-15 flex flex-col  justify-center pt-10 items-start  space-y-3">
        <div className="text-2xl font-bold ">Contact Us</div>
        <div className=" uppercase font-semibold">Call us: </div>
        <div className=" flex flex-col space-y-1 pl-5">
          <div className=" flex justify-between items-center space-x-2">
            <span className="font-bold">Reception:</span>{" "}
            <p className="underline">+251 911 123 456</p>
          </div>

          <div className=" flex justify-between items-center space-x-2">
            <span className="font-bold">Pharmacy:</span>{" "}
            <p className="underline">+251 911 123 456</p>
          </div>
          <div className=" flex justify-between items-center space-x-2">
            <span className="font-bold">Labratory:</span>{" "}
            <p className="underline">+251 911 123 456</p>
          </div>
        </div>
        <div className="">
          <div className="uppercase font-semibold">Email Us:</div>
          <div className=" pl-5 flex flex-col justify-between items-center space-x-2">
            <p className="underline">awashgeneralhospial@gmail.com</p>
          </div>
        </div>
      </div>
      <div className="pt-10 px-15 w-full flex justify-center flex-col items-center sm:px-5">
        <div className="text-2xl font-bold">Usefull Links</div>
        <div className="w-full">
          <ul className="flexflex-col space-y-2">
            <li className=" hover:text-blue-500">
              <a href="#">Home</a>
            </li>
            <li className=" hover:text-blue-500">
              <a href="#">Service</a>
            </li>
            <li className="text-nowrap  hover:text-blue-500">
              <a href="#">Our Doctors</a>
            </li>
            <li className=" hover:text-blue-500">
              <a href="#">News</a>
            </li>
            <li className="hover:text-blue-500">
              <a href="#">About</a>
            </li>
            <li className=" hover:text-blue-500">
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Footer;
