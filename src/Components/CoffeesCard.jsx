import React from "react";
import { FaInfoCircle, FaEdit, FaTrash } from "react-icons/fa";
import { Link } from "react-router";
import Swal from "sweetalert2";

const CoffeesCard = ({ coffee }) => {
  const { _id, photo, price, supplier, name } = coffee;

  const handelDelete = (_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/deleteCoffee/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.isConfirmed) {
              // ✅ এখানে UI update হচ্ছে
              const remaining = coffees.filter((c) => c._id !== _id);
              setCoffees(remaining);

              Swal.fire({
                title: "Deleted!",
                text: "Your coffee has been deleted.",
                icon: "success",
              });
            }
          });
      }
    });
  };

  return (
    <div className="bg-[#f9f6f0] shadow-md rounded-xl overflow-hidden flex flex-col md:flex-row items-center justify-between p-4 md:p-5 gap-5 hover:shadow-lg transition-all duration-300">
      {/* Coffee Image */}
      <div className="w-full md:w-1/4 flex justify-center">
        <img
          src={photo}
          alt={name}
          className="w-32 h-32 object-cover rounded-lg"
        />
      </div>

      {/* Coffee Info */}
      <div className="flex-1 text-center md:text-left space-y-2">
        <h2 className="text-xl font-semibold text-[#5c3d2e]">{name}</h2>
        <p className="text-sm text-gray-600">Supplier: {supplier}</p>
        <p className="font-medium text-[#8b4513]">Price: ${price}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-3 md:mt-0">
        <Link
          to={`/coffeeDetails/${_id}`}
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-all"
        >
          <FaInfoCircle size={18} />
        </Link>
        <Link
          to={`/updateCoffee/${_id}`}
          className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg transition-all"
        >
          <FaEdit size={18} />
        </Link>
        <button
          onClick={() => handelDelete(_id)}
          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-all"
        >
          <FaTrash size={18} />
        </button>
      </div>
    </div>
  );
};

export default CoffeesCard;
