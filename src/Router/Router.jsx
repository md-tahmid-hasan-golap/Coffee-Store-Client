import { createBrowserRouter } from "react-router";
import MainLayouts from "../Layouts/MainLayouts";
import Home from "../Components/Home";
import ErrorPage from "../Components/ErrorPage";
import AddCoffee from "../Components/AddCoffee";
import CoffeeDetails from "../Components/CoffeeDetails";
import UpdateCoffee from "../Components/UpdateCoffee";

const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage></ErrorPage>,
    Component: MainLayouts,
    children: [
      {
        index: true,
        loader: () => fetch("http://localhost:5000/coffees"),
        element: <Home></Home>,
      },
      {
        path: "/addCoffee",
        Component: AddCoffee,
      },
      {
        path: "/coffeeDetails/:id",
        Component: CoffeeDetails,
        loader: ({ params }) =>
          fetch(`http://localhost:5000/coffeeDetails/${params.id}`),
      },
      {
        path: "/updateCoffee/:id",
        Component: UpdateCoffee,
        loader: ({ params }) =>
          fetch(`http://localhost:5000/coffeeDetails/${params.id}`),
      },
    ],
  },
]);

export default router;
