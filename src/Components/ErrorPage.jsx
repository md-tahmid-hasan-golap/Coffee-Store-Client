import React from "react";
import errorImg from "../assets/404/404.gif";
import { Link } from "react-router";
import { FaArrowLeftLong } from "react-icons/fa6";

const ErrorPage = () => {
  return (
    <div className="flex items-center justify-center flex-col pt-10">
      <Link to="/" className="text-2xl font-bold flex items-center gap-3">
        <FaArrowLeftLong /> Back To Home
      </Link>
      <img src={errorImg} alt="" />
    </div>
  );
};

export default ErrorPage;
