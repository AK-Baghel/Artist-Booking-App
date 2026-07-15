import { useState } from "react";

interface ArtistGalleryProps {
  images: string[];
  name: string;
}

const ArtistGallery = ({ images, name }: ArtistGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-slate-700">
        <img
          src={selectedImage}
          alt={name}
          className="h-[450px] w-full object-cover"
        />
      </div>

      <div className="mt-4 flex gap-3">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`overflow-hidden rounded-lg border-2 ${
              selectedImage === image
                ? "border-violet-500"
                : "border-transparent"
            }`}
          >
            <img
              src={image}
              alt={`${name}-${index + 1}`}
              className="h-20 w-20 object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ArtistGallery;