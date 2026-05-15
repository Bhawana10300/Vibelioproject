import React, { useState, useEffect } from "react";
// Standard Lucide icons (excluding the problematic Youtube export)
import { ArrowRight, RotateCcw, Filter, Search } from "lucide-react";

// Components - Ensure these paths match your project structure
import DestinationHero from "../assets/DestinationsPage/Destinationhero";
import Destinationnav from "../assets/DestinationsPage/Destinationnav.jsx";
import DestinationCard from "../assets/DestinationsPage/Destinationcard.jsx";
import Footer from "../Components/Common/Footer.jsx"; 

// Data
import { allDestinations } from "../Data/Destinations.js";

export default function Destinations() {
  const [territory, setTerritory] = useState("local"); // "local" or "foreign"
  const [activeCat, setActiveCat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Filtering Logic
  const displayList = allDestinations.filter((item) => {
    const territoryMatch = item.type === territory;
    const categoryMatch = activeCat === "all" || item.cat === activeCat;
    const searchMatch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.country.toLowerCase().includes(searchQuery.toLowerCase());

    return territoryMatch && categoryMatch && searchMatch;
  });

  // Smooth Scroll and Tab Title update
  useEffect(() => {
    document.title = territory === "local" ? "Vibelio | Nepal" : "Vibelio | Global";
    
    if (activeCat !== "all" || territory !== "local") {
      const element = document.getElementById("destination-grid");
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [territory, activeCat]);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-teal-500/30">
      
      {/* 1. Hero Section */}
      <DestinationHero onSearchChange={setSearchQuery} />

      {/* 2. Standard Sticky Navigation */}
      <div className="sticky top-0 z-40 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <Destinationnav
          activeTerritory={territory}
          onTerritoryChange={(t) => { setTerritory(t); setActiveCat("all"); }}
          activeCategory={activeCat}
          onSelect={setActiveCat}
        />
      </div>

      {/* 3. Main Content Area */}
      <main id="destination-grid" className="flex-grow max-w-7xl mx-auto px-6 py-12 md:py-20 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight uppercase">
              {territory === "local" ? "Explore Nepal" : "Global Vibe"}
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-lg">
              Showing curated {activeCat} destinations.
            </p>
          </div>
          <div className="text-sm font-medium text-zinc-400 flex items-center gap-2">
            <Filter size={16} />
            {displayList.length} Results
          </div>
        </div>

        {/* Destination Grid */}
        {displayList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {displayList.map((item) => (
              <DestinationCard key={item.id} destination={item} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <Search size={48} className="mx-auto text-zinc-200 dark:text-zinc-800 mb-4" />
            <h3 className="text-xl font-semibold text-zinc-400">No results found</h3>
            <button
              onClick={() => { setActiveCat("all"); setSearchQuery(""); }}
              className="mt-4 text-teal-600 font-bold hover:underline flex items-center gap-2 mx-auto"
            >
              <RotateCcw size={16} /> Clear all filters
            </button>
          </div>
        )}

        {/* 4. Standard YouTube CTA Section */}
        <div className="mt-40">
          <section className="bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-8 md:p-16 text-zinc-900 dark:text-white flex flex-col md:flex-row items-center justify-between gap-10 border border-zinc-200 dark:border-zinc-800">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter uppercase">Watch the Vibe.</h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-lg mb-8">
                Experience these hidden gems through our cinematic travel guides. Subscribe for weekly updates.
              </p>
              <a
                href="https://www.youtube.com/@uvibelio?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 rounded-xl font-bold hover:opacity-90 transition-all shadow-xl"
              >
                {/* Standard YouTube SVG Icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-red-600">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Subscribe to Vibelio
                <ArrowRight size={20} />
              </a>
            </div>
            
            <div className="hidden lg:block opacity-30">
               <svg width="150" height="150" viewBox="0 0 24 24" fill="currentColor" className="text-zinc-400">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
               </svg>
            </div>
          </section>
        </div>
      </main>

      {/* 5. Footer - Placed outside main to ensure it sits at the bottom */}
      <Footer />
    </div>
  );
}