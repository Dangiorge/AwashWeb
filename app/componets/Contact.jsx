import React from "react";

import { FaPhone, FaAddressBook } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="flex justify-center items-center flex-col lg:flex-row  my-16 space-x-16 w-full">
      <div className="contact-txt w-full flex flex-col justify-center md:pl-20 pl-15  mb-15">
        <div className="text-2xl uppercase text-[#05a1ff] font-bold md:pb-10 pb-5">
          Appointment
        </div>
        <div className="md:text-6xl text-4xl md:pb-8 pb-4 font-semibold ">
          Get in touch to book your first appointment
        </div>
        <div className="md:text-2xl text-xl text-gray-400 pb-5 ">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Non,
          ratione!
        </div>
        <div className="flex text-lg py-2 justify-start space-x-3 text-gray-700 items-center">
          <div className="rounded-4xl text-white p-2 bg-[#05a1ff]">
            <FaAddressBook />
          </div>
          <div className=" text-[#05a1ff]">+(251)910-853151</div>
        </div>
        <div className="flex text-lg py-2 justify-start space-x-3 text-gray-700 items-center">
          <div className=" rounded-4xl text-white p-2 bg-[#05a1ff]">
            <FaPhone />
          </div>
          <div className=" text-[#05a1ff] ">+(251)910-853151</div>
        </div>
      </div>
      <div className="contact-form w-full">
        <div className="bg-[#006bff] lg:rounded-4xl  lg:max-w-[680px] w-full md:px-15 px-5 py-20 flex justify-start items-center">
          <form action="" className="w-full">
            <div className="inpurt w-full">
              <input
                type="text"
                className="bg-gray-50 focus:outline-none text-xl mb-6 border-[1px] placeholder-black border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                name="name"
                id="name"
                placeholder="Name"
              />
            </div>
            <div className="inpurt w-full">
              <input
                type="text"
                className="bg-gray-50 focus:outline-none text-xl placeholder-black mb-6 border-[1px] border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                name="email"
                id="email"
                placeholder="Email"
              />
            </div>
            <div className="inpurt w-full">
              <input
                type="text"
                className="bg-gray-50 focus:outline-none text-xl placeholder-black mb-6 border-[1px] border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                name="phone"
                id="phone"
                placeholder="Phone"
              />
            </div>
            <div>
              <select
                id="typeSelect"
                // value={selectedOption}
                // onChange={(e) => setSelectedOption(e.target.value)}
                className="bg-gray-50 focus:outline-none text-xl mb-6 border-[1px] placeholder-black border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
              >
                <option value="">Select an option</option>
                <option value="type1">Type 1</option>
                <option value="type2">Type 2</option>
                <option value="type3">Type 3</option>
              </select>
            </div>
            <div className="">
              <textarea
                className="bg-gray-50 focus:outline-none text-xl mb-15 border-[1px] placeholder-black border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                name=""
                id=""
                placeholder="Massage"
              ></textarea>
            </div>
            <div className="bg-[#006bff] cursor-pointer  hover:bg-white hover:text-[#006bff]  ease-in-out text-xl mb-6 font-semibold tracking-wide border-[#6eaafd] border-2 text-center text-white rounded-md px-15 py-4 block ">
              <a href="">Submit Now </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
