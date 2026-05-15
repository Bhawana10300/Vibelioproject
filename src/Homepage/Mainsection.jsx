import React from "react";
import { Link } from "react-router-dom";
import { FaCompass, FaRegCalendarAlt, FaMapMarkedAlt, FaArrowRight } from "react-icons/fa";

const Mainsection = () => {
  return (
    <section className="relative py-28 px-8 bg-[#FDFCFB] overflow-hidden">
      
      {/* 🧩 Background Text Watermarks */}
      <div className="absolute top-10 right-10 text-[18vw] font-bold text-teal-100 opacity-20 pointer-events-none font-['Playfair_Display']">
        Define
      </div>
      <div className="absolute bottom-10 left-10 text-[18vw] font-bold text-slate-100 opacity-20 pointer-events-none font-['Playfair_Display']">
        Escape
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT SIDE: Content */}
        <div data-aos="fade-right" className="text-left relative z-10">
          <span className="text-teal-600 font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
            Crafting Memories
          </span>
          
          {/* UPDATED: Main Heading Color */}
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#2e303e] font-['Playfair_Display'] leading-tight">
            The Essence <br />of <span className="text-teal-600">Vibelio</span>
          </h2>
          
          <div className="w-24 h-1 bg-teal-500 mb-10 rounded-full" />
          
          {/* UPDATED: Paragraph Color */}
          <p className="text-[#2e303e] opacity-80 text-lg md:text-xl leading-relaxed mb-12 max-w-xl">
            At Vibelio, we believe travel is an art form. We help you discover 
            breathtaking destinations and plan your trips with effortless precision. 
            Whether you're seeking hidden gems or world-class luxury, your vibe 
            defines the journey.
          </p>

          {/* Feature Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 border-t border-slate-200 pt-10 max-w-lg">
            {[
              { icon: <FaCompass />, text: "Curated Vibe Guides" },
              { icon: <FaRegCalendarAlt />, text: "Effortless Trip Planning" },
              { icon: <FaMapMarkedAlt />, text: "Hidden Destinations" },
            ].map((feature, index) => (
              <div key={index} className="flex flex-col items-start gap-3 bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="text-3xl text-teal-500">{feature.icon}</div>
                {/* UPDATED: Feature Text Color */}
                <p className="text-sm font-semibold text-[#2e303e] leading-snug">{feature.text}</p>
              </div>
            ))}
          </div>
          
          <Link to="/about">
            <button className="group flex items-center gap-3 px-10 py-5 bg-[#2e303e] text-white font-semibold rounded-full hover:bg-teal-700 transition-all duration-300 shadow-xl shadow-slate-200 text-lg">
              Explore Our Story
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>

        {/* RIGHT SIDE: Visual Collage */}
        <div data-aos="fade-left" className="relative h-[600px] flex items-center justify-center">
          
          {/* Main Decorative Image 1 */}
          <div className="absolute w-[65%] h-[80%] right-0 top-10 z-10 group">
            <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white">
              <img 
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800" 
                alt="Adventure and Discovery" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
          
          {/* Main Decorative Image 2 */}
          <div className="absolute w-[50%] h-[55%] left-0 top-0 z-20 group">
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden shadow-2xl border-[10px] border-white rotate-6 group-hover:rotate-0 transition-all duration-500">
              <img 
                src="https://images.unsplash.com/photo-1517649763962-0c623066013b" 
                alt="Activity and Vibe" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Floating Stat Box */}
          <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl z-30 max-w-[250px] border border-slate-100 animate-[bounce_6s_ease-in-out_infinite]">
            <p className="text-teal-600 font-bold text-4xl italic mb-1 font-['Playfair_Display']">10k+</p>
            {/* UPDATED: Stat Text Color */}
            <p className="text-[#2e303e] text-base font-medium uppercase tracking-wider leading-snug">Vibe-Verified<br /> Destinations</p>
          </div>
          
        </div>

      </div>
    </section>
  );
};

export default Mainsection;