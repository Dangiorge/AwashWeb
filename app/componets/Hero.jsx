"use client"; // 👈 this line tells Next.js to render on the client

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Missions from "./Missions";

export default function Hero() {
  return (
    <div className="">
    <section className="relative h-[70vh] w-full flex items-center justify-center text-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Hospital Background"
          fill
          className="object-cover"
          priority
        />
        {/* Backdrop overlay */}
        <div className="absolute inset-0 bg-blue-900/20 backdrop-blur-xs"></div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 px-4 max-w-3xl text-white"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Image
            src="/logo.png"
            alt="Awash General Hospital Logo"
            width={150}
            height={150}
            className=""
          />
        </div>

        {/* Text */}
        {/* <h1 className="text-4xl text-[#006bff] md:text-6xl font-bold mb-4">
          Welcome to Awash General Hospital
        </h1> */}
        <h1 className="text-2xl mb-10 text-[#006bff] md:text-3xl font-bold">
          Providing compassionate care with modern facilities and dedicated
          professionals.
        </h1>
        {/* <p className="text-lg md:text-xl mb-8">
          Providing compassionate care with modern facilities and dedicated
          professionals.
        </p> */}

        {/* Button */}
        <Link
          href="/services"
          className="px-6 py-3 bg-white text-[#05a1ff] font-semibold rounded-full shadow-lg hover:bg-blue-100 transition"
        >
          See Our Services
        </Link>
      </motion.div>
    </section>
    </div>
  );
}
