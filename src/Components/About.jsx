import React from "react";
import { motion } from "framer-motion";
import { FaPlane, FaHotel, FaMapMarkedAlt, FaUsers } from "react-icons/fa";
import Footer from "./Common/Footer";

const About = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const cards = [
    {
      icon: <FaPlane className="text-teal-500 w-10 h-10 mb-4" />,
      title: "Seamless Flight Bookings",
      desc: "Find the best deals and fly anywhere in the world with absolute ease.",
    },
    {
      icon: <FaHotel className="text-teal-600 w-10 h-10 mb-4" />,
      title: "Elite Hotels & Stays",
      desc: "Handpicked top-rated hotels, cozy lodges, and boutique luxury resorts.",
    },
    {
      icon: <FaMapMarkedAlt className="text-teal-600 w-10 h-10 mb-4" />,
      title: "Curated Itineraries",
      desc: "Experience expertly planned journeys for every type of modern traveler.",
    },
    {
      icon: <FaUsers className="text-teal-500 w-10 h-10 mb-4" />,
      title: "Global Community",
      desc: "Join a vibrant community of explorers and get 24/7 support for your trips.",
    },
  ];

  return (
    <div className="bg-[#FDFCFB] dark:bg-[#2e303e] transition-colors duration-500 overflow-hidden">
      
      {/* 🏔️ Parallax Header with Glassmorphism */}
      <header
        className="relative h-[60vh] md:h-[70vh] bg-fixed bg-center bg-cover flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4"
        >
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-16 rounded-[3rem] shadow-2xl">
            <h1 className="text-white text-5xl md:text-7xl font-bold font-['Playfair_Display'] italic">
              Our Story
            </h1>
            <div className="h-1 w-20 bg-teal-400 mx-auto mt-4 rounded-full" />
          </div>
        </motion.div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* 1. Intro Section */}
        <motion.section
          className="grid md:grid-cols-2 gap-12 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <div>
            <span className="text-teal-600 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Welcome to Vibelio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2e303e] dark:text-white font-['Playfair_Display'] leading-tight mb-6">
              Where Every Journey Becomes a <span className="text-teal-500 italic">Masterpiece</span>.
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed border-l-4 border-teal-500 pl-6">
            We don't just plan trips; we curate experiences that linger in your memory long after you've returned home. Vibelio was born from the idea that travel should be as unique as the traveler.
          </p>
        </motion.section>

        {/* 2. Who We Are */}
        <motion.section
          className="relative py-20 bg-[#2e303e] dark:bg-white/5 rounded-[4rem] px-10 md:px-20 overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          {/* Decorative background element */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Who We Are</h2>
               <p className="text-slate-300 text-lg leading-relaxed">
                We are a collective of passionate storytellers and explorers dedicated to uncovering hidden gems. From iconic landmarks to secret coastal villages, we provide the expert guides and seamless technology needed for effortless adventure.
              </p>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=400&q=80" className="rounded-2xl shadow-xl transform translate-y-8" alt="Team 1" />
                <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=400&q=80" className="rounded-2xl shadow-xl" alt="Team 2" />
            </div>
          </div>
        </motion.section>

        {/* 3. Offerings Grid */}
        <section className="space-y-12">
           <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-[#2e303e] dark:text-white font-['Playfair_Display']">Unparalleled Services</h2>
              <div className="h-1 w-12 bg-teal-500 mx-auto mt-4 rounded-full" />
           </div>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                className="p-10 bg-white dark:bg-[#3a3d4d] rounded-[2.5rem] shadow-xl border border-slate-50 dark:border-white/5 transition-all duration-500 flex flex-col items-center text-center group hover:-translate-y-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="p-4 bg-teal-50 dark:bg-teal-500/10 rounded-2xl group-hover:scale-110 transition-transform duration-500">
                   {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-[#2e303e] dark:text-white">{card.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 4. The Promise */}
        <motion.section
          className="text-center max-w-3xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#2e303e] dark:text-white font-['Playfair_Display'] mb-6">Our Promise</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg italic leading-relaxed">
            "We are committed to making every trip extraordinary. Safety, convenience, and authentic cultural exchange guide everything we do. Let us help you explore the world in ways you never imagined possible."
          </p>
          <button className="mt-10 bg-[#2e303e] dark:bg-teal-500 text-white px-12 py-4 rounded-full font-bold shadow-2xl hover:scale-105 transition-transform">
            Start Your Journey
          </button>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
};

export default About;