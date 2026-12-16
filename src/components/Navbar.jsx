import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#0A1A2F] py-3 px-4 sm:py-4 sm:px-8 flex flex-col sm:flex-row gap-2 justify-between items-center text-white fixed top-0 left-0 z-50 shadow-lg">
      <h1 className="text-xl sm:text-2xl font-bold">GM Pro Solution</h1>

      <div className="flex gap-6 text-base sm:gap-10 sm:text-lg font-semibold">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}
