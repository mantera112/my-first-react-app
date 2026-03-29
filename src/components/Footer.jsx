import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaFacebookF, FaTwitter, FaRss, FaGooglePlusG, FaEllipsisH } from "react-icons/fa";

export default function Footer() {
  const ref = useRef(null);

  // Scroll-based animation for footer entrance
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);

  return (
    <motion.footer
      ref={ref}
      style={{ opacity, y }}
      className="bg-black text-white px-6 md:px-16 py-16 relative overflow-hidden"
    >
      {/* Background decorative glow */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>

      {/* TOP GRID */}
      <div className="grid md:grid-cols-5 gap-10">
        {/* LOGO */}
        <div>
          <h2 className="text-2xl font-bold tracking-widest">ELAKICH</h2>
          <p className="text-gray-400 mt-2 text-sm">Experience Coffee</p>
        </div>

        {/* MENU */}
        <div>
          <h3 className="text-sm tracking-widest text-gray-400 mb-4">MENU</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-amber-400 transition cursor-pointer">Coffee</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Desserts</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Specials</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-sm tracking-widest text-gray-400 mb-4">SERVICES</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-amber-400 transition cursor-pointer">Reservations</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Events</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Takeaway</li>
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="text-sm tracking-widest text-gray-400 mb-4">COMPANY</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-amber-400 transition cursor-pointer">About</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Contact</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Careers</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-sm tracking-widest text-gray-400 mb-4">STAY UPDATED</h3>
          <p className="text-gray-400 text-sm mb-4">
            Get updates on new blends and events.
          </p>
          <div className="flex items-center border border-gray-700 rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Your email"
              className="bg-transparent px-3 py-2 text-sm w-full outline-none placeholder-gray-500"
            />
            <button className="bg-amber-400 text-black px-4 py-2 text-sm font-semibold hover:bg-amber-300 transition">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-800 my-12"></div>

      {/* SOCIAL ICONS */}
      <div className="flex justify-center gap-6 mb-6">
        {[FaFacebookF, FaTwitter, FaRss, FaGooglePlusG, FaEllipsisH].map((Icon, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.2, rotate: [0, 10, -10, 0] }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-10 h-10 flex items-center justify-center border border-gray-600 rounded-full hover:border-amber-400 hover:text-amber-400 transition cursor-pointer"
          >
            <Icon size={14} />
          </motion.div>
        ))}
      </div>

      {/* COPYRIGHT */}


<p className="text-center text-gray-500 text-xs">
  © {new Date().getFullYear()} Elakich Café.{" "}
  <motion.a
    href="https://adisalem.netlify.app/"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{
      scale: 1.12,
      backgroundColor: "#f59e0b", // amber-500
      color: "#000",
      boxShadow: "0 4px 15px rgba(245, 158, 11, 0.5)",
    }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="cursor-pointer px-2 py-1 rounded transition-colors"
  >
    Mantera
  </motion.a>
</p>
    </motion.footer>
  );
}