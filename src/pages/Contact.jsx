import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const whatsappMessage = `Hello! I want to contact Elakich Café:\n\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`;
    const whatsappUrl = `https://wa.me/251XXXXXXXXX?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(whatsappUrl, "_blank");

    setSubmitted(true);
    setToastVisible(true);
    setForm({ name: "", email: "", message: "" });

    setTimeout(() => {
      setSubmitted(false);
      setToastVisible(false);
    }, 3000);
  };

  const shake = {
    x: [0, -5, 5, -5, 5, 0],
    transition: { duration: 0.4 },
  };

  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-16 py-26 relative overflow-hidden">
      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-amber-400 mb-12 text-center"
      >
        Contact Us
      </motion.h1>

      <div className="md:flex md:gap-12">
        {/* Left: Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 mb-12 md:mb-0"
        >
          <h2 className="text-2xl font-semibold mb-4">Our Location</h2>
          <p className="mb-2">Addis Ababa, Ethiopia</p>
          <p className="mb-4">Phone: +251 XXX XXX XXX</p>

          <button className="mt-4 bg-amber-400 text-black px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-amber-300 transition">
            Call Now
          </button>

          <div className="mt-8 flex gap-4">
            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-900 rounded-full border border-gray-700 hover:border-amber-400 transition group"
            >
              <img
                src="/icons/instagram.png"
                alt="Instagram"
                className="w-6 h-6 object-contain group-hover:scale-110 transition"
              />
            </a>
            {/* WhatsApp */}
            <a
              href="https://wa.me/251XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-900 rounded-full border border-gray-700 hover:border-amber-400 transition group"
            >
              <img
                src="/icons/whatsapp.png"
                alt="WhatsApp"
                className="w-6 h-6 object-contain group-hover:scale-110 transition"
              />
            </a>
            {/* Email */}
            <a
              href="mailto:contact@elakichcafe.com"
              className="p-3 bg-gray-900 rounded-full border border-gray-700 hover:border-amber-400 transition group"
            >
              <img
                src="/icons/mail.png"
                alt="Email"
                className="w-6 h-6 object-contain group-hover:scale-110 transition"
              />
            </a>
          </div>

          {/* Interactive Map */}
          <div className="mt-8 rounded-xl overflow-hidden border border-gray-700 shadow-lg">
            <iframe
              title="Elakich Café Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.123456!2d38.757!3d9.03!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x123456789abcdef!2sElakich%20Cafe!5e0!3m2!1sen!2set!4v1234567890"
              className="w-full h-64 md:h-80"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Right: Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 bg-gray-900/40 p-6 rounded-xl border border-gray-800 shadow-lg"
        >
          {["name", "email", "message"].map((field) => (
            <motion.div
              key={field}
              className="mb-4"
              animate={errors[field] ? shake : {}}
            >
              <label className="block mb-1 font-semibold capitalize">
                {field}
              </label>
              {field !== "message" ? (
                <motion.input
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  whileFocus={{ scale: 1.02, borderColor: "#f59e0b" }}
                  className={`w-full p-3 rounded-lg bg-gray-800 border ${
                    errors[field] ? "border-red-500" : "border-gray-700"
                  } focus:outline-none`}
                />
              ) : (
                <motion.textarea
                  name={field}
                  value={form[field]}
                  onChange={handleChange}
                  rows={5}
                  whileFocus={{ scale: 1.02, borderColor: "#f59e0b" }}
                  className={`w-full p-3 rounded-lg bg-gray-800 border ${
                    errors[field] ? "border-red-500" : "border-gray-700"
                  } focus:outline-none`}
                />
              )}
              {errors[field] && (
                <p className="text-red-500 text-sm mt-1">{errors[field]}</p>
              )}
            </motion.div>
          ))}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full bg-amber-400 text-black py-3 rounded-full font-semibold shadow-lg hover:bg-amber-300 transition"
          >
            {submitted ? "Sent via WhatsApp ✅" : "Send Message"}
          </motion.button>
        </motion.form>
      </div>

      {/* Toast Confirmation */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-amber-400 text-black px-6 py-3 rounded-full shadow-lg font-semibold"
          >
            Message sent to WhatsApp!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative background glow */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>
    </div>
  );
}