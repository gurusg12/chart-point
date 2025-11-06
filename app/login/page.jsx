"use client";
import React, { useState } from "react";

const Page = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="relative min-h-screen bg-gray-900 text-white">
      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="bg-white text-black w-[90%] sm:w-[60%] md:w-[30%] rounded-2xl p-6 relative shadow-2xl">
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-3 right-3 bg-gray-200 text-black rounded-full px-2 py-1 hover:bg-gray-300"
            >
              ✕
            </button>

            <h2 className="text-2xl font-semibold text-center mb-5">Login</h2>
            <form className="flex flex-col gap-4">
              <input
                className="border border-gray-400 p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your Name"
              />
              <input
                className="border border-gray-400 p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
                type="password"
                placeholder="Enter your Password"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 active:scale-95"
              >
                Login
              </button>
              <button
                type="button"
                className="border border-blue-600 text-blue-600 py-2 rounded-md hover:bg-blue-600 hover:text-white active:scale-95"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="w-full flex flex-col sm:flex-row justify-between items-center gap-3 px-4 py-3 bg-gray-800 rounded-b-2xl shadow-lg">
        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-orange-300">Chart-Point</h1>
          <p className="text-gray-300 text-sm sm:text-base">
            🚴 Delivering in 20 Minutes • Sindagi
          </p>
        </div>

        <div className="flex flex-wrap justify-center sm:justify-end items-center gap-2 sm:gap-4 w-full sm:w-auto">
          <input
            type="search"
            placeholder="Search Here"
            className="w-full sm:w-[250px] md:w-[300px] h-[40px] text-sm border border-gray-600 rounded-md pl-3 outline-none focus:ring-2 focus:ring-pink-500 bg-gray-700 text-white"
          />

          <button
            onClick={() => setShowLogin(true)}
            className="text-sm sm:text-base border border-cyan-600 py-1 px-3 hover:bg-cyan-600 hover:text-white rounded-lg active:scale-95"
          >
            Login
          </button>

          <div className="flex items-center gap-2 border border-amber-700 bg-gray-700 px-3 py-1 rounded-lg hover:bg-gray-600">
            🛒 <span className="hidden sm:inline">My Cart</span>
          </div>
        </div>
      </header>

      {/* Main Banner */}
      <div className="relative w-[95%] md:w-[80%] h-[35vh] sm:h-[45vh] mt-6 mx-auto rounded-2xl overflow-hidden shadow-xl">
        <img
          src="https://images.pexels.com/photos/958546/pexels-photo-958546.jpeg"
          alt="Main Banner"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-between p-5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
            Biryani
          </h2>
          <div className="flex justify-between items-center">
            <p className="text-sm sm:text-lg">Ready to serve, anytime 🍽️</p>
            <button className="bg-white text-gray-900 px-4 py-2 rounded-md font-medium hover:bg-gray-200 active:scale-95">
              Order Now
            </button>
          </div>
        </div>
      </div>

      {/* Food Items */}
      <section className="p-5 mt-10 flex flex-wrap justify-center gap-5 sm:gap-8 bg-gray-900">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-[30vh] sm:h-[36vh] w-[46%] sm:w-[30%] md:w-[15vw] flex flex-col justify-center items-center rounded-xl overflow-hidden bg-gray-800 hover:scale-105 duration-200 shadow-md"
          >
            <img
              src="https://images.pexels.com/photos/11519066/pexels-photo-11519066.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Paneer Masala"
              className="h-[70%] w-full object-cover"
            />
            <p className="m-auto text-sm sm:text-base font-medium">
              Paneer Masala
            </p>
            <button className="m-auto mb-3 border border-white px-2 py-1 text-xs sm:text-sm rounded hover:bg-white hover:text-black duration-150">
              Order
            </button>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 mt-10 text-center">
        <p>© 2025 Chart-Point | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Page;
