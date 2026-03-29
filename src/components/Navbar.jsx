import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [open, setOpen] = useState(false);

  // swipe detection
  const startX = useRef(0);
  const [hovered, setHovered] = useState(null);

  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = e.changedTouches[0].clientX - startX.current;

    // swipe right → close
    if (diff > 80) {
      setOpen(false);
    }
  };

  const background = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0,0,0,0)", "rgba(0,0,0,0.85)"]
  );

  const height = useTransform(scrollY, [0, 100], [80, 60]);

  return (
    <>
      <motion.nav
        style={{
          backgroundColor: background,
          height,
          backdropFilter: "blur(12px)",
        }}
        className="fixed top-0 left-0 w-full z-50 flex items-center px-4 md:px-10"
      >
        <div className="flex justify-between items-center w-full">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center">
              <img
                src="/logo.png"
                alt="Elakich Café"
                className="
                  h-10 w-10 sm:h-12 sm:w-12
                  rounded-full 
                  object-cover 
                  border-2 border-amber-400 
                  shadow-md
                  transition-all duration-300
                  hover:scale-110 hover:shadow-amber-400/40
                "
              />
            </div>

            <span className="text-sm sm:text-lg font-bold tracking-widest hidden sm:block">
              ELAKICH
            </span>
          </Link>

          {/* DESKTOP LINKS */}
<div className="hidden md:flex gap-8 text-sm tracking-wide relative">

  {["Home", "Menu", "About", "Gallery", "Contact"].map((item, i) => (
    <Link
      key={i}
      to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
      onMouseEnter={(e) => setHovered(e.currentTarget)}
      onMouseLeave={() => setHovered(null)}
      className="relative text-gray-300 hover:text-white transition px-1"
    >
      {item}
    </Link>
  ))}

  {/* 🔥 SINGLE MOVING UNDERLINE */}
  <motion.div
    className="absolute bottom-0 h-[2px] bg-amber-400"
    animate={{
      width: hovered ? hovered.offsetWidth : 0,
      x: hovered
        ? hovered.offsetLeft
        : 0,
      opacity: hovered ? 1 : 0,
    }}
    transition={{ type: "spring", stiffness: 300, damping: 30 }}
  />

</div>

          {/* CTA */}
          <Link
            to="/reservation"
            className="hidden md:block bg-amber-400 text-black px-4 md:px-5 py-2 rounded-md text-xs md:text-sm font-semibold hover:bg-amber-300 transition"
          >
            Reserve
          </Link>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      {open && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed top-0 right-0 w-3/4 sm:w-2/3 h-full bg-black/95 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-8 text-lg"
        >
          {["Home", "Menu", "About", "Gallery", "Contact"].map((item, i) => (
            <Link
              key={i}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-amber-400 transition text-base sm:text-lg"
            >
              {item}
            </Link>
          ))}

          <Link
            to="/reservation"
            onClick={() => setOpen(false)}
            className="mt-6 bg-amber-400 text-black px-6 py-3 rounded-md font-semibold text-sm sm:text-base"
          >
            Reserve
          </Link>
        </motion.div>
      )}
    </>
  );
}