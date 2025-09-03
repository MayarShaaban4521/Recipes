import React from "react";
import AllCategories from "./../../components/AllCategories";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link, useSearchParams } from "react-router";

export default function Home() {
  function AllMeals() {
    return axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
  }

  let [searchParams] = useSearchParams();

  let category = searchParams.get("c");

  category = category ? category : "Beef";

  let { data, isLoading } = useQuery({
    queryKey: ["allMeals", category],
    queryFn: AllMeals,
    select: (data) => data.data.meals,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="flex items-center text-6xl font-extralight text-amber-700 ">
          L<span className="loader"></span>ading ...
        </h1>
      </div>
    );
  }

  if (data) {
    return (
      <div>
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-amber-300">
          Learn, Cook, Eat Your Food
        </h1>
        <AllCategories />
        <div className="flex flex-wrap">
          {data.map((meal) => (
              <div key={meal.idMeal} className=" w-[25%]  p-2 px-4 ">
                <div className="flex flex-col justify-center items-center rounded-xl bg-white p-4">
                  <img
                    className="w-[130px] rounded-full"
                    alt=""
                    src={meal.strMealThumb}
                  ></img>
                  <h4 className="my-5">{meal.strMeal}</h4>
                  <Link
                    className="bg-green-500 text-white p-3 rounded-2xl"
                    to={`/meal/${meal.idMeal}`}
                  >
                    View Details
                  </Link>
                </div>
              </div>
          ))}
        </div>
      </div>
    );
  }
}
