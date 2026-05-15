import React from "react";
import { Link } from "react-router-dom";

// ✅ 1. Define the data object outside the function so it's accessible
const featuredDest = {
  name: "Santorini",
  country: "Greece",
  description: "Experience the iconic white-washed architecture and world-famous sunsets over the Aegean Sea. A true masterpiece of Mediterranean luxury.",
  image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=80",
};

export default function DestinationsSection() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 bg-[#FDFCFB]">
      
      {/* Section Header */}
      <div className="text-center mb-12" data-aos="fade-up">
        <span className="text-teal-600 font-bold tracking-[0.4em] uppercase text-xs mb-3 block">
          Featured Escape
        </span>
        <h2 className="text-4xl font-bold text-[#2e303e] font-['Playfair_Display']">
          Our Top Destination
        </h2>
      </div>

      <div 
        className="relative h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl group"
        data-aos="zoom-in"
      >
        {/* Background Image */}
        <img 
          src={featuredDest.image} 
          alt={featuredDest.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />

        {/* Premium Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2e303e]/80 via-[#2e303e]/20 to-transparent" />

        {/* Content Box */}
        <div className="absolute inset-0 flex flex-col justify-center px-12 md:px-20 text-white">
          <span className="text-teal-400 font-bold tracking-[0.4em] uppercase text-xs mb-4">
            Editor's Choice
          </span>
          <h2 className="text-5xl md:text-7xl font-bold font-['Playfair_Display'] mb-6">
            {featuredDest.name}, <br />
            <span className="italic font-light text-teal-50">{featuredDest.country}</span>
          </h2>
          <p className="max-w-md text-lg text-slate-100 leading-relaxed mb-8 opacity-90">
            {featuredDest.description}
          </p>
          
          <div>
            <Link to="/destinations">
              <button className="bg-white text-[#2e303e] px-10 py-4 rounded-full font-bold hover:bg-teal-500 hover:text-white transition-all duration-300 shadow-lg">
                Book the Experience
              </button>
            </Link>
          </div>
        </div>

        {/* Floating Price Badge */}
        <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl hidden md:block">
          <p className="text-white text-sm font-medium">Starting from</p>
          <p className="text-teal-400 text-3xl font-bold">$1,250</p>
        </div>
      </div>
    </section>
  );
}