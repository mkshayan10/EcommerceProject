import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingBagIcon,
  UserIcon,
  LogInIcon,
  ShirtIcon,
  HeartIcon,
  LogOutIcon,
  ShoppingCartIcon,
} from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  const navigate = useNavigate();
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [cartCount, setCartCount] = useState(2); // Example count

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      setLoggedInUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setLoggedInUser(null);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      {/* 🌟 Navbar */}
      <header className="bg-gradient-to-r from-black via-gray-900 to-black text-white px-6 py-4 flex items-center justify-between shadow-lg fixed w-full z-50 backdrop-blur-md bg-opacity-80">
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold cursor-pointer tracking-wider hover:text-yellow-400 transition"
        >
          StyleStore
        </h1>

        <nav className="flex items-center gap-6">
          {/* 🛒 Cart */}
          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer hover:text-yellow-400 transition"
          >
            <ShoppingCartIcon className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold rounded-full px-1.5">
                {cartCount}
              </span>
            )}
          </div>

          {loggedInUser ? (
            <>
              {/* 👤 Profile */}
              <div
                onClick={() =>
                  navigate(loggedInUser.role === "admin" ? "/admin" : "/user")
                }
                className="flex items-center gap-2 cursor-pointer hover:text-yellow-400 transition"
              >
                <img
                  src={
                    loggedInUser.role === "admin"
                      ? localStorage.getItem("adminProfilePic") ||
                        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                      : localStorage.getItem("userProfilePic") ||
                        "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover border-2 border-yellow-400"
                />
                <span className="font-medium">
                  {loggedInUser.role === "admin" ? "Admin" : "User"}
                </span>
              </div>

              {/* 🚪 Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 hover:text-red-400 transition"
              >
                <LogOutIcon className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="flex items-center gap-1 hover:text-yellow-400 transition"
              >
                <LogInIcon className="w-4 h-4" /> Login
              </button>
              <button
                onClick={() => navigate("/register")}
                className="flex items-center gap-1 hover:text-yellow-400 transition"
              >
                <UserIcon className="w-4 h-4" /> Register
              </button>
            </>
          )}
        </nav>
      </header>

      {/* 🎯 Hero Section */}
      <section className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white py-32 px-6 text-center mt-16">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
        >
          Discover Your <span className="text-yellow-300">Style</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-lg max-w-2xl mx-auto mb-8"
        >
          Explore the latest trends in fashion — find the perfect outfit for every occasion.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/products")}
          className="bg-black text-white px-8 py-3 rounded-xl text-lg font-semibold shadow-lg hover:bg-gray-900 transition"
        >
          Shop Now
        </motion.button>
      </section>

      {/* 🧥 Categories */}
      <section className="py-20 px-6 bg-white text-center">
        <h3 className="text-4xl font-bold mb-10 text-gray-800">Shop by Category</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { title: "Men", img: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb" },
            { title: "Women", img: "https://levi.in/cdn/shop/files/download_c99cd35c-3950-4b76-b077-d4ea0892f366.jpg?v=1744889048" },
            { title: "Kids", img: "https://i.pinimg.com/originals/9b/2b/a5/9b2ba5d6093e6cafebd959483a45f17e.jpg" },
          ].map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="rounded-2xl shadow-lg overflow-hidden cursor-pointer"
            >
              <img
                src={cat.img + "?auto=format&fit=crop&w=800&q=80"}
                alt={cat.title}
                className="w-full h-72 object-cover hover:opacity-90 transition"
              />
              <div className="p-5 bg-gray-50">
                <h4 className="text-2xl font-semibold text-gray-800">{cat.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🛍️ Featured Products */}
      <section className="py-20 px-6 bg-gray-50">
        <h3 className="text-4xl font-bold mb-12 text-center text-gray-800">
          Featured Products
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {[
            {
              name: "Classic White Shirt",
              price: "$29.99",
              img: "https://levi.in/cdn/shop/files/005QQ0000_02_Front.jpg?v=1754240628",
            },
            {
              name: "Casual Denim Jacket",
              price: "$59.99",
              img: "https://assets.digitalcontent.marksandspencer.app/image/upload/w_1024,q_auto,f_auto/SD_10_T18_4680_E0_X_EC_0",
            },
            {
              name: "Summer Dress",
              price: "$39.99",
              img: "https://m.media-amazon.com/images/I/71O1Yi8m7EL._AC_UY1000_.jpg",
            },
            {
              name: "Kids Hoodie",
              price: "$24.99",
              img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/633547/01/mod01/fnd/IND/fmt/png/PUMA-X-FENTY-X-SMURFS-Kids-Cotton-Fleece-Oversized-Hoodie",
            },
          ].map((product, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-2xl transition"
            >
              <img
                src={product.img + "?auto=format&fit=crop&w=800&q=80"}
                alt={product.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-5 flex flex-col items-center text-center">
                <h4 className="font-semibold text-gray-800">{product.name}</h4>
                <p className="text-purple-600 font-bold mt-1">{product.price}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  className="mt-4 flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-5 py-2 rounded-lg shadow-md hover:opacity-90 transition"
                >
                  <ShoppingBagIcon className="w-4 h-4" /> Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ⚡ Footer */}
      <footer className="bg-black text-gray-400 text-center py-8 mt-auto">
        <div className="flex justify-center gap-4 mb-3">
          <HeartIcon className="w-5 h-5 text-red-500" />
          <ShirtIcon className="w-5 h-5 text-yellow-400" />
          <ShoppingBagIcon className="w-5 h-5 text-green-400" />
        </div>
        <p className="text-sm">
          © {new Date().getFullYear()} <span className="font-semibold text-white">StyleStore</span> — All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
