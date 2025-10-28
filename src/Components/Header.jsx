import React from "react";
import baggroundImg from "../assets/more/15.jpg";
import Logo from "../assets/more/logo1.png";

const Header = () => {
  return (
    <div
      className="w-full bg-cover bg-center mb-5"
      style={{
        backgroundImage: `url(${baggroundImg})`,
      }}
    >
      {/* content অনুযায়ী height */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center sm:text-left px-4 py-10 bg-black/40">
        <img
          src={Logo}
          alt="Logo"
          className="w-14 h-14 sm:w-20 sm:h-20 object-contain"
        />
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white drop-shadow-lg">
          Espresso Emporium
        </h2>
      </div>
    </div>
  );
};

export default Header;
