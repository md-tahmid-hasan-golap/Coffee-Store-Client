import React from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link, useNavigate } from "react-router";
import Swal from "sweetalert2";

const AddCoffee = () => {
  const navigate = useNavigate();
  const handelAddCoffee = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    // console.log(data);

    fetch("http://localhost:5000/coffees", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Add Coffee SuccessFully!",
            icon: "success",
            draggable: true,
          });
          navigate("/");
        }
      });
  };

  return (
    <div className="max-w-11/12 mx-auto">
      <div className="text-center space-y-3">
        <Link
          to="/"
          className="text-2xl font-bold flex items-center gap-3 ml-10"
        >
          <FaArrowLeftLong /> Back To Home
        </Link>
        <h2 className="text-center text-4xl text-[#4B3621] font-bold">
          Add New Coffee
        </h2>
        <p>
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at <br /> its layout. The
          point of using Lorem Ipsum is that it has a more-or-less normal
          distribution of letters, as opposed <br /> to using Content here.
        </p>

        <form onSubmit={handelAddCoffee}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-5">
            {/* Name */}
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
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
                className="input w-full"
                placeholder="Enter coffee price"
                required
              />
            </fieldset>
          </div>

          {/* Photo */}
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4 mt-3">
            <label className="label">Photo</label>
            <input
              type="text"
              name="photo"
              className="input w-full"
              placeholder="Enter photo URL"
              required
            />
          </fieldset>

          {/* Button */}
          <button className="w-full btn mt-3" type="submit">
            Add Coffee
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCoffee;
