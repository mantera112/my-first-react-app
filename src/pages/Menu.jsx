import { menu } from "../data/menu.js";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function Menu() {
  const [active, setActive] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const categories = ["All", ...menu.map((m) => m.category)];

  const filteredMenu =
    active === "All" ? menu : menu.filter((m) => m.category === active);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) =>
          i.name === item.name
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { ...item, quantity }];
    });

    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 1500);
    setQuantity(1);
    setSelectedItem(null);
  };

  return (
    <div className="bg-black text-white px-6 md:px-16 py-20">

      {/* HEADER */}
      <h1 className="text-4xl md:text-5xl font-bold text-amber-400 text-center mb-12">
        Our Menu
      </h1>

      {/* CART BUTTON */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-6 right-6 bg-amber-400 text-black px-5 py-3 rounded-full shadow-lg font-semibold z-50"
      >
        Cart ({cart.length})
      </button>

      {/* FILTERS */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full border transition
              ${active === cat
                ? "bg-amber-400 text-black"
                : "border-gray-700 text-gray-300 hover:border-amber-400 hover:text-amber-400"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MENU */}
      {filteredMenu.map((section) => (
        <div key={section.category} className="mb-16">

          {active === "All" && (
            <h2 className="text-2xl mb-6 border-l-4 border-amber-400 pl-4">
              {section.category}
            </h2>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {section.items.map((item) => (
              <div
                key={item.name}
                onClick={() => setSelectedItem(item)}
                className="cursor-pointer rounded-xl overflow-hidden border border-gray-800 bg-gray-900 group"
              >
                <img
                  src={item.image}
                  className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="p-5 flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="text-amber-400 font-semibold">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* ITEM MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 md:px-0">

          {/* BACKDROP */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          ></div>

          {/* MODAL CARD */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative bg-gray-900 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl
                       flex flex-col md:flex-row"
          >

            {/* IMAGE */}
            <div className="flex-shrink-0 md:w-1/2">
              <img
                src={selectedItem.image}
                className="w-full h-60 md:h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">{selectedItem.name}</h2>
                <p className="text-gray-400 mb-4">{selectedItem.desc}</p>

                {/* QUANTITY STEPPER */}
                <div className="flex items-center gap-4 mb-6">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center 
                               bg-gray-800 rounded-full text-lg
                               hover:bg-gray-700 active:scale-90 transition"
                  >
                    −
                  </button>

                  <span className="text-lg font-semibold w-6 text-center">
                    {quantity}
                  </span>

                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-10 flex items-center justify-center 
                               bg-gray-800 rounded-full text-lg
                               hover:bg-gray-700 active:scale-90 transition"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* ADD TO CART */}
              <button
                onClick={() => addToCart(selectedItem)}
                className="w-full bg-amber-400 text-black py-3 rounded-full font-semibold
                           shadow-md hover:bg-amber-300 hover:scale-[1.02]
                           active:scale-95 transition-all duration-200"
              >
                Add to Cart
              </button>
            </div>

            {/* CLOSE BUTTON */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 text-white text-2xl md:text-3xl hover:text-amber-400 transition"
            >
              ✕
            </button>
          </motion.div>
        </div>
      )}

      {/* CART */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">

          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setCartOpen(false)}
          ></div>

          <div className="w-full max-w-md bg-gray-900 p-6 relative flex flex-col h-full">
            
            {/* CLOSE */}
            <button
              onClick={() => setCartOpen(false)}
              className="absolute top-4 right-4 text-xl"
            >
              ✕
            </button>

            <h2 className="text-2xl mb-6">Your Order</h2>

            {/* EMPTY STATE */}
            {cart.length === 0 && (
              <div className="text-center text-gray-400 mt-20">
                🛒 Your cart is empty
              </div>
            )}

            <div className="flex-1 overflow-y-auto mb-4">
              {cart.map((item, i) => (
                <div key={i} className="flex gap-3 mb-4 items-center">

                  {/* THUMBNAIL */}
                  <img
                    src={item.image}
                    className="w-14 h-14 object-cover rounded"
                  />

                  <div className="flex-1">
                    <h3>{item.name}</h3>
                    <p className="text-sm text-gray-400">
                      {item.quantity} × {item.price}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      setCart((prev) => prev.filter((_, index) => index !== i))
                    }
                    className="text-red-400"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* STICKY CHECKOUT */}
            {cart.length > 0 && (
              <div className="sticky bottom-0 w-full bg-gray-900 p-4 border-t border-gray-800">
                <div className="flex justify-between mb-3">
                  <span>Total</span>
                  <span className="text-amber-400 font-semibold">
                    {cart.reduce((t, i) => t + parseFloat(i.price) * i.quantity, 0)} ETB
                  </span>
                </div>
                <button className="w-full bg-amber-400 text-black py-3 rounded-full font-semibold shadow-md hover:bg-amber-300 transition">
                  Checkout
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ADD TO CART TOAST */}
      <AnimatePresence>
        {addedToast && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-amber-400 text-black px-6 py-3 rounded-full"
          >
            Added to cart ✅
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}