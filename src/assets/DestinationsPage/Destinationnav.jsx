import React from "react";
import { Compass, Mountain, Building2, Trees, Palmtree, Sparkles } from "lucide-react";

const territories = [
  { id: "local", label: "Nepal 🇳🇵" },
  { id: "foreign", label: "Foreign Land 🌎" }
];

const categories = [
  { id: "all", label: "All Vibes", icon: <Compass size={18} /> },
  { id: "cities", label: "Cities", icon: <Building2 size={18} /> },
  { id: "mountains", label: "Mountains", icon: <Mountain size={18} /> },
  { id: "hills", label: "Hills", icon: <Trees size={18} /> },
  { id: "beaches", label: "Water", icon: <Palmtree size={18} /> },
];

export default function Destinationnav({ activeCategory, onSelect, activeTerritory, onTerritoryChange }) {
  return (
    <div className="sticky top-0 z-50 bg-white dark:bg-zinc-900 border-b dark:border-zinc-800 shadow-sm">
      {/* 1. MAIN SWITCH: Nepal vs Foreign */}
      <div className="max-w-7xl mx-auto px-6 pt-4 flex gap-4 border-b dark:border-zinc-800 pb-4">
        {territories.map((t) => (
          <button
            key={t.id}
            onClick={() => onTerritoryChange(t.id)}
            className={`flex-1 md:flex-none px-10 py-4 rounded-2xl font-black uppercase tracking-widest transition-all duration-300 ${
              activeTerritory === t.id 
                ? "bg-teal-500 text-white shadow-xl shadow-teal-500/20 scale-105" 
                : "bg-slate-100 text-slate-400 dark:bg-zinc-800 hover:bg-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 2. SUB-FILTER: Hills, Mountains, Cities */}
      <div className="max-w-7xl mx-auto px-6 flex gap-4 py-4 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all whitespace-nowrap ${
              activeCategory === cat.id 
                ? "bg-slate-900 text-white dark:bg-white dark:text-black" 
                : "text-slate-500 hover:bg-slate-100 dark:hover:bg-zinc-800"
            }`}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}