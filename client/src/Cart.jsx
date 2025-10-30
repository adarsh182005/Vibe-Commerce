import React, { useState } from "react";

const products = [
  {
    id: "p1",
    name: "Vibe T-Shirt",
    price: 399,
    image: "https://i.imgur.com/9bT0ZyJ.png",
  },
  {
    id: "p2",
    name: "Vibe Hoodie",
    price: 999,
    image: "https://i.imgur.com/y8P6WkK.png",
  },
  {
    id: "p3",
    name: "Vibe Cap",
    price: 199,
    image: "https://i.imgur.com/7GQ7p6g.png",
  },
  {
    id: "p4",
    name: "Vibe Mug",
    price: 149,
    image: "https://i.imgur.com/mU7XQeC.png",
  },
  {
    id: "p5",
    name: "Vibe Sticker Pack",
    price: 99,
    image: "https://i.imgur.com/lk8dPSY.png",
  },
  {
    id: "p6",
    name: "Vibe Tote Bag",
    price: 249,
    image: "https://i.imgur.com/YLrH3lO.png",
  },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const handleAdd = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleRemove = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 to-black text-white flex flex-col md:flex-row">
      {/* 🛒 Sidebar */}
      <aside className="w-full md:w-1/4 bg-gray-900/90 p-6 border-r border-gray-700">
        <h1 className="text-3xl font-bold flex items-center gap-3 mb-8">
          🛍️ <span>Vibe Commerce</span>
        </h1>

        <h2 className="text-xl font-semibold mb-4">Your Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-400 italic">Your cart is empty</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-gray-800/80 p-3 rounded-xl"
              >
                <div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-300">
                    ₹{item.price} × {item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm font-medium"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="text-right font-semibold text-lg border-t border-gray-700 pt-4">
              Total: ₹{total}
            </div>
          </div>
        )}
      </aside>

      {/* 🧢 Product Section */}
      <main className="flex-1 p-10">
        <h2 className="text-3xl font-semibold mb-6">Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105 transition duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-contain bg-gray-700"
              />
              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
                <p className="text-gray-300 mb-3">₹{product.price}</p>
                <button
                  onClick={() => handleAdd(product)}
                  className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg font-medium"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
