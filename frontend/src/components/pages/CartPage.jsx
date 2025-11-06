import React, { useEffect, useState } from "react";
import axios from "axios";

const CartPage = () => {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch Cart Items
  const fetchCart = async () => {
    if (!user || !user._id) return;
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:3000/api/cart/${user._id}`);
      setCartItems(res.data.products || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ Remove from Cart
  const handleRemove = async (productId) => {
    try {
      await axios.post("http://localhost:3000/api/removefromcart", {
        userId: user._id,
        productId,
      });
      fetchCart(); // refresh cart
    } catch (err) {
      console.error("Error removing from cart:", err);
    }
  };

  if (!user) {
    return (
      <div className="p-8 text-center text-gray-600">
        Please log in to view your cart.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8 text-center text-purple-700">
        🛒 Your Cart
      </h1>

      {loading ? (
        <p className="text-center text-gray-500">Loading your cart...</p>
      ) : cartItems.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-5 flex flex-col"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-44 object-cover rounded-xl"
              />
              <div className="flex-1 mt-4">
                <h2 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h2>
                <p className="text-gray-500">{item.category}</p>
                <p className="text-green-600 font-bold text-lg mt-1">
                  ₹{item.price}
                </p>
              </div>

              <button
                onClick={() => handleRemove(item._id)}
                className="mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10 text-lg">
          Your cart is empty 🛍️
        </p>
      )}
    </div>
  );
};

export default CartPage;
