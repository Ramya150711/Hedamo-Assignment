import { useState, useMemo } from "react";
import Link from "next/link";
import { toast, ToastContainer } from "react-toastify";
import ProductCard from "@/components/ProductCard";
import DetailCard from "@/components/DetailCard";
import products from "@/data/products.json";
import "react-toastify/dist/ReactToastify.css";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    try {
      const currentCart = JSON.parse(localStorage.getItem("cart")) || [];
      currentCart.push(product);
      localStorage.setItem("cart", JSON.stringify(currentCart));
      toast.success(`${product.name} added to cart!`, { autoClose: 2000 });
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-blue-700 animate-pulse">
        🛒 Hedamo Store
      </h1>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 rounded-lg border border-gray-300 w-full sm:w-1/2 shadow-md focus:ring-2 focus:ring-blue-400 transition"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 rounded-lg border border-gray-300 w-full sm:w-1/4 shadow-md focus:ring-2 focus:ring-blue-400 transition"
        >
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>
        <Link href="/cart">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg shadow-lg transform hover:scale-105 transition">
            Go to Cart
          </button>
        </Link>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.length === 0 ? (
          <p className="col-span-full text-gray-500 text-center text-lg">
            No products found.
          </p>
        ) : (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={() => setSelectedProduct(product)}
              onAddToCart={addToCart}
            />
          ))
        )}
      </div>

      {/* Product Modal */}
      <DetailCard
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
