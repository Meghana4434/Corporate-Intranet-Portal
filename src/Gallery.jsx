import { useState } from "react";

function Gallery() {
  const [search, setSearch] = useState("");

  const [images, setImages] = useState([
    {
      id: 1,
      url: "https://picsum.photos/300/200?1",
      title: "Annual Company Meeting",
      date: "10 May 2026",
      likes: 15,
    },
    {
      id: 2,
      url: "https://picsum.photos/300/200?2",
      title: "Team Building Event",
      date: "15 May 2026",
      likes: 22,
    },
    {
      id: 3,
      url: "https://picsum.photos/300/200?3",
      title: "Corporate Workshop",
      date: "20 May 2026",
      likes: 18,
    },
    {
      id: 4,
      url: "https://picsum.photos/300/200?4",
      title: "Employee Celebration",
      date: "25 May 2026",
      likes: 30,
    },
    {
      id: 5,
      url: "https://picsum.photos/300/200?5",
      title: "Innovation Summit",
      date: "28 May 2026",
      likes: 25,
    },
    {
      id: 6,
      url: "https://picsum.photos/300/200?6",
      title: "Leadership Conference",
      date: "30 May 2026",
      likes: 20,
    },
  ]);

  const handleLike = (id) => {
    setImages(
      images.map((image) =>
        image.id === id
          ? { ...image, likes: image.likes + 1 }
          : image
      )
    );
  };

  const filteredImages = images.filter((image) =>
    image.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-2">
        Company Gallery
      </h1>

      <p className="text-gray-600 mb-6">
        Explore company events and activities.
      </p>

      <input
        type="text"
        placeholder="🔍 Search Events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-96 p-3 border rounded-lg mb-8"
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((image) => (
          <div
            key={image.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">
                {image.title}
              </h3>

              <p className="text-gray-500 text-sm mt-1">
                📅 {image.date}
              </p>

              <p className="text-red-500 mt-2">
                ❤️ {image.likes} Likes
              </p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleLike(image.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
                >
                  ❤️ Like
                </button>

                <a
                  href={image.url}
                  download
                  className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600"
                >
                  ⬇️ Download
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;