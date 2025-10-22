'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import AdminSidebar from './AdminSidebar';

export default function AdminShell({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className=" bg-gray-50">
      {/* HAMBURGER under your own Navbar */}
      <div className={`lg:hidden  sticky left-3 top-25 z-90 inline-block bg-white transition-transform duration-300  p-2 rounded-md  ${open ? " p-3 transform translate-x-40":""} `}>
          {/* <Menu /> */}
          <div
              id="menu"
              className=" z-95 md:hidden  cursor-pointer"
              onClick={() => setOpen(!open)}
            >
            <div
              className={`w-[40px] h-[4px] duration-300 ${
                !open ? "block" : "rotate-45 translate-y-[6px]"
              } rounded-4xl bg-blue-500 mb-2`}
            ></div>
            <div
              className={`w-[40px] h-[4px]  rounded-4xl ${
                !open ? "block" : "translate-x-10 hidden"
              } bg-green-500 duration-150 mb-2`}
            ></div>
            <div
              className={`"w-[40px] duration-300 ${
                !open ? "block" : "rotate-[-45deg] translate-y-[-6px]"
              }  h-[4px] rounded-4xl bg-blue-500 mb-2"`}
            ></div>
        </div>
      </div>

      {/* Sidebar */}
      <AdminSidebar isOpen={open} onClose={() => setOpen(false)} />

      {/* Main content with margin-left on large screens */}
      <main className="lg:ml-64 px-4 py-6">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
