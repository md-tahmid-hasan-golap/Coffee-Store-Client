import React from "react";
import { useLoaderData, Link } from "react-router";
import { FaArrowLeftLong } from "react-icons/fa6";

const CoffeeDetails = () => {
  const data = useLoaderData();
  const { _id, taste, supplier, price, photo, name, details, category } = data;

  return (
    <div className="max-w-4xl mx-auto my-10 p-6">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-brown-700 font-semibold mb-5 hover:text-brown-900 transition"
      >
        <FaArrowLeftLong /> Back to Home
      </Link>

      {/* Coffee Details Card */}
      <div className="bg-[#f9f6f0] rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row items-center md:items-start gap-6 p-6">
        {/* Image */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img
            src={photo}
            alt={name}
            className="w-56 h-56 object-cover rounded-lg shadow-md"
          />
        </div>

        {/* Details */}
        <div className="flex-1 space-y-3 text-center md:text-left">
          <h2 className="text-2xl font-bold text-[#5c3d2e]">{name}</h2>
          <p className="text-gray-700">
            <span className="font-semibold">Category:</span> {category}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Supplier:</span> {supplier}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Taste:</span> {taste}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Price:</span> ${price}
          </p>
          <p className="text-gray-600 leading-relaxed">
            <span className="font-semibold">Details:</span> {details}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoffeeDetails;
