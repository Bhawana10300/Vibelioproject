import React from "react";
import { Search, MapPin } from "lucide-react";

export default function DestinationHero({ onSearchChange }) {
  return (
    <div className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute min-w-full min-h-full object-cover">
        <source src="https://cdn.pixabay.com/video/2021/11/03/94403-649060012_large.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 text-center px-6 w-full max-w-2xl">
        <h1 className="text-5xl font-bold text-white mb-6">Explore the Vibe</h1>
        <div className="bg-white/10 backdrop-blur-md p-2 rounded-2xl flex items-center border border-white/20">
          <MapPin className="text-teal-400 ml-3" />
          <input 
            type="text" 
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Nepal or Foreign lands..." 
            className="bg-transparent w-full p-3 outline-none text-white placeholder:text-white/60"
          />
        </div>
      </div>
    </div>
  );
}