import { useState, useEffect } from "react";

export default function MyStories({ navbarColor }) {
  const [stories, setStories] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [images, setImages] = useState([]);
  const [videoFile, setVideoFile] = useState(null);
  const [videoUrl, setVideoUrl] = useState("");

  // Load saved stories
  useEffect(() => {
    const saved = localStorage.getItem("stories");
    if (saved) setStories(JSON.parse(saved));
  }, []);

  // Save stories
  useEffect(() => {
    localStorage.setItem("stories", JSON.stringify(stories));
  }, [stories]);

  // Add story
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !desc) return;

    const newStory = {
      _id: Date.now().toString(),
      title,
      desc,
      images: images.map((img) => URL.createObjectURL(img)),
      video: videoFile ? URL.createObjectURL(videoFile) : videoUrl,
      isYoutube: !!videoUrl,
    };

    setStories([newStory, ...stories]);
    setTitle("");
    setDesc("");
    setImages([]);
    setVideoFile(null);
    setVideoUrl("");
  };

  // Delete entire story
  const handleDeleteStory = (id) => {
    const story = stories.find((s) => s._id === id);
    story?.images.forEach((img) => URL.revokeObjectURL(img));
    if (!story?.isYoutube && story?.video) URL.revokeObjectURL(story.video);
    setStories(stories.filter((s) => s._id !== id));
  };

  // Delete single image
  const handleDeleteImage = (storyId, imgIdx) => {
    const newStories = stories.map((s) => {
      if (s._id === storyId) {
        const updatedImages = [...s.images];
        updatedImages.splice(imgIdx, 1);
        return { ...s, images: updatedImages };
      }
      return s;
    });
    setStories(newStories);
  };

  // Delete video
  const handleDeleteVideo = (storyId) => {
    const newStories = stories.map((s) => {
      if (s._id === storyId) {
        if (!s.isYoutube && s.video) URL.revokeObjectURL(s.video);
        return { ...s, video: null, isYoutube: false };
      }
      return s;
    });
    setStories(newStories);
  };

  const handleImagesUpload = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setImages(files);
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    setVideoFile(file);
  };

  return (
    <div className={`min-h-screen py-6 px-3 sm:px-6 md:px-10 bg-gradient-to-br ${navbarColor}`}>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white">
        My Favorite Places ✈️
      </h1>

      {/* Add Story Form */}
      <div className="max-w-xl mx-auto p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 rounded-2xl shadow-lg mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-4 text-purple-700 dark:text-purple-400">Add New Story</h2>
          <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
            <input
              placeholder="Place / Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
            <textarea
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="border px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
              required
            />

            {/* Upload Images */}
            <label className="cursor-pointer bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white py-2 rounded-full text-center">
              📸 Upload Images (max 5)
              <input type="file" accept="image/*" multiple onChange={handleImagesUpload} className="hidden" />
            </label>
            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                {images.map((img, idx) => (
                  <img key={idx} src={URL.createObjectURL(img)} className="w-full h-28 sm:h-32 object-cover rounded-lg" />
                ))}
              </div>
            )}

            {/* Upload Video */}
            <label className="cursor-pointer bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-full text-center">
              🎥 Upload Video
              <input type="file" accept="video/*" onChange={handleVideoUpload} className="hidden" />
            </label>
            {videoFile && <video src={URL.createObjectURL(videoFile)} controls className="w-full mt-2 rounded-lg" />}

            {/* YouTube Link */}
            <input
              placeholder="YouTube link (optional)"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="border px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
            />

            <button type="submit" disabled={!title || !desc} className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white py-2 rounded-full mt-2 disabled:opacity-50">
              Add Story
            </button>
          </form>
        </div>
      </div>

      {/* Gallery */}
      {stories.length === 0 ? (
        <p className="text-center text-gray-500 mt-6">No favorite places yet. Add your stories! 🌟</p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {stories.map((story) => (
            <div key={story._id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <div className="flex justify-between items-center px-4 py-2">
                <h2 className="font-bold text-purple-700 dark:text-purple-400">{story.title}</h2>
                <button onClick={() => handleDeleteStory(story._id)} className="text-red-500 font-bold">🗑</button>
              </div>
              <p className="px-4 pb-2 text-gray-600 dark:text-gray-300">{story.desc}</p>

              {/* Images */}
              {story.images.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 p-2">
                  {story.images.map((img, idx) => (
                    <div key={idx} className="relative">
                      <img src={img} className="w-full h-28 sm:h-32 object-cover rounded-lg" />
                      <button
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full px-1"
                        onClick={() => handleDeleteImage(story._id, idx)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Video */}
              {story.video && (
                <div className="relative">
                  {story.isYoutube ? (
                    <iframe
                      src={story.video}
                      className="w-full h-48 mt-2 rounded-lg"
                      allowFullScreen
                      title="YouTube video"
                    />
                  ) : (
                    <video src={story.video} controls className="w-full mt-2 rounded-lg" />
                  )}
                  <button
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full px-1"
                    onClick={() => handleDeleteVideo(story._id)}
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}