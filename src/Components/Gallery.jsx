import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, Plus, Trash2, MapPin, Download, Share2, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import Footer from "./Common/Footer";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newImage, setNewImage] = useState({ title: "", location: "", category: "Coastal", file: null, preview: "" });
  const [isDragging, setIsDragging] = useState(false);
  const [filter, setFilter] = useState("all");
  const fileInputRef = useRef(null);

  // 🎨 COLOR THEME UPDATES (Teal & Slate)
  const bgTheme = "bg-[#FDFCFB] dark:bg-[#2e303e]";
  const accentColor = "teal-500";
  const accentGradient = "from-teal-500 to-teal-600";

  useEffect(() => {
    const saved = localStorage.getItem("vibelio_travel_archive");
    if (saved) setImages(JSON.parse(saved));
    else {
      setImages([
        { id: 1, url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", title: "Alpine Summit", location: "Dolomites, Italy", category: "Mountain", size: "lg:col-span-2 lg:row-span-2", likes: 124 },
        { id: 2, url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1", title: "Crystal Waters", location: "Banff, Canada", category: "Coastal", size: "lg:col-span-1 lg:row-span-1", likes: 89 },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("vibelio_travel_archive", JSON.stringify(images));
  }, [images]);

  // --- LOGIC FUNCTIONS (Keep original functionality) ---
  const handleFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => setNewImage({ ...newImage, file, preview: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleAddImage = (e) => {
    e.preventDefault();
    if (!newImage.preview || !newImage.title) return;
    const newItem = {
      id: Date.now(),
      url: newImage.preview,
      title: newImage.title,
      location: newImage.location,
      category: newImage.category,
      size: "lg:col-span-1 lg:row-span-1",
      likes: 0
    };
    setImages([newItem, ...images]);
    setShowAddModal(false);
    setNewImage({ title: "", location: "", category: "Coastal", file: null, preview: "" });
  };

  const removeImage = (id, e) => {
    e.stopPropagation();
    setImages(images.filter(img => img.id !== id));
  };

  const toggleLike = (id, e) => {
    e.stopPropagation();
    setImages(images.map(img => img.id === id ? { ...img, likes: img.likes + 1 } : img));
  };

  return (
    <div className={`min-h-screen ${bgTheme} transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        
        {/* Header - Updated to Teal */}
        <header className="mb-16 text-center">
          <h1 className="text-6xl md:text-8xl font-black text-[#2e303e] dark:text-white font-['Playfair_Display'] tracking-tighter mb-4">
            Earth <span className={`text-${accentColor} italic font-light`}>Fragments</span>
          </h1>
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={() => setShowAddModal(true)}
              className={`bg-gradient-to-r ${accentGradient} text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-lg`}
            >
              <Plus size={20} /> Add Memory
            </button>
          </div>
        </header>

        {/* Filters - Updated to Teal */}
        <div className="flex justify-center gap-4 mb-12">
          {["all", "Mountain", "Forest", "Coastal"].map(cat => (
            <button 
              key={cat} 
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold border transition-all ${filter === cat ? `bg-teal-500 text-white border-teal-500` : "bg-white dark:bg-white/5 dark:text-white border-slate-200 dark:border-white/10"}`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[300px]">
          {images.filter(img => filter === "all" || img.category === filter).map((img) => (
            <motion.div 
              key={img.id}
              layout
              onClick={() => setSelectedImage(img)}
              className={`group relative overflow-hidden rounded-[2rem] cursor-pointer shadow-xl ${img.size}`}
            >
              <img src={img.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={img.title}/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <div className="flex justify-between items-end text-white">
                  <div>
                    <p className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-1">{img.location}</p>
                    <h3 className="text-xl font-bold">{img.title}</h3>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={(e) => toggleLike(img.id, e)} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-teal-500 transition-colors"><Heart size={16}/></button>
                    <button onClick={(e) => removeImage(img.id, e)} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-red-500 transition-colors"><Trash2 size={16}/></button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- WORKABLE ADD FORM MODAL --- */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white dark:bg-[#3a3d4d] w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl overflow-hidden">
              <h2 className="text-3xl font-bold mb-6 dark:text-white">New Travel Fragment</h2>
              <form onSubmit={handleAddImage} className="space-y-4">
                <div 
                  className={`border-2 border-dashed rounded-3xl p-8 text-center transition-colors ${isDragging ? "border-teal-500 bg-teal-50" : "border-slate-200"}`}
                  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFile(e.dataTransfer.files[0]); }}
                  onClick={() => fileInputRef.current.click()}
                >
                  {newImage.preview ? (
                    <img src={newImage.preview} className="h-32 mx-auto rounded-xl shadow-md" alt="Preview"/>
                  ) : (
                    <div className="text-slate-400">
                      <Camera size={40} className="mx-auto mb-2 text-teal-500" />
                      <p>Drop image or click to upload</p>
                    </div>
                  )}
                  <input type="file" ref={fileInputRef} hidden onChange={(e) => handleFile(e.target.files[0])} accept="image/*" />
                </div>
                <input type="text" placeholder="Title" required className="w-full px-6 py-3 rounded-xl border border-slate-200 dark:bg-white/5 dark:text-white" value={newImage.title} onChange={(e) => setNewImage({...newImage, title: e.target.value})} />
                <input type="text" placeholder="Location" className="w-full px-6 py-3 rounded-xl border border-slate-200 dark:bg-white/5 dark:text-white" value={newImage.location} onChange={(e) => setNewImage({...newImage, location: e.target.value})} />
                <select className="w-full px-6 py-3 rounded-xl border border-slate-200 dark:bg-white/5 dark:text-white" value={newImage.category} onChange={(e) => setNewImage({...newImage, category: e.target.value})}>
                   <option value="Mountain">Mountain</option>
                   <option value="Forest">Forest</option>
                   <option value="Coastal">Coastal</option>
                </select>
                <button type="submit" className="w-full bg-teal-500 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-teal-600 transition-colors">Add to Gallery</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- WORKABLE LIGHTBOX --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[120] bg-black/95 flex items-center justify-center p-6 backdrop-blur-md">
            <button onClick={() => setSelectedImage(null)} className="absolute top-10 right-10 text-white hover:text-teal-500"><X size={40}/></button>
            <img src={selectedImage.url} className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl" alt={selectedImage.title} />
            <div className="absolute bottom-10 left-10 text-white">
               <h2 className="text-4xl font-bold">{selectedImage.title}</h2>
               <p className="text-teal-400 font-bold">{selectedImage.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}