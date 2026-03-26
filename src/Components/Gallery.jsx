export default function Gallery() {

  const images = [
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d"
  ];

  return (
    <div className="max-w-6xl mx-auto p-10">

      <h1 className="text-3xl font-bold mb-6">Gallery</h1>

      <div className="grid md:grid-cols-2 gap-6">

        {images.map((img, index) => (
          <img key={index} src={img} className="rounded-lg shadow-md"/>
        ))}

      </div>

    </div>
  );
}