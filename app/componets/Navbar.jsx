// "use client";
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Doctors", href: "/doctors" },
    { name: "News", href: "/news" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-6">
        {/* Logo (hidden until scroll) */}
        <div className="flex items-center space-x-3">
          {scrolled && (
            <Image
              src="/logo-no.png" // hospital logo
              alt="Logo"
              width={60}
              height={60}
              className="rounded-full transition-opacity duration-500"
            />
          )}
          <span
            className={`font-bold md:text-3xl text-2xl transition-colors duration-500 ${
              scrolled ? "text-[#05a1ff]" : "text-white"
            }`}
          >
            Awash General Hospital
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`relative text-xl font-medium transition-colors ${
                pathname === link.href
                  ? "text-[#05a1ff]"
                  : scrolled
                  ? "text-gray-800"
                  : "text-white"
              }`}
            >
              {link.name}
              {/* Animated underline */}
              <motion.span
                className="absolute left-0 -bottom-1 h-0.5 bg-[#05a1ff]"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          ))}
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden text-2xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 bg-white py-6 shadow-lg">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`font-medium text-lg ${
                pathname === link.href ? "text-[#05a1ff]" : "text-gray-800"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}













// import React, { useState } from "react";
// import Image from "next/image";
// import Logo from "@/public/logo-no.png";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const navOpen = () => {
//     setIsOpen(!isOpen);
//   };
//   return (
//     <div className="flex ustify-between items-center px-3 py-2 border-b-[1px] z-20 border-blue-300 shadow-lg fixed w-full bg-white top-0 left-0">
//       <div className="flex justify-start  w-full items-center lg:px-25">
//         <Image src={Logo} width={70} alt="Logo" className="" />
//         <h1
//           id="Logo"
//           className="pl-2 sm:text-3xl md:text-4xl pt-2 text-2xl text-[#006bff] tracking-widest ml-1 flex justify-center w-fullS items-left leading-5 md:leading-7 flex-col text-nowrap uppercase"
//         >
//           <div className="font-semibold">Awash</div>{" "}
//           <div className="text-lg tracking-normal text-slate-400 ">
//             General Hospital
//           </div>{" "}
//         </h1>
//       </div>
//       <div className="hidden md:block mx-1 lg:pr-30">
//         <ul className=" flex w-full md:text-lg md:font-bold space-x-5 uppercase text-sm  text-[#05a1ff]  justify-center items-center">
//           <li className=" hover:text-blue-500">
//             <a href="/">Home</a>
//           </li>
//           <li className=" hover:text-blue-500">
//             <a href="/services">Service</a>
//           </li>
//           <li className="text-nowrap  hover:text-blue-500">
//             <a href="/doctors">Our Doctors</a>
//           </li>
//           <li className=" hover:text-blue-500">
//             <a href="/news">News</a>
//           </li>
//           <li className="hover:text-blue-500">
//             <a href="/about">About</a>
//           </li>
//           <li className=" hover:text-blue-500">
//             <a href="/contact">Contact</a>
//           </li>
//         </ul>
//       </div>

//       <div id="mobile md:hidden">
//         <div
//           id="menu"
//           className="mr-6 z-20 md:hidden  cursor-pointer"
//           onClick={navOpen}
//         >
//           <div
//             className={`w-[40px] h-[4px] duration-300 ${
//               !isOpen ? "block" : "rotate-45 translate-y-[6px]"
//             } rounded-4xl bg-blue-500 mb-2`}
//           ></div>
//           <div
//             className={`w-[40px] h-[4px]  rounded-4xl ${
//               !isOpen ? "block" : "translate-x-10 hidden"
//             } bg-green-500 duration-150 mb-2`}
//           ></div>
//           <div
//             className={`"w-[40px] duration-300 ${
//               !isOpen ? "block" : "rotate-[-45deg] translate-y-[-6px]"
//             }  h-[4px] rounded-4xl bg-blue-500 mb-2"`}
//           ></div>
//         </div>
//         <div
//           className={`${
//             isOpen ? " translate-x-0 " : "translate-x-[-100vw]"
//           }  duration-300  md:hidden absolute top-21 py-10 left-0 flex justify-cente w-full shadow-2xl  bg-blue-500 text-white items-center  `}
//         >
//           <ul
//             id="dropdown"
//             className="flex w-full flex-col justify-center items-start text-lg uppercase space-y-2 px-10"
//           >
//             <li
//               className={`w-full cursor-pointer  flex flex-col justify-center items-start tracking-wide space-y-1 ${
//                 !isOpen
//                   ? "translate-x-[-100vw]"
//                   : " translate-0 delay-50 duration-400 hover:border-b-[1px] border-blue-300  py-3 "
//               }  `}
//             >
//               <a href="/">Home</a>
//             </li>
//             <li
//               className={`w-full cursor-pointer  flex flex-col justify-center items-start tracking-wide space-y-1 ${
//                 !isOpen
//                   ? "translate-x-[-100vw]"
//                   : " translate-0 delay-50 duration-400 hover:border-b-[1px] border-blue-300  py-3 "
//               }  `}
//             >
//               <a href="/services">Service</a>
//             </li>
//             <li
//               className={`w-full cursor-pointer  flex flex-col justify-center items-start tracking-wide space-y-1 ${
//                 !isOpen
//                   ? "translate-x-[-100vw]"
//                   : " translate-0 delay-50 duration-400 hover:border-b-[1px] border-blue-300  py-3 "
//               }  `}
//             >
//               <a href="doctors">Our Doctors</a>
//             </li>
//             <li
//               className={`w-full cursor-pointer  flex flex-col justify-center items-start tracking-wide space-y-1 ${
//                 !isOpen
//                   ? "translate-x-[-100vw]"
//                   : " translate-0 delay-50 duration-400 hover:border-b-[1px] border-blue-300  py-3 "
//               }  `}
//             >
//               <a href="news">News</a>
//             </li>
//             <li
//               className={`w-full cursor-pointer  flex flex-col justify-center items-start tracking-wide space-y-1 ${
//                 !isOpen
//                   ? "translate-x-[-100vw]"
//                   : " translate-0 delay-50 duration-400 hover:border-b-[1px] border-blue-300  py-3 "
//               }  `}
//             >
//               <a href="about">About</a>
//             </li>
//             <li
//               className={`w-full cursor-pointer  flex flex-col justify-center items-start tracking-wide space-y-1 ${
//                 !isOpen
//                   ? "translate-x-[-100vw]"
//                   : " translate-0 delay-50 duration-400 hover:border-b-[1px] border-blue-300  py-3 "
//               }  `}
//             >
//               <a href="contact">Contact</a>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;
