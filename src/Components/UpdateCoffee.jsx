import React from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link, useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const UpdateCoffee = () => {
  const coffee = useLoaderData();
  const { _id, name, supplier, taste, category, details, price, photo } =
    coffee;
  const navigate = useNavigate();

  const handleUpdateCoffee = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    fetch(`http://localhost:5000/updateCoffee/${_id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          Swal.fire({
            title: "Update Coffee SuccessFully!",
            icon: "success",
            draggable: true,
          });
          navigate("/");
        }
      });
  };
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-0">
      <div className="text-center space-y-3 mt-10">
        {/* Back Button */}
        <Link
          to="/"
          className="text-2xl font-bold flex items-center gap-3 ml-10 text-[#4B3621]"
        >
          <FaArrowLeftLong /> Back To Home
        </Link>

        {/* Title */}
        <h2 className="text-center text-4xl text-[#4B3621] font-bold">
          Update Existing Coffee
        </h2>

        {/* Description */}
        <p className="text-gray-600">
          Update the information for this coffee below. Make sure all fields are
          filled correctly so your coffee details stay accurate. <br /> Once
          updated, the new details will reflect immediately on your coffee list.
        </p>

        {/* Form */}
        <form onSubmit={handleUpdateCoffee}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5">
            {/* Name */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                defaultValue={name}
                className="input w-full"
                placeholder="Enter coffee name"
                required
              />
            </fieldset>

            {/* Supplier */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Supplier</label>
              <input
                type="text"
                name="supplier"
                defaultValue={supplier}
                className="input w-full"
                placeholder="Enter coffee supplier"
                required
              />
            </fieldset>

            {/* Taste */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Taste</label>
              <input
                type="text"
                name="taste"
                defaultValue={taste}
                className="input w-full"
                placeholder="Enter coffee taste"
                required
              />
            </fieldset>

            {/* Category */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Category</label>
              <input
                type="text"
                name="category"
                defaultValue={category}
                className="input w-full"
                placeholder="Enter coffee category"
                required
              />
            </fieldset>

            {/* Details */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Details</label>
              <input
                type="text"
                name="details"
                defaultValue={details}
                className="input w-full"
                placeholder="Enter coffee details"
                required
              />
            </fieldset>

            {/* Price */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Price</label>
              <input
                type="number"
                name="price"
                defaultValue={price}
                className="input w-full"
                placeholder="Enter coffee price"
                required
              />
            </fieldset>
          </div>

          {/* Photo */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 mt-3">
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photo"
              defaultValue={photo}
              className="input w-full"
              placeholder="Enter photo URL"
              required
            />
          </fieldset>

          {/* Button */}
          <button
            className="w-full btn mt-5 bg-[#4B3621] hover:bg-[#3b2c1b] text-white text-lg"
            type="submit"
          >
            Update Coffee
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateCoffee;
