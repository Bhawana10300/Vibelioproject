import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaYoutube, FaInstagram, FaFacebook, FaTiktok,
  FaSun, FaCloud, FaCloudRain, FaMapMarkerAlt, FaPaperPlane
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Footer() {
  const [coords, setCoords] = useState(null);
  const [temp, setTemp] = useState(null);
  const [condition, setCondition] = useState("Detecting...");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        setCoords({ lat, lon });
        try {
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
          const data = await res.json();
          setTemp(Math.round(data.current_weather.temperature));
          const code = data.current_weather.weathercode;
          setCondition(code === 0 ? "Clear Sky" : code <= 3 ? "Partly Cloudy" : "Rainy");
        } catch (e) { setCondition("Global"); }
      });
    }
  }, []);

  const weatherIcon = () => {
    if (condition === "Clear Sky") return <FaSun className="text-yellow-400 animate-pulse" />;
    if (condition === "Partly Cloudy") return <FaCloud className="text-gray-400" />;
    return <FaCloudRain className="text-teal-400 animate-bounce" />;
  };

  return (
    <footer className="relative bg-[#2e303e] text-white pt-24 overflow-hidden">
      
      {/* 🌊 ARTISTIC TOP WAVE SHAPE */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FDFCFB"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-16">
          
          {/* 1. BRAND & NEWSLETTER (Left Side) */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <h1 className="text-6xl font-bold text-teal-400 mb-6 tracking-tighter" style={{ fontFamily: "'Dancing Script', cursive" }}>
              Vibelio.
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-sm leading-relaxed">
              Don't just travel. <span className="text-white italic">Experience the vibe</span> of the world's most hidden corners.
            </p>
            
            {/* Minimal Newsletter */}
            <div className="relative max-w-sm group">
              <input 
                type="email" 
                placeholder="Join the wanderlust..." 
                className="w-full bg-white/5 border-b border-white/20 py-4 pl-2 pr-12 focus:outline-none focus:border-teal-400 transition-all text-white placeholder:text-gray-500"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-teal-400 hover:text-white transition-colors">
                <FaPaperPlane className="text-xl" />
              </button>
            </div>
          </div>

          {/* 2. NAVIGATION (Center) */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8" data-aos="fade-up">
            <div>
              <h3 className="text-teal-400 uppercase text-[10px] font-bold tracking-[0.3em] mb-6">Discovery</h3>
              <ul className="space-y-4 text-sm font-medium">
                {['Destinations', 'Stories', 'Gallery'].map(item => (
                  <li key={item} className="hover:text-teal-400 transition-all cursor-pointer"><Link to={`/${item.toLowerCase()}`}>{item}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-teal-400 uppercase text-[10px] font-bold tracking-[0.3em] mb-6">Company</h3>
              <ul className="space-y-4 text-sm font-medium">
                {['About', 'Contact', 'Journal'].map(item => (
                  <li key={item} className="hover:text-teal-400 transition-all cursor-pointer">{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3. THE "VIBE CHECK" (Right Side) */}
          <div className="lg:col-span-4" data-aos="fade-left">
            <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-8 border border-white/10 relative shadow-2xl overflow-hidden group">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">Local Vibe</h4>
                  <p className="text-teal-400 text-xs font-bold uppercase tracking-widest">{condition}</p>
                </div>
                <div className="text-4xl">{weatherIcon()}</div>
              </div>
              
              <div className="flex items-end gap-2 mb-6">
                <span className="text-5xl font-light">{temp ?? '--'}</span>
                <span className="text-2xl text-teal-400 mb-1">°C</span>
              </div>

              {/* Minimal Map Overlay */}
              <div className="h-24 w-full rounded-2xl overflow-hidden grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                <iframe
                  title="map"
                  src={coords ? `https://maps.google.com/maps?q=${coords.lat},${coords.lon}&z=10&output=embed` : `https://maps.google.com/maps?q=London&z=5&output=embed`}
                  className="w-full h-full border-none"
                />
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <FaMapMarkerAlt className="text-9xl -rotate-12" />
              </div>
            </div>
          </div>
        </div>

        {/* 4. SOCIAL & COPYRIGHT (Bottom) */}
        <div className="border-t border-white/10 py-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-8">
            {[FaInstagram, FaYoutube, FaTiktok, FaFacebook].map((Icon, i) => (
              <a key={i} href="#" className="text-xl text-gray-500 hover:text-teal-400 transition-all hover:-translate-y-1">
                <Icon />
              </a>
            ))}
          </div>
          <p className="text-gray-500 text-[11px] tracking-widest uppercase">
            © {new Date().getFullYear()} Vibelio — All rights reserved
          </p>
        </div>
      </div>

      {/* BACKGROUND DECORATION */}
      <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
}