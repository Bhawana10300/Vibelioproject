import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Compass, Search, Menu, X, LogOut, Sun, Moon } from "lucide-react"; 
import { useAuth } from "../Context/Authcontext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, login, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    const root = window.document.documentElement;
    darkMode ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", page: "" },
    { label: "About", page: "about" },
    { label: "Destinations", page: "destinations" },
    { label: "Stories", page: "stories" },
    { label: "Gallery", page: "gallery" },
    { label: "Journal", page: "journal" },
  ];

  const goTo = (page) => {
    navigate(`/${page}`);
    setMobileOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-700 ${
      scrolled 
        ? "bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl py-4 border-b border-black/5 dark:border-white/5" 
        : "bg-transparent py-8"
    }`}>
      <div className="max-w-screen-2xl mx-auto px-10 flex items-center justify-between">
        
        {/* LOGO: Clean Serif or Bold Geometric */}
        <button onClick={() => goTo("")} className="flex items-center gap-2.5">
          <div className="w-2 h-8 bg-zinc-900 dark:bg-white rounded-full hidden sm:block" />
          <span className="text-3xl font-light tracking-[0.15em] text-zinc-900 dark:text-white uppercase">
            Vibelio
          </span>
        </button>

        {/* NAV: Floating Ghost Buttons */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <button 
              key={item.label} 
              onClick={() => goTo(item.page)} 
              className="px-5 py-2 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] hover:text-zinc-900 dark:hover:text-white transition-all relative group"
            >
              {item.label}
              <span className="absolute bottom-0 left-1/2 w-0 h-[1.5px] bg-zinc-900 dark:bg-white -translate-x-1/2 transition-all group-hover:w-4"></span>
            </button>
          ))}
        </div>

        {/* UTILS: Minimal & High-Contrast */}
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center group border-b border-zinc-300 dark:border-zinc-800 focus-within:border-zinc-900 dark:focus-within:border-white transition-all">
            <Search size={14} className="text-zinc-400 group-focus-within:text-zinc-900 dark:group-focus-within:text-white" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH"
              className="bg-transparent text-[11px] uppercase tracking-widest px-3 py-1 outline-none text-zinc-900 dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700"
            />
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              {darkMode ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
            </button>

            {!user ? (
              <button 
                onClick={login} 
                className="text-[10px] font-bold uppercase tracking-[0.3em] border border-zinc-900 dark:border-white px-6 py-2.5 hover:bg-zinc-900 dark:hover:bg-white hover:text-white dark:hover:text-black transition-all"
              >
                Join
              </button>
            ) : (
              <button onClick={logout} className="text-zinc-400 hover:text-red-500 transition-colors">
                <LogOut size={18} strokeWidth={1.5} />
              </button>
            )}
          </div>
        </div>

        {/* MOBILE TOGGLE */}
        <button className="lg:hidden text-zinc-900 dark:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X strokeWidth={1} /> : <Menu strokeWidth={1} />}
        </button>
      </div>

      {/* MOBILE FULL-SCREEN OVERLAY */}
      {mobileOpen && (
        <div className="fixed inset-0 h-screen bg-white dark:bg-zinc-950 z-[101] flex flex-col items-center justify-center space-y-8">
           <button className="absolute top-10 right-10" onClick={() => setMobileOpen(false)}><X size={32} strokeWidth={1} /></button>
          {navItems.map((item) => (
            <button key={item.label} onClick={() => goTo(item.page)} className="text-4xl font-light tracking-tighter hover:italic transition-all">
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}