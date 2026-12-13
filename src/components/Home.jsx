import React, { useContext } from "react";
import { Mystore } from "../contextapi/Auth";

const Home = () => {
  let { loginuser } = useContext(Mystore);

  console.log(loginuser);

  return (
    <div className="py-20 px-20 bg-gradient-to-r">
      <div className="border-2 mt-20 w-290 h-90 rounded-4xl border-gray-500 flex justify-between items-center">
        <div className="p-10 font-medium">
          <h1 className="text-lime-400">Hello 👋</h1>

          <h1 className="text-4xl mt-4 text-white font-bold">
            Welcome back,
            <br />
            <span className="text-lime-400">Vamshika!</span>
          </h1>

          {loginuser.map((elem, index) => {
            return (
              <h1 key={index} className="text-4xl font-bold text-lime-400">
                {elem.name}!
              </h1>
            );
          })}

          <p className="text-gray-400 mt-5">
            Discover today's picks — hand-curated products across <br />
            electronics, fashion, and more.
          </p>

          <div className="mt-5">
            <button className="bg-lime-400 py-2 px-4 rounded-2xl">
              Shop Now
            </button>
            <button className="border py-2 px-4 rounded-2xl text-gray-500 ml-5">
              View all products
            </button>
          </div>
        </div>

        <div className="p-10">
          <div className="border border-lime-400 bg-lime-400/10 rounded-2xl p-4">
            <h1 className="text-center font-bold text-2xl text-lime-400">
              20+
            </h1>
            <h1 className="text-gray-500 font-medium">Product available</h1>
          </div>
          <div className="border border-gray-500 mt-5 rounded-2xl p-4">
            <h1 className="text-center text-white text-2xl font-bold">free</h1>
            <h1 className="text-gray-500 font-medium">Delivery on $999+</h1>
          </div>
        </div>
      </div>

      <div className="mt-10 flex gap-3"></div>

      {/* Shop by Category Heading */}
      <h1 className="pt-10 text-3xl font-bold text-black">
        Shop by category
      </h1>

      {/* Categories Section */}
      <div className="h-80 w-full flex flex-wrap pt-5 gap-4">
        {/* Electronics */}
        <div className="w-[30%] bg-white rounded-2xl px-10 py-6 flex flex-col gap-4 shadow-md">
          <h1 className="font-semibold text-2xl">Top Electronics</h1>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $599
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $1699
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $569
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $599
          </div>
        </div>

        {/* Fashion */}
        <div className="w-[30%] bg-white rounded-2xl px-10 py-6 flex flex-col gap-4 shadow-md">
          <h1 className="font-semibold text-2xl">Top rated</h1>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $599
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $1699
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $569
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $599
          </div>
        </div>

        {/* New Arrivals */}
        <div className="w-[30%] bg-white rounded-2xl px-10 py-6 flex flex-col gap-4 shadow-md">
          <h1 className="font-semibold text-2xl">New Arrivals</h1>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $599
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $1699
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $569
          </div>
          <div className="border-2 rounded-2xl text-amber-300 border-gray-400 text-2xl pt-5 text-center">
            $599
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-between"></div>
      <br />
      <hr />
      <hr />
      <hr />
      <h1 className="text-2xl text-center pt-10 text-lime-300">SKyMart</h1>
      <p className="text-center pt-2 text-gray-400">
        @2025 SKyMart .built with react+ redux+ tranStack Query
      </p>
    </div>
  );
};

export default Home;