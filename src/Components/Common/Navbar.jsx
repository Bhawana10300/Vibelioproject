import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  HiMenu,
  HiX,
  HiSearch,
  HiMoon,
  HiSun,
} from "react-icons/hi";
import { FaInstagram, FaYoutube, FaFacebook } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const profileRef = useRef();

  // Load theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close profile dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/search?q=${search}`);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const menuVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: "-100%", opacity: 0 },
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scroll
          ? "bg-gradient-to-r from-sky-500 via-cyan-500 to-blue-500 shadow-[0_4px_20px_rgba(56,189,248,0.4)] border-b border-white/20"
          : "bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-400"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <img
            src="/logo.png"
            alt="Logo"
            className="w-10 h-10 rounded-full ring-2 ring-white"
          />
          
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          {["Home", "Destinations", "Stories", "Gallery"].map((name, idx) => {
            const path = name === "Home" ? "/" : `/${name.toLowerCase()}`;
            return (
              <Link
                key={idx}
                to={path}
                className={`${
                  location.pathname === path
                    ? "text-gray-100 font-semibold"
                    : "text-white"
                } hover:text-gray-100 hover:scale-110 transition-all duration-300`}
              >
                {name}
              </Link>
            );
          })}

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="flex items-center border border-white/30 rounded-lg px-2 py-1 bg-white/10"
          >
            <input
              type="text"
              placeholder="Search..."
              className="outline-none px-2 text-white bg-transparent placeholder-gray-200"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit">
              <HiSearch className="text-white" />
            </button>
          </form>

          {/* Dark Mode */}
          <button
            onClick={toggleDarkMode}
            className="text-white text-xl hover:scale-110 transition-transform duration-300"
          >
            {darkMode ? <HiSun /> : <HiMoon />}
          </button>

          {/* Social Icons */}
          <div className="flex items-center gap-4 text-white text-xl">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-300 hover:scale-110 transition">
              <FaInstagram />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-red-400 hover:scale-110 transition">
              <FaYoutube />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-200 hover:scale-110 transition">
              <FaFacebook />
            </a>
          </div>

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-white"
            >
              <img
                src="/avatar.png"
                alt="User"
                className="w-full h-full object-cover"
              />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-2"
                >
                  <Link to="/profile" className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                    Profile
                  </Link>
                  <Link to="/settings" className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-700 rounded"
                  >
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden text-2xl text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </div>
      </div>

      {/* Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-30"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="md:hidden fixed top-0 left-0 w-3/4 h-full bg-gradient-to-b from-sky-500 via-cyan-500 to-blue-500 p-6 z-40"
          >
            <div className="flex flex-col gap-6 mt-16 text-white">

              {["Home", "Destinations", "Stories", "Gallery"].map((name, idx) => {
                const path = name === "Home" ? "/" : `/${name.toLowerCase()}`;
                return (
                  <Link
                    key={idx}
                    to={path}
                    onClick={() => setMenuOpen(false)}
                    className="text-lg hover:text-gray-200 transition"
                  >
                    {name}
                  </Link>
                );
              })}

              {/* Search */}
              <form
                onSubmit={handleSearch}
                className="flex items-center border border-white/30 rounded-lg px-2 py-1 bg-white/10"
              >
                <input
                  type="text"
                  placeholder="Search..."
                  className="outline-none px-2 text-white bg-transparent placeholder-gray-200"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit">
                  <HiSearch className="text-white" />
                </button>
              </form>

              {/* Dark Mode */}
              <button onClick={toggleDarkMode}>
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
              </button>

              <Link to="/profile" onClick={() => setMenuOpen(false)}>
                Profile
              </Link>

              {/* Social Icons Mobile */}
              <div className="flex gap-6 text-2xl mt-4 ">
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  <FaInstagram />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer">
                  <FaYoutube />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <FaFacebook />
                </a>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}