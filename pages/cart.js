import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import { useRouter } from "next/router";
import Link from "next/link";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const router = useRouter();

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    if (storedCart.length === 0) {
      // If cart is empty, redirect to home
      router.push("/");
    } else {
      setCart(storedCart);
    }
  }, [router]);

  const removeFromCart = (index) => {
    const newCart = [...cart];
    const removedItem = newCart.splice(index, 1)[0];
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    toast.info(`${removedItem.name} removed from cart`, { autoClose: 2000 });

    // Redirect to home if cart becomes empty
    if (newCart.length === 0) {
      router.push("/");
    }
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">
        🛒 Your Cart
      </h1>

      {cart.length > 0 && (
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">
          <ul className="space-y-4">
            {cart.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b pb-2"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-gray-600">₹{item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(index)}
                  className="text-red-500 hover:text-red-700 font-bold"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-between items-center text-lg font-semibold">
            <span>Total Amount:</span>
            <span>₹{totalAmount}</span>
          </div>

          <Link href="/">
            <button className="mt-6 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
              Continue Shopping
            </button>
          </Link>
        </div>
      )}

      <ToastContainer />
    </div>
  );
}
