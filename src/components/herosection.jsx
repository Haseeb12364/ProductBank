import React from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div
      className="mt-14 relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] w-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: "url('/hero.jpg')" }}
    >
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content on top */}
      <div className="relative text-center text-white px-4 sm:px-8 mt-12">
        <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
          Shopping Redefined — Just for You.
        </h1>
        <button
          onClick={() => navigate("/productspage")}
          className="bg-white text-black hover:bg-indigo-100 px-5 sm:px-8 py-2 sm:py-3 rounded-lg text-sm sm:text-base md:text-lg font-semibold shadow-2xl transition"
        >
          Visit Products
        </button>
      </div>
    </div>
  );
}
