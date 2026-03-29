import { motion, useAnimation, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { timeline, values, testimonials, team } from "../data/about.js";

export default function About() {
  const timelineRef = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(timelineRef, { once: true });

  useEffect(() => {
    if (isInView) controls.start({ height: "100%" });
  }, [isInView, controls]);

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden px-6 md:px-16 py-26 flex flex-col items-center">

      {/* Floating coffee beans */}
      <motion.div
        animate={{ y: ["0%", "-20%", "0%"], x: ["0%", "5%", "0%"], rotate: [0, 15, -15, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-16 h-16 bg-[url('/images/coffee-bean.png')] bg-contain bg-no-repeat top-20 left-10 opacity-10 pointer-events-none"
      />
      <motion.div
        animate={{ y: ["0%", "15%", "0%"], x: ["0%", "-5%", "0%"], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-20 h-20 bg-[url('/images/coffee-bean.png')] bg-contain bg-no-repeat bottom-40 right-16 opacity-10 pointer-events-none"
      />

      {/* Page Header */}
      <motion.h1
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-bold mb-12 text-amber-400 text-center"
      >
        Our Story
      </motion.h1>

      {/* Our Coffee */}
<motion.section
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
  className="relative w-full max-w-6xl h-[500px] mb-24 rounded-2xl overflow-hidden"
>
  {/* Background Image */}
  <img
    src="/images/our coffee.png"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Dark Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />

  {/* Content */}
  <div className="relative z-10 h-full flex flex-col justify-center max-w-lg p-8 md:p-12">
    <h2 className="text-4xl font-bold text-amber-400 mb-4">Our Coffee</h2>
    <p className="text-gray-300 mb-4">
At the heart of Elakich Café is a deep respect for Ethiopia’s coffee heritage. We carefully source our beans from trusted local farms, supporting sustainable and ethical practices while honoring generations of growers.
    </p>
    <p className="text-gray-300">
Each bean is selected for its unique character, then roasted and prepared with precision to bring out its full depth of flavor. Our menu blends classic espresso traditions with modern creativity — from bold, rich coffees to signature drinks and handcrafted desserts. Every cup is crafted with care, consistency, and attention to detail.
    </p>
  </div>
</motion.section>

      {/* Our Space */}
<motion.section
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
  className="relative w-full max-w-6xl h-[500px] mb-24 rounded-2xl overflow-hidden"
>
  {/* Background */}
  <img
    src="/images/Our Space.png"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Gradient opposite side */}
  <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/70 to-transparent" />

  {/* Content */}
  <div className="relative z-10 h-full flex justify-end items-center">
    <div className="max-w-lg p-8 md:p-12 text-right">
      <h2 className="text-4xl font-bold text-amber-400 mb-4">Our Space</h2>
      <p className="text-gray-300 mb-4">
        Elakich Café is designed to be more than just a place to drink coffee — it’s a space to slow down, connect, and enjoy the moment. Our atmosphere combines warmth, texture, and modern design to create an environment that feels both comfortable and inspiring.
      </p>
      <p className="text-gray-300">
        Whether you’re meeting friends, working quietly, or taking a break from your day, every detail is curated to make your experience effortless and memorable. From the ambiance to the service, everything is designed to leave a lasting impression.
      </p>
    </div>
  </div>
</motion.section>

      {/* Our Promise */}
<motion.section
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
  className="relative w-full max-w-6xl h-[500px] mb-24 rounded-2xl overflow-hidden"
>
  {/* Background */}
  <img
    src="/images/our-promise.png"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />

  {/* Content */}
  <div className="relative z-10 h-full flex flex-col justify-center max-w-lg p-8 md:p-12">
    <h2 className="text-4xl font-bold text-amber-400 mb-4">Our Promise</h2>
    <p className="text-gray-300 mb-4">
      We believe coffee is more than a drink — it’s a ritual, a connection, and a moment of pause. That’s why we focus on every detail, from sourcing and preparation to the way we welcome each guest.
    </p>
    <p className="text-gray-300">
      As we continue to grow, our mission remains the same: to craft exceptional coffee experiences that stay with you long after the last sip.
    </p>
  </div>
</motion.section>

      {/* VERTICAL TIMELINE */}
      <div ref={timelineRef} className="relative max-w-3xl w-full mb-16">
        <motion.div
          initial={{ height: 0 }}
          animate={controls}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gray-700 origin-top"
        />
        {timeline.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
            className={`relative w-full flex flex-col md:flex-row items-center mb-12 ${
              i % 2 === 0 ? "md:justify-start" : "md:justify-end"
            }`}
          >
            <div className="md:w-1/2 px-4 text-center md:text-left">
              {i % 2 === 0 && (
                <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-4 inline-block">
                  <span className="text-amber-400 font-bold text-lg">{item.year}</span>
                  <p className="text-gray-300 mt-2">{item.event}</p>
                </div>
              )}
            </div>

            {/* Timeline dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-amber-400 z-10"></div>

            <div className="md:w-1/2 px-4 text-center md:text-right">
              {i % 2 !== 0 && (
                <div className="bg-gray-900/40 border border-gray-800 rounded-xl p-4 inline-block">
                  <span className="text-amber-400 font-bold text-lg">{item.year}</span>
                  <p className="text-gray-300 mt-2">{item.event}</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* TEAM */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-5xl w-full mb-16"
      >
        <h2 className="text-3xl font-bold mb-8 text-amber-400 text-center">Meet the Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900/40 rounded-xl p-6 flex flex-col items-center text-center border border-gray-800"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover mb-4"
              />
              <h3 className="text-lg font-semibold text-amber-400">{member.name}</h3>
              <p className="text-gray-300">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* VALUES / MISSION */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-5xl w-full mb-16"
      >
        <h2 className="text-3xl font-bold mb-8 text-amber-400 text-center">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-gray-900/40 rounded-xl p-6 flex flex-col items-center text-center border border-gray-800"
            >
              <div className="text-4xl mb-3">{v.icon}</div>
              <h3 className="text-lg font-semibold text-amber-400">{v.title}</h3>
              <p className="text-gray-300 mt-2">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* TESTIMONIALS */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl w-full mb-16"
      >
        <h2 className="text-3xl font-bold mb-8 text-amber-400 text-center">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-900/40 rounded-xl p-6 border border-gray-800"
            >
              <p className="text-gray-300 italic">"{t.quote}"</p>
              <p className="text-amber-400 font-semibold mt-3">— {t.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CALL TO ACTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-amber-400 mb-6">Visit Us Today!</h2>
        <p className="text-gray-300 mb-6 max-w-xl mx-auto">
          Come enjoy premium coffee, pastries, and a cozy atmosphere in the heart of Addis Ababa.
        </p>
        <a
          href="/menu"
          className="bg-amber-400 text-black font-semibold px-6 py-3 rounded-full hover:bg-amber-300 transition"
        >
          See Our Menu
        </a>
      </motion.div>

      {/* Subtle background elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>

    </div>
  );
}