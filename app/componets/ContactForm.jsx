'use client';

import { useState } from 'react';
import { FaPhone, FaAddressBook } from "react-icons/fa";
import { connectDB } from "@/lib/mongodb";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (data.success) {
        setStatus('Message sent k successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('Failed to send message.');
      }
    } catch (error) {
      console.error(error);
      setStatus('Something went wrong.');
    }
  };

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
                
                <form onSubmit={handleSubmit} className="w-full mx-auto space-y-4">
                    <h1 className='text-3xl text-white font-semibold mb-5'>Any Questions or Sujustions</h1>
                    <div className="inpurt w-full">
                        <input
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="bg-gray-50 focus:outline-none text-xl mb-6 border-[1px] placeholder-black border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                            required
                        />
                    </div>  
                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-gray-50 focus:outline-none text-xl mb-6 border-[1px] placeholder-black border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                    required
                />
                <input
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="bg-gray-50 focus:outline-none text-xl mb-6 border-[1px] placeholder-black border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                />
                <textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="bg-gray-50 focus:outline-none text-xl mb-15 border-[1px] placeholder-black border-blue-400 text-gray-900 rounded-md px-6 py-4 w-full block"
                    required
                />
                <button
                    type="submit"
                    className="bg-[#006bff] cursor-pointer  hover:bg-white hover:text-[#006bff]  ease-in-out text-xl mb-6 font-semibold tracking-wide border-[#6eaafd] border-2 text-center text-white rounded-md px-15 w-full py-4 block"
                >
                    Submit
                </button>
                {status && <p className="text-xl text-white mt-2">{status}</p>}
                </form>
            </div>
        </div>
    </div>
    
  );
}
