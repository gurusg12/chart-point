"use client";
import React from "react";
import Page2 from "./Page2";


const Head = () => {
  return (
    <div className="min-h-screen w-full text-slate-950 flex flex-col justify-center items-center overflow-x-hidden">
    
    
      <div className="min-h-screen w-full flex flex-col justify-center items-center text-gray-900 px-4 text-center">
        
        
        <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-red-900 font-semibold max-w-[90%] sm:max-w-[700px] md:max-w-[900px] leading-tight">
          Food is not just eating energy. <br />
          <span className="text-lime-500">It’s an experience.</span> <br /> 
          <span className="text-lg sm:text-xl md:text-2xl">– Guy Fieri</span>
        </p>

        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-mono font-semibold text-gray-800 mt-6 max-w-[85%] sm:max-w-[600px] md:max-w-[700px]">
          Discover new tastes — every meal tells a story beyond just taste or nutrition.
        </p>

        
        <div className="flex flex-col items-center mt-16 sm:mt-20 relative">
          <svg
            viewBox="0 0 20 20"
            role="img"
            aria-labelledby="markerTitle"
            className="h-20 w-20 sm:h-24 sm:w-24 fill-amber-500"
          >
            <title id="markerTitle">Map marker</title>
            <path d="M10 0C6.686 0 4 2.686 4 6c0 4.75 6 11 6 11s6-6.25 6-11c0-3.314-2.686-6-6-6z" />
            <circle cx="10" cy="6" r="2" fill="white" />
          </svg>
          <p className="text-2xl sm:text-3xl  font-mono font-semibold absolute bottom-[-19px] text-gray-900">
            Sindagi
          </p>
        </div>

       
        <div className="flex flex-col items-center mt-12 sm:mt-16 text-gray-700">
          <span className="text-lg sm:text-xl font-mono text-emerald-700 font-medium">
            Scroll Down
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="w-6 h-6 mt-2 animate-bounce"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

     
      <Page2 />
    </div>
  );
};

export default Head;
