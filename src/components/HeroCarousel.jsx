import { useState, useEffect } from "react";

export default function HeroCarousel({ images }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // 3 seconds per image
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full h-96 relative overflow-hidden ">
      {images.map((img, idx) => (
        <img
          key={idx}
          src={img}
          alt={`Hero ${idx}`}
          className={`absolute top-0 left-0 w-full h-96 object-contain transition-opacity duration-1000 ${
            idx === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
