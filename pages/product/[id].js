import { useRouter } from "next/router";

export default function ProductDetails() {
  const router = useRouter();
  const { id } = router.query;

  // Dummy products (later you can fetch from DB/API)
  const products = [
    { id: 1, name: "Product 1", price: 100, description: "This is product 1." },
    { id: 2, name: "Product 2", price: 200, description: "This is product 2." },
    { id: 3, name: "Product 3", price: 300, description: "This is product 3." },
  ];

  const product = products.find((p) => p.id.toString() === id);

  if (!product) return <p>Product not found!</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-gray-700 mt-2">${product.price}</p>
      <p className="mt-4">{product.description}</p>
    </div>
  );
}
