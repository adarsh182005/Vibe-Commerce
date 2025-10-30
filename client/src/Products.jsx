import { useEffect, useState } from "react";

export default function Products({ onAdd }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/products`)
      .then(res => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.map(p => (
          <div key={p.id} className="border rounded-lg p-3 text-center shadow">
            <h3 className="font-semibold">{p.name}</h3>
            <p>₹{p.price}</p>
            <button
              onClick={() => onAdd(p.id)}
              className="bg-blue-600 text-white px-3 py-1 rounded mt-2"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
