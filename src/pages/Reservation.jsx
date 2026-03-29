import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Reservation() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    table: "",
    guests: 1,
    requests: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const tables = ["Table 1", "Table 2", "Table 3", "Table 4"];
  const availableTables = tables.filter((t, i) => i % 2 === 0);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^\+?\d{7,15}$/.test(form.phone))
      newErrors.phone = "Invalid phone number";
    if (!form.date.trim()) newErrors.date = "Date is required";
    if (!form.time.trim()) newErrors.time = "Time is required";
    if (!form.table.trim()) newErrors.table = "Select a table";
    if (!form.guests || form.guests < 1) newErrors.guests = "Select guest count";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const value =
      e.target.type === "number" ? parseInt(e.target.value) : e.target.value;
    setForm({ ...form, [e.target.name]: value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const whatsappMessage = `Hello! I want to reserve a table at Elakich Café:\n
Name: ${form.name}\n
Phone: ${form.phone}\n
Date: ${form.date}\n
Time: ${form.time}\n
Table: ${form.table}\n
Guests: ${form.guests}\n
Special Requests: ${form.requests || "None"}\n
Reservation confirmed!`;

    const whatsappUrl = `https://wa.me/251XXXXXXXXX?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(whatsappUrl, "_blank");

    setSubmitted(true);
    setToastVisible(true);
    setForm({
      name: "",
      phone: "",
      date: "",
      time: "",
      table: "",
      guests: 1,
      requests: "",
    });

    setTimeout(() => {
      setSubmitted(false);
      setToastVisible(false);
    }, 4000);
  };

  const shake = { x: [0, -5, 5, -5, 5, 0], transition: { duration: 0.4 } };

  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-16 py-26 relative overflow-hidden">
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-amber-400 mb-12 text-center"
      >
        Reserve a Table
      </motion.h1>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md mx-auto bg-gray-900/40 p-6 rounded-xl border border-gray-800 shadow-lg space-y-4"
      >
        {["name", "phone", "date", "time"].map((field) => (
          <motion.div
            key={field}
            className="relative"
            animate={errors[field] ? shake : {}}
          >
            <label className="block mb-1 font-semibold capitalize">{field}</label>
            {field === "date" || field === "time" ? (
              <motion.input
                type={field}
                name={field}
                value={form[field]}
                onChange={handleChange}
                whileFocus={{ scale: 1.02, borderColor: "#f59e0b" }}
                className={`w-full p-3 rounded-lg bg-gray-800 border ${
                  errors[field] ? "border-red-500" : "border-gray-700"
                } focus:outline-none`}
              />
            ) : (
              <motion.input
                type={field === "phone" ? "tel" : "text"}
                name={field}
                value={form[field]}
                onChange={handleChange}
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

        {/* Table selection */}
        <motion.div className="relative" animate={errors.table ? shake : {}}>
          <label className="block mb-1 font-semibold">Select Table</label>
          <motion.select
            name="table"
            value={form.table}
            onChange={handleChange}
            whileFocus={{ scale: 1.02, borderColor: "#f59e0b" }}
            className={`w-full p-3 rounded-lg bg-gray-800 border ${
              errors.table ? "border-red-500" : "border-gray-700"
            } focus:outline-none`}
          >
            <option value="">-- Choose a table --</option>
            {availableTables.map((t) => (
              <option key={t} value={t}>
                {t} (Available)
              </option>
            ))}
            {tables
              .filter((t) => !availableTables.includes(t))
              .map((t) => (
                <option key={t} value={t} disabled>
                  {t} (Occupied)
                </option>
              ))}
          </motion.select>
          {errors.table && (
            <p className="text-red-500 text-sm mt-1">{errors.table}</p>
          )}
        </motion.div>

        {/* Guest Count */}
        <motion.div className="relative" animate={errors.guests ? shake : {}}>
          <label className="block mb-1 font-semibold">Guests</label>
          <motion.input
            type="number"
            name="guests"
            value={form.guests}
            min={1}
            max={20}
            onChange={handleChange}
            whileFocus={{ scale: 1.02, borderColor: "#f59e0b" }}
            className={`w-full p-3 rounded-lg bg-gray-800 border ${
              errors.guests ? "border-red-500" : "border-gray-700"
            } focus:outline-none`}
          />
          {errors.guests && (
            <p className="text-red-500 text-sm mt-1">{errors.guests}</p>
          )}
        </motion.div>

        {/* Special Requests */}
        <motion.div className="relative">
          <label className="block mb-1 font-semibold">Special Requests</label>
          <motion.textarea
            name="requests"
            value={form.requests}
            onChange={handleChange}
            rows={4}
            placeholder="Optional"
            whileFocus={{ scale: 1.02, borderColor: "#f59e0b" }}
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none"
          />
        </motion.div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-amber-400 text-black py-3 rounded-full font-semibold shadow-lg hover:bg-amber-300 transition"
        >
          {submitted ? "Reservation Sent ✅" : "Book Now"}
        </motion.button>
      </motion.form>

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
            Reservation sent via WhatsApp!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative glow */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-400/10 rounded-full mix-blend-multiply blur-3xl pointer-events-none"></div>
    </div>
  );
}