import React, { useState } from "react";
import { FaPaw, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-yellow-200 to-yellow-500 p-3 shadow-md">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Left section - Logo */}
        <div className="flex items-center gap-2">
          <FaPaw size={28} color="black" />
          <h1 className="text-2xl md:text-3xl font-bold">
            Paw <span className="text-sky-600">Adoption</span>
          </h1>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="#" className="hover:text-white transition">Home</a>
          <a href="#" className="hover:text-white transition">Adopt</a>
          <a href="#" className="hover:text-white transition">Give Up a Pet</a>
          <button className="bg-black text-white px-4 py-2 rounded-2xl hover:bg-gray-800 transition">
            Login
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div className="md:hidden mt-2 bg-yellow-400 rounded-xl flex flex-col items-center space-y-3 py-4">
          <a href="#" className="hover:text-white transition">Home</a>
          <a href="#" className="hover:text-white transition">Adopt</a>
          <a href="#" className="hover:text-white transition">Give Up a Pet</a>
          <button className="bg-black text-white px-4 py-2 rounded-2xl hover:bg-gray-800 transition">
            Login
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
