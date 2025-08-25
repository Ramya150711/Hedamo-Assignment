import { useState, useEffect } from "react";

export default function DetailCard({ product, onClose, onAddToCart }) {
  const [tab, setTab] = useState("Details");

  useEffect(() => {
    if (product) setTab("Details");
  }, [product]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden transform transition-transform duration-500 scale-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold text-xl"
        >
          ×
        </button>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover rounded-t-2xl"
        />

        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800">{product.name}</h2>
          <p className="text-gray-600 font-medium mb-4">₹{product.price}</p>

          {/* Tabs */}
          <div className="flex gap-4 mb-4 border-b border-gray-200">
            {["Details", "Features", "Reviews"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-2 font-semibold ${
                  tab === t
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500 hover:text-blue-500"
                } transition-colors duration-300`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="text-gray-700 text-sm max-h-48 overflow-y-auto">
            {tab === "Details" && <p>{product.description || "No description."}</p>}
            {tab === "Features" && product.features?.length && (
              <ul className="list-disc pl-6">
                {product.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            )}
            {tab === "Reviews" && product.reviews?.length && (
              <ul className="list-disc pl-6">
                {product.reviews.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg shadow-lg hover:bg-blue-700 transform hover:scale-105 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
