import React, { useState, useEffect } from "react";
import { Trash2, Edit3, Plus } from "lucide-react";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// fix leaflet icon bug
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

export default function StoriesApp() {
  // =====================
  // STATE
  // =====================
  const [activeTab, setActiveTab] = useState("journal");

  const [stories, setStories] = useState([]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tempFile, setTempFile] = useState(null);

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [showFavorites, setShowFavorites] = useState(false);

  // =====================
  // LOAD / SAVE
  // =====================
  useEffect(() => {
    const saved = localStorage.getItem("stories_map_v1");
    if (saved) setStories(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("stories_map_v1", JSON.stringify(stories));
  }, [stories]);

  // =====================
  // FILE
  // =====================
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setTempFile(file);
  };

  // =====================
  // SUBMIT
  // =====================
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !desc) return;

    if (editingId) {
      setStories(prev =>
        prev.map(s =>
          s.id === editingId ? { ...s, title, desc } : s
        )
      );

      setEditingId(null);
      setTitle("");
      setDesc("");
      return;
    }

    if (!tempFile) return alert("Select media first");

    const reader = new FileReader();
    reader.readAsDataURL(tempFile);

    reader.onloadend = () => {
      const newStory = {
        id: Date.now().toString(),
        title,
        desc,
        mediaUrl: reader.result,
        mediaType: tempFile.type.startsWith("video") ? "video" : "image",

        createdAt: new Date().toLocaleDateString(),
        isFavorite: false,
        linkedToGallery: true,

        // 📍 MAP DATA (default Kathmandu scatter)
        lat: 27.7172 + Math.random() * 0.02,
        lng: 85.324 + Math.random() * 0.02
      };

      setStories(prev => [newStory, ...prev]);

      setTitle("");
      setDesc("");
      setTempFile(null);
    };
  };

  // =====================
  // ACTIONS
  // =====================
  const deleteStory = (id) => {
    setStories(prev => prev.filter(s => s.id !== id));
  };

  const toggleFavorite = (id) => {
    setStories(prev =>
      prev.map(s =>
        s.id === id ? { ...s, isFavorite: !s.isFavorite } : s
      )
    );
  };

  // =====================
  // FILTER
  // =====================
  const filteredStories = stories
    .filter(s =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.desc.toLowerCase().includes(search.toLowerCase())
    )
    .filter(s => (showFavorites ? s.isFavorite : true));

  // =====================
  // UI
  // =====================
  return (
    <div className="min-h-screen relative overflow-hidden text-white font-sans">

      {/* 🌌 ANIMATED BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110 animate-slowZoom"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      />

      {/* 🌑 OVERLAY */}
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10">

        {/* NAV */}
        <nav className="flex justify-between px-10 py-5 border-b border-white/10 bg-black/30 backdrop-blur">
          <h1 className="text-teal-400 text-xs uppercase tracking-[0.4em]">
            Vibelio Vault
          </h1>

          <div className="flex gap-6 text-xs uppercase">
            <button onClick={() => setActiveTab("journal")}>Journal</button>
            <button onClick={() => setActiveTab("gallery")}>Gallery</button>
            <button onClick={() => setActiveTab("map")}>Map</button>
          </div>
        </nav>

        {/* ================= JOURNAL ================= */}
        {activeTab === "journal" && (
          <div className="flex">

            {/* FORM */}
            <aside className="w-[360px] p-8 border-r border-white/10 bg-black/30 backdrop-blur-xl">

              <h1 className="text-3xl italic text-teal-400 mb-6">
                Write_
              </h1>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full bg-transparent border-b border-white/20 py-2 text-xs mb-4"
              />

              <button
                onClick={() => setShowFavorites(!showFavorites)}
                className="text-xs text-yellow-400 mb-6"
              >
                {showFavorites ? "Show All" : "Favorites"}
              </button>

              <form onSubmit={handleSubmit} className="space-y-4">

                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Title"
                  className="w-full bg-transparent border-b border-white/20 py-2 text-xs"
                />

                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Story..."
                  className="w-full bg-transparent border-b border-white/20 py-2 h-24 text-sm"
                />

                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <Plus size={14} />
                  Add Media
                  <input type="file" hidden onChange={handleFileChange} />
                </label>

                <button className="w-full py-3 bg-teal-600 text-xs uppercase">
                  Save
                </button>

              </form>
            </aside>

            {/* STORIES */}
            <section className="flex-1 p-10 space-y-16">

              {filteredStories.map(story => (
                <article key={story.id} className="max-w-3xl mx-auto">

                  <div className="relative border border-white/10">

                    {story.mediaType === "video" ? (
                      <video src={story.mediaUrl} controls className="w-full" />
                    ) : (
                      <img src={story.mediaUrl} className="w-full" />
                    )}

                    <div className="absolute top-3 right-3 flex gap-2">

                      <button
                        onClick={() => toggleFavorite(story.id)}
                        className="w-8 h-8 bg-black text-yellow-400"
                      >
                        ★
                      </button>

                      <button
                        onClick={() => deleteStory(story.id)}
                        className="w-8 h-8 bg-white text-red-500"
                      >
                        <Trash2 size={12} />
                      </button>

                    </div>

                  </div>

                  <p className="text-xl italic mt-4 text-zinc-300">
                    "{story.desc}"
                  </p>

                </article>
              ))}

            </section>
          </div>
        )}

        {/* ================= GALLERY ================= */}
        {activeTab === "gallery" && (
          <div className="p-10 grid grid-cols-3 gap-6">
            {stories.filter(s => s.linkedToGallery).map(s => (
              <div key={s.id} className="border border-white/10">
                <img src={s.mediaUrl} className="w-full h-64 object-cover" />
                <p className="p-2 text-xs">{s.title}</p>
              </div>
            ))}
          </div>
        )}

        {/* ================= MAP ================= */}
        {activeTab === "map" && (
          <div className="h-screen w-full pt-20">

            <MapContainer
              center={[27.7172, 85.324]}
              zoom={12}
              className="h-full w-full"
            >

              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {stories.map(story => (
                <Marker
                  key={story.id}
                  position={[story.lat, story.lng]}
                >
                  <Popup>
                    <div className="w-40">
                      <img
                        src={story.mediaUrl}
                        className="w-full h-20 object-cover"
                      />
                      <p className="text-xs font-bold mt-1">
                        {story.title}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}

            </MapContainer>

          </div>
        )}

      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes slowZoom {
          0% { transform: scale(1.1); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1.1); }
        }

        .animate-slowZoom {
          animation: slowZoom 25s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
}