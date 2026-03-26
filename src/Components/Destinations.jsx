// src/pages/Destinations.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const destinations = [
  // Nepal featured first
  { name: "Kathmandu", image: "/destinations/kathmandu.jpg", description: "The capital city of Nepal, rich in culture, temples, and history.", details: "Kathmandu is the largest city in Nepal, known for Durbar Square, Pashupatinath Temple, and Thamel street markets." },
  { name: "Pokhara", image: "/destinations/pokhara.jpg", description: "A serene city by the lake with stunning mountain views.", details: "Pokhara is famous for Phewa Lake, adventure sports, and views of Annapurna range." },
  { name: "Mount Everest", image: "/destinations/everest.jpg", description: "The tallest mountain in the world.", details: "Mount Everest attracts climbers worldwide. Base Camp trek is a popular route for adventurers." },
  { name: "Chitwan", image: "/destinations/chitwan.jpg", description: "Famous for Chitwan National Park and its wildlife safaris.", details: "Chitwan National Park offers safaris with rhinos, tigers, elephants, and jungle tours." },
  { name: "Paris", image: "/destinations/paris.jpg", description: "The city of love, famous for the Eiffel Tower and art museums.", details: "Paris is known for Louvre Museum, Eiffel Tower, and Seine River cruises." },
  { name: "Tokyo", image: "/destinations/tokyo.jpg", description: "A bustling city blending modern skyscrapers with ancient temples.", details: "Tokyo offers Shibuya crossing, Tokyo Tower, temples, and amazing cuisine." },
  { name: "New York", image: "/destinations/newyork.jpg", description: "The city that never sleeps, home to Times Square and Central Park.", details: "NYC is famous for Statue of Liberty, Broadway, and Central Park." },
  { name: "Sydney", image: "/destinations/sydney.jpg", description: "Famous for its Opera House and stunning harbor views.", details: "Sydney Opera House, Harbour Bridge, and Bondi Beach are must-visits." },
  { name: "London", image: "/destinations/london.jpg", description: "A historic city with the iconic Big Ben and Thames River.", details: "London features Big Ben, London Eye, Tower of London, and royal palaces." },
  { name: "Barcelona", image: "/destinations/barcelona.jpg", description: "Known for Gaudí’s architecture and Mediterranean beaches.", details: "Barcelona is famous for Sagrada Familia, Gothic Quarter, and beach vibes." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
};

export default function Destinations() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-12 text-sky-700">
        Explore Destinations
      </h1>

      {/* Animated Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {destinations.map((place, idx) => (
          <motion.div
            key={idx}
            className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300 max-h-[300px]"
            variants={cardVariants}
            whileHover={{ scale: 1.07 }}
            onClick={() => setSelected(place)}
          >
            <img
              src={place.image}
              alt={place.name}
              className="w-full h-48 sm:h-56 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-sky-700">{place.name}</h2>
              <p className="text-gray-600 mt-2">{place.description}</p>
              <span className="text-blue-500 hover:underline mt-2 inline-block">
                Read More
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Animated Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-lg w-full relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <button
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-900"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full h-48 sm:h-56 object-cover rounded-md mb-4"
              />
              <h2 className="text-2xl font-bold text-sky-700 mb-2">{selected.name}</h2>
              <p className="text-gray-700 dark:text-gray-300">{selected.details}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}