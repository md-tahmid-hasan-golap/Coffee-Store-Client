import React from "react";
import Logo from "../assets/more/logo1.png";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[url('/src/assets/more/footer-bg.png')] bg-cover bg-center py-10 px-5 md:px-16 lg:px-24 text-gray-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left Section */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img src={Logo} alt="Logo" className="w-10 h-10 object-contain" />
            <h2 className="text-2xl font-bold text-[#3E2723]">
              Espresso Emporium
            </h2>
          </div>
          <p className="text-sm text-gray-700 mb-4 leading-relaxed">
            Always ready to be your friend. Come & contact with us to share your
            memorable moments with your best companion.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 text-xl mb-6">
            <a href="#" className="hover:text-[#6F4E37]">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-[#6F4E37]">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-[#6F4E37]">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-[#6F4E37]">
              <FaLinkedinIn />
            </a>
          </div>

          {/* Contact Info */}
          <h3 className="text-lg font-semibold mb-2 text-[#3E2723]">
            Get In Touch
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-[#6F4E37]" /> +88 01533 333 333
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-[#6F4E37]" /> info@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#6F4E37]" /> 72, Wall Street,
              King Road, Dhaka
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#3E2723]">
            Connect with Us
          </h3>
          <form className="space-y-3">
            <input
              type="text"
              placeholder="Name"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-[#6F4E37]"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-[#6F4E37]"
            />
            <textarea
              placeholder="Message"
              rows="3"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-[#6F4E37]"
            ></textarea>
            <button
              type="submit"
              className="border border-[#6F4E37] text-[#3E2723] px-5 py-2 rounded-full hover:bg-[#6F4E37] hover:text-white transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <p className="text-center text-sm text-gray-600 mt-10">
        © 2025 Espresso Emporium. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
