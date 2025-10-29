import React from "react";
import { FaCoffee } from "react-icons/fa";
import { Link } from "react-router";
import CoffeesCard from "./CoffeesCard";

const PopularProductsHeader = ({ coffeeData }) => {
  // console.log(coffeeData);
  return (
    <div className="max-w-11/12 mx-auto">
      <div className="text-center my-10 space-y-3">
        <p className="text-gray-500 text-sm">--- Sip & Savor ---</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#3E2723] font-serif">
          Our Popular Products
        </h2>
        <Link
          to="/addCoffee"
          className="mt-3 inline-flex items-center gap-2 bg-[#C89F6C] text-[#3E2723] px-4 py-2 rounded-md font-medium hover:bg-[#b5864e] transition duration-300"
        >
          Add Coffee
          <FaCoffee className="text-lg" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {coffeeData.map((coffee) => (
          <CoffeesCard coffee={coffee}></CoffeesCard>
        ))}
      </div>
    </div>
  );
};

export default PopularProductsHeader;
