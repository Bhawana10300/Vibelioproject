import React from "react";
import { MapPin, Info } from "lucide-react";

export default function DestinationCard({ destination }) {
  return (
    <div className="group bg-white dark:bg-zinc-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
      <div className="relative h-64 overflow-hidden">
        <img src={destination.img} alt={destination.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold text-white ${destination.type === 'local' ? 'bg-red-500' : 'bg-blue-600'}`}>
          {destination.type === 'local' ? "Nepal 🇳🇵" : "Foreign 🌎"}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold dark:text-white">{destination.name}</h3>
        <p className="flex items-center gap-1 text-slate-400 text-sm mb-4"><MapPin size={14}/> {destination.country}</p>
        <div className="bg-slate-50 dark:bg-zinc-900 p-3 rounded-xl space-y-2">
          <p className="text-xs font-semibold text-teal-600 uppercase">Specialty: {destination.specialty}</p>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400 leading-relaxed"><b>How to reach:</b> {destination.wayToGo}</p>
        </div>
      </div>
    </div>
  );
}