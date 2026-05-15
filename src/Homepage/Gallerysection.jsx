import React from "react";

const GallerySection = () => {
  return (
    <div className="relative w-full h-[500px] md:h-[650px] flex items-center justify-center lg:mt-0 mt-12">
      {/* Main Image */}
      <div 
        className="absolute w-[60%] h-[60%] top-0 right-0 z-10 overflow-hidden rounded-[3rem] shadow-2xl border-[8px] border-white transition-transform duration-700 hover:scale-105"
        data-aos="fade-down"
      >
        <img src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Travel 1" />
      </div>

      {/* Secondary Image */}
      <div 
        className="absolute w-[50%] h-[45%] bottom-10 left-0 z-20 overflow-hidden rounded-[2rem] shadow-2xl border-[8px] border-white transition-transform duration-700 hover:scale-105"
        data-aos="fade-right"
      >
        <img src="https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Travel 2" />
      </div>

      {/* Floating Badge */}
      <div className="absolute bottom-20 right-[5%] z-40 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 animate-bounce-slow">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600 font-bold">★</div>
          <div>
            <p className="text-[#2e303e] font-bold text-sm">4.9/5 Rating</p>
            <p className="text-slate-400 text-[10px] uppercase font-semibold">Traveler Choice</p>
          </div>
        </div>
      </div>

      {/* ✅ FIXED: Standard Style Tag (No "jsx" attribute) */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default GallerySection;