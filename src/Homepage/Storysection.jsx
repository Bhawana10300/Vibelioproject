import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaFeatherAlt, FaGlobeAmericas } from "react-icons/fa";

// ... (keep the same featuredStories array from the previous response)

const Storysection = () => {
  return (
    <section className="py-24 bg-[#FDFCFB]">
      <div className="max-w-7xl mx-auto px-8">
        
        {/* Header Section */}
        <div className="text-center mb-20" data-aos="fade-up">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="h-[1px] w-10 bg-teal-500" />
            <FaFeatherAlt className="text-teal-600 text-sm" />
            <div className="h-[1px] w-10 bg-teal-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2e303e] font-['Playfair_Display']">
            Traveler <span className="italic text-teal-600">Diaries</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto italic">
            "Authentic perspectives from those who dared to wander further."
          </p>
        </div>

        {/* Magazine Style Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* ... (keep the same Grid content from the previous response: Big Feature and Side Stories) ... */}
        </div>

        {/* 🚀 NEW: THE MAIN EXPLORE STORIES BUTTON SECTION */}
        <div className="flex flex-col items-center justify-center border-t border-slate-100 pt-16" data-aos="fade-up">
          <div className="flex items-center gap-2 text-teal-600 mb-6">
            <FaGlobeAmericas className="animate-spin-slow" />
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase">Ready for your next chapter?</span>
          </div>
          
          <Link to="/stories">
            <button className="group relative flex items-center gap-4 px-12 py-5 bg-[#2e303e] text-white font-semibold rounded-full overflow-hidden transition-all duration-500 hover:bg-teal-700 shadow-2xl hover:shadow-teal-200">
              {/* Button Text */}
              <span className="relative z-10 text-lg tracking-wide">Explore All Stories</span>
              
              {/* Arrow Icon with animation */}
              <div className="relative z-10 bg-white/10 p-2 rounded-full group-hover:bg-white group-hover:text-teal-700 transition-all duration-300">
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </div>

              {/* Shine/Reflection effect on hover */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/10 opacity-40 group-hover:animate-shine" />
            </button>
          </Link>
          
          <p className="text-slate-400 text-xs mt-6 font-medium">
            Over <span className="text-[#2e303e]">1,200+</span> journals published by our community
          </p>
        </div>

      </div>

      {/* Tailwind CSS Custom Keyframes (Add to global CSS or keep in style tag) */}
      <style jsx>{`
        @keyframes shine {
          100% { left: 125%; }
        }
        .animate-shine {
          animation: shine 0.7s;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Storysection;