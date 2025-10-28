import React from "react";
import bannerImg from "../assets/more/6.jpeg";

const Banner = () => {
  return (
    <div className="w-full bg-[#1B1A17] flex flex-col md:flex-row items-center justify-between overflow-hidden">
      {/* Left Side Image */}
      <div className="w-full md:w-1/2">
        <img
          src={bannerImg}
          alt="Coffee Banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Side Content */}
      <div className="w-full md:w-1/2 text-white px-6 sm:px-10 md:px-16 py-10 md:py-0 space-y-4 text-center md:text-left">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-snug">
          Would you like a{" "}
          <span className="text-[#EAB676]">Cup of Delicious Coffee?</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          It’s coffee time – Sip & Savor – Relaxation in every sip! Get the
          nostalgia back!! Your companion of every moment!! Enjoy the beautiful
          moments and make them memorable.
        </p>
        <button className="bg-[#EAB676] text-[#3E2723] px-5 py-2 rounded-md font-medium hover:bg-[#d89b54] transition duration-300">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default Banner;
