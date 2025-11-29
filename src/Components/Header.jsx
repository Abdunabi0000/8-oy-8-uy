import React from "react";
import logo from "../assets/Logo.png";
import burger from "../assets/Icon (5).png"

function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="bg-orange-500 text-white flex items-center justify-center py-2 text-sm font-medium">
        Free Courses ✦ Sale Ends Soon. Get It Now →
      </div>

      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={logo} alt="logo" className="w-10 h-10 rounded-md" />
        </div>

        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#" className="text-gray-700 hover:text-orange-500">Home</a>
          <a href="#" className="text-gray-700 hover:text-orange-500">Courses</a>
          <a href="#" className="text-gray-700 hover:text-orange-500">About Us</a>
          <a href="#" className="text-gray-700 hover:text-orange-500">Pricing</a>
          <a href="#" className="text-gray-700 hover:text-orange-500">Contact</a>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden md:inline-block px-4 py-2 rounded hover:bg-gray-100 text-sm">Sign Up</button>
          <button className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600">Login</button>
          <button className="md:hidden ml-2">
            <img src={burger} alt="menu" className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header