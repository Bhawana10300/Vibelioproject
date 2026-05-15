import React, { useState, useEffect } from "react";
import { 
  MapPin, Thermometer, Footprints, Trash2, Plus, Lock, Unlock, 
  Calendar, Image as ImageIcon, Video, Map as MapIcon, X, Activity,
  Globe, Navigation, Camera
} from "lucide-react";
import Footer from "../Common/Footer.jsx";

export default function Journal() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({
    location: "", content: "", mood: "", temp: "", steps: "", 
    imageUrl: "", videoUrl: "", mapUrl: ""
  });

  useEffect(() => {
    const savedLogs = localStorage.getItem("vibelio_journals_v2");
    if (savedLogs) setLogs(JSON.parse(savedLogs));
  }, []);

  const saveToStorage = (newLogs) => {
    setLogs(newLogs);
    localStorage.setItem("vibelio_journals_v2", JSON.stringify(newLogs));
  };

  const addEntry = (e) => {
    e.preventDefault();
    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      ...formData
    };
    saveToStorage([newEntry, ...logs]);
    setFormData({ location: "", content: "", mood: "", temp: "", steps: "", imageUrl: "", videoUrl: "", mapUrl: "" });
    setIsAdmin(false);
  };

  const deleteEntry = (id) => {
    if (window.confirm("Delete this memory?")) {
      saveToStorage(logs.filter(log => log.id !== id));
    }
  };

  // Main Background Image (Cinematic Landscape)
  const mainBgImage = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=3540";

  return (
    <div className="relative min-h-screen text-white selection:bg-teal-500/30 overflow-x-hidden">
      
      {/* FULLSCREEN BACKGROUND IMAGE */}
      <div className="fixed inset-0 z-0">
        <img 
          src={mainBgImage}
          alt="Cinematic Background" 
          className="w-full h-full object-cover scale-105 animate-subtle-zoom"
        />
        {/* Dynamic Overlays: Darkens for readability and adds tint */}
        <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-[2px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-transparent to-zinc-950/80"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="max-w-7xl mx-auto px-6 pt-32 pb-20 w-full flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="animate-in fade-in slide-in-from-left-12 duration-1000">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-12 bg-teal-500"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-teal-400">Global Dispatch System</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.75] mb-6 drop-shadow-2xl">
              Live <br />
              <span className="text-white opacity-90 italic font-serif lowercase tracking-normal">Journal</span>
            </h1>
          </div>
          
          <button 
            onClick={() => setIsAdmin(!isAdmin)} 
            className={`p-6 rounded-full transition-all duration-500 backdrop-blur-xl border border-white/20 shadow-2xl ${isAdmin ? 'bg-white text-zinc-950 rotate-45' : 'bg-white/10 text-white hover:bg-teal-500 hover:border-teal-400'}`}
          >
            {isAdmin ? <X size={28} /> : <Plus size={28} />}
          </button>
        </header>

        {/* Admin Section (Glassmorphism UI) */}
        {isAdmin && (
          <section className="max-w-4xl mx-auto px-6 w-full mb-32 animate-in zoom-in-95 fade-in duration-500">
            <div className="backdrop-blur-3xl bg-zinc-900/40 p-10 md:p-14 rounded-[3.5rem] border border-white/10 shadow-2xl">
               <form onSubmit={addEntry} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <input placeholder="Location" className="form-input-style" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} required />
                    <input placeholder="Current Mood" className="form-input-style" value={formData.mood} onChange={(e) => setFormData({...formData, mood: e.target.value})} />
                  </div>

                  <textarea placeholder="The field report..." className="form-input-style w-full h-44 resize-none" value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})} required />

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="admin-input-group">
                          <Camera size={18} />
                          <input placeholder="Image URL" className="bg-transparent text-xs outline-none w-full text-white placeholder-white/40" value={formData.imageUrl} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} />
                      </div>
                      <div className="admin-input-group">
                          <Thermometer size={18} />
                          <input placeholder="Temp" className="bg-transparent text-xs outline-none w-full text-white placeholder-white/40" value={formData.temp} onChange={(e) => setFormData({...formData, temp: e.target.value})} />
                      </div>
                      <div className="admin-input-group">
                          <Footprints size={18} />
                          <input placeholder="Steps" className="bg-transparent text-xs outline-none w-full text-white placeholder-white/40" value={formData.steps} onChange={(e) => setFormData({...formData, steps: e.target.value})} />
                      </div>
                  </div>

                  <button type="submit" className="w-full py-6 bg-white text-zinc-950 font-black uppercase tracking-[0.4em] rounded-2xl hover:bg-teal-500 hover:text-white transition-all duration-500">
                    Transcribe Dispatch
                  </button>
               </form>
            </div>
          </section>
        )}

        {/* Dispatch Feed */}
        <main className="max-w-5xl mx-auto px-6 pb-60 w-full space-y-56">
          {logs.length === 0 ? (
            <div className="text-center py-40 backdrop-blur-md bg-white/5 rounded-[4rem] border border-white/10">
              <Navigation className="mx-auto mb-6 text-teal-400 animate-pulse" size={40} />
              <p className="text-white/40 font-black uppercase tracking-[0.4em] text-xs">Standing by for coordinates...</p>
            </div>
          ) : (
            logs.map((log, index) => (
              <article 
                key={log.id} 
                className="group animate-in fade-in slide-in-from-bottom-24 duration-1000 fill-mode-both"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex flex-col gap-10">
                  <div className="flex justify-between items-end border-b border-white/10 pb-8">
                    <div>
                      <span className="text-teal-400 font-black text-[10px] uppercase tracking-[0.4em] mb-2 block">{log.date} — {log.time}</span>
                      <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none group-hover:text-teal-400 transition-all duration-500 drop-shadow-lg">{log.location}</h2>
                    </div>
                    {isAdmin && (
                      <button onClick={() => deleteEntry(log.id)} className="p-4 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500 hover:text-white transition-all">
                        <Trash2 size={20} />
                      </button>
                    )}
                  </div>

                  {log.imageUrl && (
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[3.5rem] shadow-3xl group/img border border-white/10">
                      <img 
                        src={log.imageUrl} 
                        alt={log.location} 
                        className="w-full h-full object-cover grayscale group-hover/img:grayscale-0 group-hover/img:scale-105 transition-all duration-[1.5s]" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent"></div>
                      <div className="absolute bottom-10 left-10">
                        <span className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-[10px] font-black uppercase tracking-widest">{log.mood || "Visual Record"}</span>
                      </div>
                    </div>
                  )}

                  <p className="text-2xl md:text-4xl text-white/80 font-medium tracking-tight leading-tight max-w-4xl drop-shadow-md">
                    "{log.content}"
                  </p>

                  <footer className="flex items-center gap-10 opacity-60 group-hover:opacity-100 transition-opacity">
                     <div className="flex items-center gap-3">
                        <Thermometer size={16} className="text-teal-400"/>
                        <span className="text-xs font-black uppercase tracking-widest">{log.temp || "20°C"}</span>
                     </div>
                     <div className="flex items-center gap-3">
                        <Footprints size={16} className="text-teal-400"/>
                        <span className="text-xs font-black uppercase tracking-widest">{log.steps || "0"} KM</span>
                     </div>
                  </footer>
                </div>
              </article>
            ))
          )}
        </main>

        <Footer />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes subtle-zoom {
          0% { transform: scale(1.05); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1.05); }
        }
        .animate-subtle-zoom {
          animation: subtle-zoom 20s ease-in-out infinite;
        }
        .form-input-style {
          background: rgba(255,255,255,0.05);
          padding: 1.25rem 1.75rem;
          border-radius: 1.5rem;
          border: 1px solid rgba(255,255,255,0.1);
          outline: none;
          color: white;
          font-weight: 500;
          transition: all 0.4s;
        }
        .form-input-style:focus {
          background: rgba(255,255,255,0.1);
          border-color: #2dd4bf;
        }
        .admin-input-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(255,255,255,0.05);
          padding: 1rem 1.25rem;
          border-radius: 1.25rem;
          color: #2dd4bf;
          border: 1px solid rgba(255,255,255,0.1);
        }
      `}} />
    </div>
  );
}