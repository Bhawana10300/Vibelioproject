import { FaYoutube } from "react-icons/fa";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const phrases = [
    "Discover Luxury Travel Experiences.",
    "Explore the World Like Never Before.",
    "Your Journey Starts Here."
  ];

  const images = [
    "https://images.unsplash.com/photo-1500375592092-40eb2168fd21", // Main
    "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0", // Top-Left
    "https://images.unsplash.com/photo-1526772662000-3f88f10405ff", // Bottom-Left
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", // NEW: Tropical Beach
  ];

  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let i = 0;
    let timeout;
    const type = () => {
      const text = phrases[currentPhraseIndex];
      if (i <= text.length) {
        setDisplayText(text.slice(0, i));
        i++;
        timeout = setTimeout(type, 90);
      } else {
        timeout = setTimeout(() => {
          setCurrentPhraseIndex((p) => (p + 1) % phrases.length);
        }, 1500);
      }
    };
    type();
    return () => clearTimeout(timeout);
  }, [currentPhraseIndex]);

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center font-['Inter']">
      
      {/* 🌌 ENHANCED BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1" 
          className="w-full h-full object-cover"
          alt="Background"
        />
        {/* Soft Glassmorphism Overlay */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 via-transparent to-slate-100/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-8 pt-20">
        
        {/* LEFT CONTENT */}
        <div data-aos="fade-right">
          <span className="text-teal-700 font-bold tracking-[0.4em] uppercase text-xs mb-6 block">
            The Art of Escape
          </span>
          
          <h1 className="text-6xl md:text-7xl font-bold text-slate-900 leading-tight min-h-[220px] font-['Playfair_Display']">
            {displayText}
            <span className="text-teal-500 font-light ml-1 animate-pulse">|</span>
          </h1>
          
          <p className="text-slate-600 mt-4 text-lg max-w-md leading-relaxed">
            Curated journeys for the discerning traveler. Find your paradise in the hidden corners of the globe.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="https://www.youtube.com/shorts/x-X5tlfUeVQ"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center bg-slate-900 px-8 py-4 rounded-full font-semibold text-white shadow-2xl hover:bg-teal-700 transition-all duration-500"
            >
              <FaYoutube className="mr-3 text-xl" />
              Watch Stories
            </a>
            <button className="px-8 py-4 rounded-full font-semibold text-slate-900 border-2 border-slate-300 backdrop-blur-md bg-white/30 hover:border-teal-500 hover:text-teal-700 transition-all">
              Explore Destinations
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - ENHANCED FLOATING GRID */}
        <div className="relative h-[650px] flex items-center justify-center">
          
          {/* Main Large Image */}
          <div 
            className="absolute w-[60%] h-[70%] right-0 top-10 animate-[bounce_6s_ease-in-out_infinite]"
            data-aos="zoom-in" 
            data-aos-delay="200"
          >
            <img src={images[0]} className="w-full h-full object-cover rounded-[3rem] shadow-2xl border-4 border-white/50" alt="View 1" />
          </div>

          {/* Secondary Top-Left */}
          <div 
            className="absolute w-[45%] h-[35%] left-0 top-0 z-20 animate-[bounce_8s_ease-in-out_infinite]"
            data-aos="fade-down" 
            data-aos-delay="500"
          >
            <img src={images[1]} className="w-full h-full object-cover rounded-[2rem] shadow-2xl border-[8px] border-white -rotate-6" alt="View 2" />
          </div>

          {/* Tertiary Bottom-Left */}
          <div 
            className="absolute w-[38%] h-[28%] left-10 bottom-12 z-30 animate-[bounce_7s_ease-in-out_infinite]"
            data-aos="fade-up" 
            data-aos-delay="800"
          >
            <img src={images[2]} className="w-full h-full object-cover rounded-[2rem] shadow-2xl border-[8px] border-white rotate-6" alt="View 3" />
          </div>

          {/* NEW Fourth Image - Mid-Right Floating */}
          <div 
            className="absolute w-[30%] h-[25%] -right-8 bottom-20 z-40 animate-[bounce_9s_ease-in-out_infinite]"
            data-aos="fade-left" 
            data-aos-delay="1000"
          >
            <img src={images[3]} className="w-full h-full object-cover rounded-3xl shadow-2xl border-[6px] border-white -rotate-12 hover:rotate-0 transition-transform duration-500" alt="View 4" />
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-25px); }
        }
      `}</style>


      <section className="bg-white dark:bg-[#2e303e] text-[#2e303e] dark:text-white transition-colors duration-300">
   {/* This section will now flip colors when the button is clicked! */}
</section>
    </div>
  );
}