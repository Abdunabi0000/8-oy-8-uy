import React from "react";
import logo from "../assets/Logo.png"
import icon from "../assets/Icon.png"
import iphone from "../assets/Icon (1).png"
import karta from "../assets/Icon (2).png"
import fecbook from "../assets/Icon (3).png"
import tw from "../assets/Icon (4).png"
import ni from "../assets/Icon (5).png"

function Footer() {
  return (
    <footer className="bg-white mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-4">
          <img src={logo} alt="logo" className="w-10 h-10 rounded-md" />
          <div className="flex items-center gap-3">
            <img src={icon} alt="email" className="w-5 h-5" />
            <span className="text-gray-800">hello@skillbridge.com</span>
          </div>
          <div className="flex items-center gap-3">
            <img src={iphone} alt="phone" className="w-5 h-5" />
            <span className="text-gray-800">+91 91813 23 2309</span>
          </div>
          <div className="flex items-center gap-3">
            <img src={karta} alt="location" className="w-5 h-5" />
            <span className="text-gray-800">Somewhere in the World</span>
          </div>
        </div>

        <div className="flex justify-between md:col-span-2">
          <div>
            <h4 className="font-semibold mb-2">Home</h4>
            <ul className="text-gray-700 space-y-1">
              <li>Benefits</li>
              <li>Our Courses</li>
              <li>Our Testimonials</li>
              <li>Our FAQ</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">About Us</h4>
            <ul className="text-gray-700 space-y-1">
              <li>Company</li>
              <li>Achievements</li>
              <li>Our Goals</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Social Profiles</h4>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-100 p-2 rounded"><img src={fecbook} alt="fb" className="w-5 h-5" /></a>
              <a href="#" className="bg-gray-100 p-2 rounded"><img src={tw} alt="tw" className="w-5 h-5" /></a>
              <a href="#" className="bg-gray-100 p-2 rounded"><img src={ni} alt="li" className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-200" />
      <p className="text-center text-gray-500 text-sm py-6">© 2023 Skillbridge. All rights reserved.</p>
    </footer>
  );
}

export default Footer