"use client";
import Link from "next/link";
import React from "react";

const Page2 = () => {
  return (
    <div className="min-h-screen w-full bg-emerald-200 flex flex-col justify-center items-center px-4 text-center">
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-sans font-bold text-amber-950 hover:text-red-500 max-w-[90%] sm:max-w-[700px] md:max-w-[900px] leading-snug">
        A smarter way to satisfy your hunger.
      </h2>

      <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-600 font-serif mt-8 hover:text-slate-900 max-w-[85%] sm:max-w-[650px]">
        Explore seamless delivery, reimagined.
      </p>

      <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-600 mt-10 font-mono hover:text-green-900 max-w-[85%] sm:max-w-[700px]">
        Every tap takes you closer to your next bite.
      </p>
      <Link
        className="text-3xl text-slate-900 rounded-md sm:text-xl hover:bg-slate-950 hover:text-slate-100 duration-200 font-mono p-2  mt-11 border border-emerald-500"
        href="./login"
      >
       Chart-POint
      </Link>
    </div>
  );
};

export default Page2;
