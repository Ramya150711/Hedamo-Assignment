export default function ProductCard({ product, onSelect, onAddToCart }) {
  return (
    <div
      onClick={() => onSelect(product)}
      className="relative cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl duration-500"
    >
      {/* Product Image */}
      <div className="w-full h-48 flex items-center justify-center bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
        className="absolute bottom-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-lg opacity-0 hover:opacity-100 transition-all duration-300 transform hover:-translate-y-1"
      >
        Add to Cart
      </button>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-gray-600 font-medium mt-1">₹{product.price}</p>
      </div>
    </div>
  );
}
