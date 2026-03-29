import { useEffect, useState, useRef  } from "react";

import { motion, useScroll, useTransform, AnimatePresence, animate, useMotionValue } from "framer-motion";

import { Link } from "react-router-dom";

  



const slides = [

  {

    background: "/images/sign.png",

    foreground: "/images/sign.png",

    title: "Welcome to Elakich Café",

    subtitle: "A place to savor every sip",

  },

  {

    background: "/images/chairs.png",

    foreground: "/images/chairs.png",

    title: "Cozy Atmosphere",

    subtitle: "Comfort and style in every corner",

  },

  {

    background: "/images/coffee-cup.png",

    foreground: "/images/coffee-cup.png",

    title: "Crafted with Love",

    subtitle: "Handmade drinks, perfect every time",

  },

  {

    background: "/images/relax.png",

    foreground: "/images/relax.png",

    title: "Welcome to Elakich Café",

    subtitle: "A place to savor every sip",

  },

  {

    background: "/images/mom.png",

    foreground: "/images/mom.png",

    title: "Cozy Atmosphere",

    subtitle: "Comfort and style in every corner",

  },

  {

    background: "/images/prodactivity.png",

    foreground: "/images/prodactivity.png",

    title: "Crafted with Love",

    subtitle: "Handmade drinks, perfect every time",

  },

  {

    background: "/images/dessert.png",

    foreground: "/images/dessert.png",

    title: "Signature Drinks & Desserts",

    subtitle: "Taste the artistry",

  },

  {

    background: "/images/people.png",

    foreground: "/images/people.png",

    title: "Join Our Community",

    subtitle: "Moments shared, memories made",

  },

];





export default function CinematicGallery() {

const CARD_WIDTH = 260;

const GAP = 40;

const TOTAL_WIDTH = CARD_WIDTH + GAP;



const loopedSlides = [...slides, ...slides, ...slides];

const middleIndex  = slides.length;



const [galleryIndex, setGalleryIndex] = useState(middleIndex );

const x = useMotionValue(-middleIndex  * TOTAL_WIDTH);



const isInteracting = useRef(false);

const containerRef = useRef(null);



// 👉 Start from middle (so we can scroll both ways)

useEffect(() => {

  setGalleryIndex(middleIndex);

  x.set(-middleIndex * TOTAL_WIDTH);

}, []);



// 👉 Auto slide (pause on hover/drag)

useEffect(() => {

  const interval = setInterval(() => {

    if (!isInteracting.current) {

      setGalleryIndex((prev) => prev + 1);

    }

  }, 2800);



  return () => clearInterval(interval);

}, []);


  // 1. 👉 Updated Infinite Correction (using x.set for instant sync)
useEffect(() => {
  // If we've scrolled past the second set, jump back to the middle set
  if (galleryIndex >= slides.length * 2) {
    const jumpIndex = galleryIndex - slides.length;
    setGalleryIndex(jumpIndex);
    x.set(-jumpIndex * TOTAL_WIDTH);
  }

  // If we've scrolled before the middle set, jump ahead to the second set
  if (galleryIndex < slides.length) {
    const jumpIndex = galleryIndex + slides.length;
    setGalleryIndex(jumpIndex);
    x.set(-jumpIndex * TOTAL_WIDTH);
  }
}, [galleryIndex, slides.length, TOTAL_WIDTH, x]);

// 2. 👉 Smooth Snapping Animation
useEffect(() => {
  animate(x, -galleryIndex * TOTAL_WIDTH, {
    type: "spring",
    stiffness: 180,
    damping: 24, // Increased damping slightly for a smoother "settle"
    mass: 0.6,
  });
}, [galleryIndex, TOTAL_WIDTH, x]);



const { scrollY, scrollYProgress: globalProgress } = useScroll();





  const random = (min, max) => Math.random() * (max - min) + min;



  const videoScale = useTransform(scrollY, [0, 400], [1, 1.15]);

  const overlayOpacity = useTransform(scrollY, [0, 300], [0.55, 0.8]);



const [wisps] = useState(() =>

  Array.from({ length: 2 }, () => ({

    left: `${random(10, 80)}%`,

    width: random(18, 26),

    height: random(35, 45),

    blur: random(10, 25),

    opacity: random(0.04, 0.12),

    duration: random(8, 12),

    yOffset: random(120, 200), // ✅ store number only

  }))

  );



    const testimonials = [

    {

      quote: "Best coffee spot in Addis. The vibe is unmatched.",

      name: "Mekdes H.",

      role: "Coffee Lover",

      image: "/images/user1.png",

    },

    {

      quote: "Every visit feels like a mini escape. Exceptional taste!",

      name: "Daniel K.",

      role: "Regular Guest",

      image: "/images/user2.png",

    },

    {

      quote: "The ambiance alone keeps me coming back. Coffee is perfection.",

      name: "Sara T.",

      role: "Designer",

      image: "/images/user3.png",

    },

  ];





    const [index, setIndex] = useState(0);



  useEffect(() => {

    const interval = setInterval(() => {

      setIndex((prev) => (prev + 1) % testimonials.length);

    }, 3200);

    return () => clearInterval(interval);

  }, []);



  const prevSlide = () => {

    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  };



  const nextSlide = () => {

    setIndex((prev) => (prev + 1) % testimonials.length);

  };

  return (

    <div className="bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden">



      {/* ================= HERO ================= */}

      <section className="relative min-h-[90vh] md:h-screen flex items-center justify-center text-center px-4 sm:px-6 mt-16 md:mt-20 overflow-hidden">

        <motion.video

          autoPlay

          loop

          muted

          playsInline

          preload="auto"

          className="absolute inset-0 w-full h-full object-cover"

          style={{ scale: videoScale }}

        >

          <source src="/video/coffee.mp4" type="video/mp4" />

        </motion.video>



        <motion.div

          style={{ opacity: overlayOpacity }}

          className="absolute inset-0 bg-black"

        />



        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>



        <div className="relative z-10 max-w-xl sm:max-w-2xl">

<motion.h1

  initial={{ opacity: 0, y: 40 }}

  animate={{ opacity: 1, y: 0 }}

  transition={{ duration: 1 }}

  className="text-4xl sm:text-5xl md:text-6xl lg:text-9xl font-extrabold leading-tight"

>

  <span className="font-[Playfair_Display] italic text-amber-400 block">

    Coffee.

  </span>

  <span className="text-amber-400 text-lg sm:text-xl md:text-1xl font-semibold block mt-1">

    Fuel your day. Savor the craft.

  </span>

  <span className="text-white text-lg sm:text-2xl md:text-2xl font-medium block mt-1">

    Welcome to your new favorite escape.

  </span>

</motion.h1>



          <motion.div

            initial={{ opacity: 0 }}

            animate={{ opacity: 1 }}

            transition={{ delay: 0.8 }}

            className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"

          >

            <Link to="/menu" className="relative group w-50 sm:w-auto">

              <span className="absolute inset-0 rounded-full bg-amber-400 blur-md opacity-60 group-hover:opacity-100 transition duration-300"></span>

              <span className="relative block bg-amber-400 text-black px-7 py-3 rounded-full font-semibold text-sm sm:text-base tracking-wide shadow-lg transition-all duration-300 group-hover:scale-105 group-active:scale-95">

                View Menu

              </span>

            </Link>



            <Link to="/reservation" className="group w-30 sm:w-auto">

              <span className="block px-7 py-3 rounded-full border border-gray-500 text-gray-300 text-sm sm:text-base font-semibold backdrop-blur-md bg-white/5 transition-all duration-300

                  group-hover:border-amber-400

                  group-hover:text-amber-400

                  group-hover:bg-white/10

                  group-hover:scale-105

                  group-active:scale-95"

              >

                Reserve

              </span>

            </Link>

          </motion.div>

        </div>



        {wisps.map((wisp, idx) => (

          <motion.div

            key={idx}

            className="absolute bg-white rounded-full"

            style={{

              left: wisp.left,

              width: `${wisp.width}px`,

              height: `${wisp.height}px`,

              filter: `blur(${wisp.blur}px)`,

              opacity: wisp.opacity,

              y: wisp.yTransform,

            }}

            animate={{ opacity: [wisp.opacity, wisp.opacity * 2, 0] }}

            transition={{ duration: wisp.duration, repeat: Infinity, ease: "easeOut" }}

          />

        ))}

      </section>



      {/* ================= SIGNATURE EXPERIENCE ================= */}

      <section className="relative bg-gray-900 text-white py-20 sm:py-28 px-4 sm:px-6 md:px-10 overflow-hidden">

        <div className="max-w-6xl mx-auto relative z-10 text-center">

          <motion.h2

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.8 }}

            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6"

          >

            Signature Experience

          </motion.h2>



          <motion.p

            initial={{ opacity: 0 }}

            whileInView={{ opacity: 1 }}

            transition={{ delay: 0.2, duration: 0.8 }}

            className="text-gray-400 text-base sm:text-lg md:text-xl mb-12"

          >

            Where passion meets the cup, and every visit feels exceptional. From expertly roasted beans to carefully poured drinks, every detail matters. Come for the coffee, stay for the experience.

          </motion.p>



<div className="

  flex md:grid 

  md:grid-cols-3 

  gap-6 

  overflow-x-auto md:overflow-visible 

  no-scrollbar

  snap-x snap-mandatory

">

  {[

    { 

      title: "Award-Winning Beans", 

      desc: "Carefully sourced and roasted for maximum flavor.", 

      bg: "/images/Award.png" 

    },

    { 

      title: "Curated Atmosphere", 

      desc: "Comfortable corners and ambient lighting for every mood.", 

      bg: "/images/Curated.png" 

    },

    { 

      title: "Memorable Moments", 

      desc: "Every detail designed for a unique experience.", 

      bg: "/images/Memorable.png" 

    },

  ].map((item, idx) => (

    <motion.div

      key={idx}

      initial={{ opacity: 0, y: 30 }}

      whileInView={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.6, delay: idx * 0.1 }}

      whileHover={{ scale: 1.03 }}

      className="

  relative 

  rounded-xl 

  overflow-hidden 

  cursor-pointer 

  shadow-lg 

  flex-shrink-0 

  snap-center

  w-[75%] sm:w-[60%] md:w-auto

  h-[240px] sm:h-[280px] md:h-[320px]

"

    >

      {/* Background Image */}

      <div

        className="absolute inset-0 bg-cover bg-center"

        style={{ backgroundImage: `url(${item.bg})`, zIndex: 0 }}

      />

      

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/50 z-10 transition-opacity duration-300 hover:bg-black/40"></div>

      

      {/* Content */}

      <div className="relative z-20 flex flex-col items-center justify-center text-center p-4 sm:p-10 md:p-8">

<h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-5">

  {item.title}

</h3>



<p className="text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed">

  {item.desc}

</p>

      </div>

    </motion.div>

  ))}

</div>

        </div>

      </section>



      {/* ================= FEATURED MENU ================= */}

      <section className="relative bg-black text-white py-20 sm:py-28 px-4 sm:px-6 md:px-10 overflow-hidden">

        <div className="max-w-6xl mx-auto relative z-10 text-center">

          <motion.h2

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.8 }}

            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6"

          >

            Featured Menu

          </motion.h2>

          <motion.p

            initial={{ opacity: 0 }}

            whileInView={{ opacity: 1 }}

            transition={{ delay: 0.2, duration: 0.8 }}

            className="text-gray-400 text-base sm:text-lg md:text-xl mb-12"

          >

            A taste of our most-loved items, ready to savor. Bold flavors, perfect textures, and every dish designed to delight. Enjoy them at fair prices, and discover why they’re among the city’s most celebrated favorites.

          </motion.p>



          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

            {[

              { img: "/images/Latte.jfif", name: "Caramel Latte", price: "80 ETB" },

              { img: "/images/cappuccino.jfif", name: "Classic Cappuccino", price: "60 ETB" },

              { img: "/images/chocolate-cake.jfif", name: "Chocolate Cake", price: "100 ETB" },

            ].map((item, idx) => (

              <motion.div

                key={idx}

                className="bg-gray-800/40 rounded-xl p-4 sm:p-6 flex flex-col items-center text-center cursor-pointer overflow-hidden"

                initial={{ opacity: 0, y: 30 }}

                whileInView={{ opacity: 1, y: 0 }}

                transition={{ duration: 0.6, delay: idx * 0.1 }}

                whileHover={{ scale: 1.05, boxShadow: "0 15px 25px rgba(255,191,64,0.25)" }}

              >

                <img src={item.img} alt={item.name} className="w-full h-48 object-cover rounded-xl mb-4" />

                <h3 className="text-xl sm:text-2xl font-bold mb-1">{item.name}</h3>

                <p className="text-gray-300 font-semibold">{item.price}</p>

              </motion.div>

            ))}

          </div>



          <div className="mt-12">

            <Link

              to="/menu"

              className="inline-block border border-amber-400 text-amber-400 px-8 py-3 rounded-md font-semibold hover:bg-amber-400 hover:text-black transition"

            >

              View Full Menu →

            </Link>

          </div>

        </div>

      </section>



      {/* ================= WHY CHOOSE US ================= */}

      <section className="relative bg-gray-900 text-white py-20 sm:py-28 px-4 sm:px-6 md:px-10 overflow-hidden">

        <div className="max-w-6xl mx-auto relative z-10 text-center">

          <motion.h2

            initial={{ opacity: 0, y: 20 }}

            whileInView={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.8 }}

            className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6"

          >

            Why Choose Us !

          </motion.h2>

          <motion.p

            initial={{ opacity: 0 }}

            whileInView={{ opacity: 1 }}

            transition={{ delay: 0.2, duration: 0.8 }}

            className="text-gray-400 text-base sm:text-lg md:text-xl mb-12"

          >

            Every detail is intentional, from the carefully sourced beans to the ambiance of our space. Designed to awaken your senses, delight your taste buds, and make every coffee moment unforgettable.

          </motion.p>



          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

            {[

              {

                icon: "🛋️",

                title: "A Space Designed to Slow Time",

                desc: "Comfortable nooks, ambient lighting, and thoughtful design make every visit a moment to savor.",

              },

              {

                icon: "☕",

                title: "Beans That Speak for Themselves",

                desc: "Sourced from award-winning farms, roasted to perfection, every sip tells a story.",

              },

              {

                icon: "✨",

                title: "Moments You’ll Remember",

                desc: "From first sip to last laugh, every interaction is curated to feel memorable and personal.",

              },

            ].map((item, idx) => (

              <motion.div

                key={idx}

                initial={{ opacity: 0, y: 30 }}

                whileInView={{ opacity: 1, y: 0 }}

                transition={{ duration: 0.6, delay: idx * 0.1 }}

                whileHover={{ scale: 1.05, boxShadow: "0 15px 25px rgba(255,191,64,0.25)" }}

                className="bg-gray-800/40 rounded-xl p-6 sm:p-8 flex flex-col items-center text-center relative cursor-pointer overflow-hidden"

              >

                <span className="text-4xl mb-4">{item.icon}</span>

                <h3 className="text-xl sm:text-2xl font-bold mb-2">{item.title}</h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{item.desc}</p>

              </motion.div>

            ))}

          </div>



          <div className="mt-12">

            <Link

              to="/about"

              className="inline-block border border-amber-400 text-amber-400 px-8 py-3 rounded-md font-semibold hover:bg-amber-400 hover:text-black transition"

            >

              Discover Our Story →

            </Link>

          </div>

        </div>

      </section>



      {/* ================= GALLERY / ATMOSPHERE ================= */}

    <section className="min-h-screen bg-[#000000] flex flex-col items-center justify-center overflow-hidden px-4">



      {/* Header */}

      <div className="text-center mb-10">

        <h2 className="text-3xl md:text-4xl font-semibold text-[#a8a4a4]">

          My Visual Diary

        </h2>

        <p className="text-gray-500 mt-2">

          Stories through moments and images

        </p>

      </div>



      {/* Carousel */}

      <div className="relative w-full max-w-5xl overflow-hidden">

<motion.div

  ref={containerRef}

  className="flex cursor-grab active:cursor-grabbing"

  style={{ x }}

  drag="x"

  dragElastic={0.06}

  dragMomentum={true}

  dragTransition={{ bounceStiffness: 260, bounceDamping: 25 }}



  onMouseEnter={() => (isInteracting.current = true)}

  onMouseLeave={() => (isInteracting.current = false)}



  onDragStart={() => (isInteracting.current = true)}

  onDragEnd={(e, info) => {

    isInteracting.current = false;



    const velocity = info.velocity.x;

    const offset = info.offset.x;



    let move = 0;



    // ⚡ velocity-based multi skip

    if (velocity < -800) move = 3;

    else if (velocity < -400) move = 2;

    else if (velocity < -100) move = 1;



    else if (velocity > 800) move = -3;

    else if (velocity > 400) move = -2;

    else if (velocity > 100) move = -1;



    // 🧲 fallback drag distance

    else if (offset < -80) move = 1;

    else if (offset > 80) move = -1;



    setGalleryIndex((prev) => prev + move);

  }}



  // 🖱️ Mouse wheel support (INSANE UX)

  onWheel={(e) => {

    isInteracting.current = true;



    if (e.deltaY > 0) {

      setGalleryIndex((prev) => prev + 1);

    } else {

      setGalleryIndex((prev) => prev - 1);

    }



    setTimeout(() => {

      isInteracting.current = false;

    }, 200);

  }}

>



{loopedSlides.map((slide, i) => {

  const distance = Math.abs(i - galleryIndex);

  const isActive = i === galleryIndex;



            return (

    <motion.div

      key={i}

      className="relative shrink-0 rounded-2xl overflow-hidden"

      style={{

        width: CARD_WIDTH,

        marginRight: GAP,

      }}

      animate={{

        scale: isActive ? 1 : 0.75,

        opacity: isActive ? 1 : 0.35,

        filter: isActive ? "blur(0px)" : "blur(6px)",

      }}

      transition={{ duration: 0.35 }}

    >

      {/* ✨ Glow effect */}

      {isActive && (

        <div className="absolute inset-0 rounded-2xl shadow-[0_0_60px_rgba(255,200,120,0.35)] pointer-events-none z-10" />

      )}



      <img

        src={slide.background}

        alt={slide.title}

        className="w-full h-[340px] object-cover"

      />



      <div className="absolute inset-0 bg-black/25 flex items-end p-4">

        <div className="text-white">

          <h3 className="text-sm font-semibold">{slide.title}</h3>

          <p className="text-xs opacity-80">{slide.subtitle}</p>

        </div>

      </div>

    </motion.div>

            );

          })}

        </motion.div>

      </div>



      {/* Dots */}

      <div className="flex gap-2 mt-6">

{slides.map((_, i) => {

  const active = galleryIndex % slides.length;



  return (

    <div

      key={i}

      className={`w-2 h-2 rounded-full transition ${

        i === active

          ? "bg-[#069e85] scale-125"

          : "bg-gray-400 opacity-40"

      }`}

    />

  );

})}

      </div>

    </section>





{/* ================= TESTIMONIALS / TRUST ================= */}

<section className="relative py-24 px-6 overflow-hidden bg-[#0a1f3c]">



      {/* 🔥 Gradient Glow Background */}

      <div className="absolute inset-0">

        <div className="absolute top-0 left-1/4 w-72 h-72 bg-amber-400/20 blur-[120px]" />

        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-500/20 blur-[120px]" />

      </div>



      <div className="relative max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-center">



        {/* LEFT PANEL */}

        <div className="text-white space-y-15">

          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-4xl border border-white/20">

            “

          </div>



          <h2 className="text-3xl md:text-5xl font-bold leading-tight">

            What People Feel Here

          </h2>



          <p className="text-gray-300 text-lg">

            Not just coffee — real moments, real emotions, real experiences.

          </p>

        </div>



        {/* RIGHT SIDE */}

        <div className="md:col-span-2 relative">



          <div className="relative min-h-[320px] sm:min-h-[260px] md:h-[240px]">



            <AnimatePresence mode="wait">

              <motion.div

                key={index}

                initial={{ opacity: 0, x: 100, scale: 0.96 }}

                animate={{ opacity: 1, x: 0, scale: 1 }}

                exit={{ opacity: 0, x: -100, scale: 0.96 }}

                transition={{ duration: 0.6 }}

                className="absolute w-full px-1 sm:px-0"

              >

                <div className="

  backdrop-blur-xl bg-white/10 border border-white/20 

  rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.4)] 

  overflow-hidden 

  flex flex-col sm:flex-row 

  gap-0 sm:gap-0

  hover:scale-[1.01] transition

">



                  {/* IMAGE */}

                  <div className="w-full sm:w-1/3 h-48 sm:h-auto relative">

                    <img

                      src={testimonials[index].image}

                      alt=""

                      className="w-full h-full object-cover"

                    />

                    <div className="absolute inset-0 bg-black/20" />

                  </div>



                  {/* CONTENT */}

                  <div className="p-6 flex flex-col justify-between sm:w-2/3 relative text-white">



                    <span className="absolute top-1 left-6 bg-amber-400 text-black w-10 h-10 flex items-center justify-center rounded-full text-xl shadow-lg">

                      “

                    </span>



                    <p className="mt-6 sm:mt-10 mb-4 text-gray-200 leading-relaxed text-sm sm:text-base md:text-lg">

                      {testimonials[index].quote}

                    </p>



                    <div>

                      <h4 className="font-semibold text-lg">

                        {testimonials[index].name}

                      </h4>



                      <p className="text-sm text-gray-400">

                        {testimonials[index].role}

                      </p>



                      {/* ⭐ Rating */}

                      <div className="text-amber-400 mt-1 text-sm">

                        ★★★★★

                      </div>

                    </div>

                  </div>



                </div>

              </motion.div>

            </AnimatePresence>



          </div>



          {/* CONTROLS */}

          <div className="flex items-center gap-4 mt-20 sm:mt-8">



            <button

              onClick={prevSlide}

              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white hover:bg-white/20"

            >

              ‹

            </button>



            <button

              onClick={nextSlide}

              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white hover:bg-white/20"

            >

              ›

            </button>



            {/* DOTS */}

            <div className="flex gap-2 ml-4">

              {testimonials.map((_, i) => (

                <div

                  key={i}

                  onClick={() => setIndex(i)}

                  className={`w-3 h-3 rounded-full cursor-pointer transition ${

                    i === index

                      ? "bg-amber-400 scale-110"

                      : "bg-white/30"

                  }`}

                />

              ))}

            </div>



          </div>



        </div>

      </div>

    </section>



{/* ================= VISIT US / LOCATION ================= */}

<section className="relative bg-black text-white py-20 sm:py-28 px-4 sm:px-6 md:px-10">

  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

    

    {/* Map preview */}

    <div className="w-full h-64 sm:h-96 rounded-xl overflow-hidden shadow-lg">

      <iframe

        title="Cafe Location"

        className="w-full h-full border-0"

        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.0468478468816!2d38.75770251523649!3d9.030084991911012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e4f7d3e8b1%3A0x123456789abcdef!2sYour%20Cafe%20Address!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"

        allowFullScreen=""

        loading="lazy"

      ></iframe>

    </div>



    {/* Address & Info */}

    <div className="flex flex-col justify-center space-y-6">

      <motion.h2

        initial={{ opacity: 0, y: 20 }}

        whileInView={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.8 }}

        className="text-3xl sm:text-4xl md:text-5xl font-extrabold"

      >

        Visit Us 📍

      </motion.h2>



      <motion.p

        initial={{ opacity: 0, y: 10 }}

        whileInView={{ opacity: 1, y: 0 }}

        transition={{ delay: 0.2, duration: 0.8 }}

        className="text-gray-400 text-base sm:text-lg md:text-xl leading-relaxed"

      >

        123 Aroma Street, Bole, Addis Ababa, Ethiopia

      </motion.p>



      <motion.div

        initial={{ opacity: 0 }}

        whileInView={{ opacity: 1 }}

        transition={{ delay: 0.4, duration: 0.8 }}

        className="space-y-3"

      >

        <p className="text-gray-300 text-sm sm:text-base">

          <span className="font-semibold text-amber-400">Opening Hours:</span> Mon–Fri 7:00–20:00

        </p>

        <p className="text-gray-300 text-sm sm:text-base">

          Sat–Sun 8:00–18:00

        </p>

      </motion.div>



      <motion.a

        href="https://goo.gl/maps/yourcafemap" 

        target="_blank" 

        rel="noopener noreferrer"

        className="inline-block mt-4 px-6 py-3 rounded-full bg-amber-400 text-black font-semibold text-sm sm:text-base hover:scale-105 transition-transform duration-300 shadow-lg"

        initial={{ opacity: 0 }}

        whileInView={{ opacity: 1 }}

        transition={{ delay: 0.6, duration: 0.8 }}

      >

        Get Directions

      </motion.a>

    </div>

  </div>

</section>



{/* ================= FINAL CTA / FOOTER ================= */}

<section className="relative bg-gray-900 text-white py-20 sm:py-28 px-4 sm:px-6 md:px-10 overflow-hidden">

  <div className="max-w-6xl mx-auto text-center relative z-10">

    <motion.h2

      initial={{ opacity: 0, y: 20 }}

      whileInView={{ opacity: 1, y: 0 }}

      transition={{ duration: 0.8 }}

      className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6"

    >

      Ready to Experience?

    </motion.h2>



    <motion.p

      initial={{ opacity: 0 }}

      whileInView={{ opacity: 1 }}

      transition={{ delay: 0.2, duration: 0.8 }}

      className="text-gray-400 text-base sm:text-lg md:text-xl mb-10"

    >

      Join us for a cup, a moment, and an atmosphere crafted just for you.

    </motion.p>



    <motion.div

      initial={{ opacity: 0, y: 10 }}

      whileInView={{ opacity: 1, y: 0 }}

      transition={{ delay: 0.4, duration: 0.8 }}

      className="flex flex-col sm:flex-row justify-center items-center gap-4"

    >

      <Link

        to="/reservation"

        className="inline-block px-8 py-4 rounded-full bg-amber-400 text-black font-semibold text-base sm:text-lg hover:scale-105 transition-transform duration-300 shadow-lg"

      >

        Reserve a Table

      </Link>



      <Link

        to="/menu"

        className="inline-block px-8 py-4 rounded-full border border-amber-400 text-amber-400 font-semibold text-base sm:text-lg hover:bg-amber-400 hover:text-black transition-colors duration-300 shadow-lg"

      >

        View Full Menu

      </Link>

    </motion.div>

  </div>



  {/* subtle floating lights */}

  <motion.div

    className="absolute top-10 left-10 w-24 h-24 bg-amber-400/10 rounded-full blur-3xl"

    animate={{ y: [0, -20, 0] }}

    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}

  />

  <motion.div

    className="absolute bottom-20 right-16 w-32 h-32 bg-amber-400/10 rounded-full blur-3xl"

    animate={{ y: [0, 25, 0] }}

    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}

  />

</section>





    </div>

  );

} 
