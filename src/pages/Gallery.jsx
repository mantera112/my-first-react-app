import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { images } from "../data/gallery.js";

export default function Gallery() {
  const [selectedImageId, setSelectedImageId] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const startXRef = useRef(0);

  // ✅ Responsive detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);



// ✅ Categories (stable + clean)
const categories = ["All", ...Array.from(new Set(images.map(img => img.category.trim())))];

// ✅ Filtered images (strict match)
const filteredImages = images.filter((img) => {
  if (activeCategory === "All") return true;
  return img.category.trim() === activeCategory;
});


  // ✅ Reset preview when filter changes
  useEffect(() => {
    setSelectedImageId(null);
  }, [activeCategory]);

  // ✅ Selected image logic
  const currentIndex = filteredImages.findIndex(
    (img) => img.src === selectedImageId
  );

  const selectedImage =
    currentIndex !== -1 ? filteredImages[currentIndex] : null;

  // ✅ Navigation SAFE
  const goNext = () => {
    if (filteredImages.length === 0) return;
    const next = (currentIndex + 1) % filteredImages.length;
    setSelectedImageId(filteredImages[next].src);
  };

  const goPrev = () => {
    if (filteredImages.length === 0) return;
    const prev =
      (currentIndex - 1 + filteredImages.length) %
      filteredImages.length;
    setSelectedImageId(filteredImages[prev].src);
  };

  // ✅ Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (!selectedImage) return;
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "Escape") setSelectedImageId(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedImage, currentIndex]);

  // ✅ Swipe support
  const handleTouchStart = (e) => {
    startXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - startXRef.current;
    if (Math.abs(diff) > 50) {
      diff < 0 ? goNext() : goPrev();
    }
  };

  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-16 py-26">

      {/* HEADER */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold mb-12 text-amber-400 text-center"
      >
        Experience
      </motion.h1>

      {/* FILTERS */}
      <div className="flex justify-center flex-wrap gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm border transition ${
              activeCategory === cat
                ? "bg-amber-400 text-black border-amber-400"
                : "border-gray-700 text-gray-300 hover:border-amber-400 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 📱 MOBILE → MASONRY */}
      {isMobile ? (
<div
  key={activeCategory}
  className="columns-2 gap-8 space-y-4"
>
  {filteredImages.map((img) => (
    <motion.img
      key={img.src}
      src={img.src}
      onClick={() => setSelectedImageId(img.src)}
      className="w-full mb-4 rounded-xl object-cover cursor-pointer"
    />
  ))}
</div>
      ) : (
        /* 💻 DESKTOP GRID */
        <motion.div key={activeCategory} className="grid md:grid-cols-3 gap-15">
          <AnimatePresence mode="wait">
            {filteredImages.map((img) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer"
                onClick={() => setSelectedImageId(img.src)}
              >
                <img
                  src={img.src}
                  className="h-64 w-full object-cover rounded-xl"
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* 🔥 LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.img
              key={selectedImage.src}
              src={selectedImage.src}
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl"
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ duration: 0.3 }}
            />

            {/* CLOSE */}
            <button
              onClick={() => setSelectedImageId(null)}
              className="absolute top-6 right-6 text-white text-3xl font-bold"
            >
              ✕
            </button>

            {/* PREV */}
            <button
              onClick={goPrev}
              className="absolute left-6 text-white text-4xl"
            >
              ‹
            </button>

            {/* NEXT */}
            <button
              onClick={goNext}
              className="absolute right-6 text-white text-4xl"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🔁 SCROLL STRIP */}
      <div className="overflow-hidden mt-16">
        <motion.div
          className="flex gap-4 w-max cursor-pointer"
          animate={{ x: isPaused ? undefined : ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 100, ease: "linear" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {[...images, ...images].map((img, i) => (
            <motion.img
              key={i}
              src={img.src}
              className="h-32 w-auto object-cover rounded-lg shadow-md"
              whileHover={{ scale: 1.08 }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}