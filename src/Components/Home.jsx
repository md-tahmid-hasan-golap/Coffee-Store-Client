import React from "react";
import Banner from "./Banner";
import PopularProductsHeader from "./PopularProductsHeader ";
import { useLoaderData } from "react-router";

const Home = () => {
  const coffeeData = useLoaderData();
  //   console.log(coffeeData);
  return (
    <div>
      <Banner></Banner>
      <PopularProductsHeader coffeeData={coffeeData}></PopularProductsHeader>
    </div>
  );
};

export default Home;
