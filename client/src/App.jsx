import React, { useState } from "react";

const products = [
  {
    id: "p1",
    name: "Vibe T-Shirt",
    price: 399,
    image: "https://cdn.pixabay.com/photo/2016/03/27/19/31/t-shirt-1284463_1280.jpg",
  },
  {
    id: "p2",
    name: "Vibe Hoodie",
    price: 999,
    image: "https://cdn.pixabay.com/photo/2016/11/21/15/47/hoodie-1846252_1280.jpg",
  },
  {
    id: "p3",
    name: "Vibe Cap",
    price: 199,
    image: "https://cdn.pixabay.com/photo/2017/08/30/12/45/cap-2691863_1280.jpg",
  },
  {
    id: "p4",
    name: "Vibe Mug",
    price: 149,
    image: "https://cdn.pixabay.com/photo/2016/11/29/06/18/coffee-1869735_1280.jpg",
  },
  {
    id: "p5",
    name: "Vibe Sticker Pack",
    price: 99,
    image: "https://cdn.pixabay.com/photo/2018/02/21/10/56/stickers-3165342_1280.jpg",
  },
  {
    id: "p6",
    name: "Vibe Tote Bag",
    price: 249,
    image: "https://cdn.pixabay.com/photo/2016/11/23/00/46/bag-1854148_1280.jpg",
  },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [customer, setCustomer] = useState({ name: "", email: "" });

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((_, index) => index !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    if (!customer.name || !customer.email) {
      alert("Please enter your name and email before checkout.");
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    setShowReceipt(true);
  };

  const resetCart = () => {
    setCart([]);
    setCustomer({ name: "", email: "" });
    setShowReceipt(false);
  };

  return (
    <div className="min-h-screen w-full bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-8">🛒 Vibe Commerce</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Product List */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-gray-800 rounded-2xl shadow-lg p-4 flex flex-col items-center"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-48 object-cover rounded-xl mb-3"
              />
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-gray-400 mb-3">₹{p.price}</p>
              <button
                onClick={() => addToCart(p)}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart Section */}
        <div className="bg-gray-800 rounded-2xl shadow-lg p-5 h-fit">
          <h2 className="text-2xl font-bold mb-4 text-center">🧾 Your Cart</h2>
          {cart.length === 0 ? (
            <p className="text-gray-400 text-center">No items yet.</p>
          ) : (
            <div className="space-y-3">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-700 p-3 rounded-lg"
                >
                  <span>{item.name}</span>
                  <div className="flex items-center gap-2">
                    <span>₹{item.price}</span>
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-400 hover:text-red-600"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}

              <hr className="my-3 border-gray-600" />

              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="p-2 rounded bg-gray-700 text-white"
                  value={customer.name}
                  onChange={(e) =>
                    setCustomer({ ...customer, name: e.target.value })
                  }
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="p-2 rounded bg-gray-700 text-white"
                  value={customer.email}
                  onChange={(e) =>
                    setCustomer({ ...customer, email: e.target.value })
                  }
                />
              </div>

              <h3 className="text-xl font-semibold text-right mt-3">
                Total: ₹{total}
              </h3>

              <button
                onClick={handleCheckout}
                className="w-full bg-green-600 hover:bg-green-700 mt-3 py-2 rounded-lg"
              >
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Receipt Modal */}
      {showReceipt && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
          <div className="bg-gray-800 rounded-2xl p-8 shadow-lg text-center w-96">
            <h2 className="text-2xl font-bold mb-4">🧾 Receipt</h2>
            <p>
              <strong>Name:</strong> {customer.name}
            </p>
            <p>
              <strong>Email:</strong> {customer.email}
            </p>
            <p>
              <strong>Total:</strong> ₹{total}
            </p>
            <p>
              <strong>Time:</strong> {new Date().toLocaleString()}
            </p>
            <button
              onClick={resetCart}
              className="bg-blue-600 hover:bg-blue-700 mt-5 px-4 py-2 rounded-lg"
            >
              Close & Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
