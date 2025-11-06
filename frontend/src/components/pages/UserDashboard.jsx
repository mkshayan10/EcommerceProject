import { useState, useEffect } from "react";
import {
  ShoppingBagIcon,
  MessageSquareIcon,
  HeartIcon,
  LogOutIcon,
  CameraIcon,
  HomeIcon,
} from "lucide-react";
import { motion } from "framer-motion";

export default function UserDashboard() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: "",
    profilePic: "",
    stats: { orders: 5, messages: 2, wishlist: 10 },
  });

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("loggedInUser");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser((prev) => ({
  ...prev,
  name: parsedUser.name || parsedUser.user?.name || "No Name",
  email: parsedUser.email || parsedUser.user?.email || "No Email",
  role: parsedUser.role || parsedUser.user?.role || "User",
}));

      }

      const savedPhoto = localStorage.getItem("userProfilePic");
      if (savedPhoto) {
        setUser((prev) => ({ ...prev, profilePic: savedPhoto }));
      }
    } catch (err) {
      console.error("Error reading user:", err);
    }
  }, []);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setUser((prev) => ({ ...prev, profilePic: reader.result }));
      localStorage.setItem("userProfilePic", reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("userProfilePic");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* HEADER */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-500 text-white px-6 py-4 flex items-center justify-between shadow-md">
        <h1 className="text-2xl font-bold tracking-tight">User Dashboard</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={() => (window.location.href = "/")}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition"
          >
            <HomeIcon className="w-4 h-4" />
            Home
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition"
          >
            <LogOutIcon className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col items-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-lg text-center relative border border-gray-100"
        >
          {/* PROFILE IMAGE */}
          <div className="relative w-28 h-28 mx-auto">
            <img
              src={
                user.profilePic ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="Profile"
              className="w-28 h-28 rounded-full border-4 border-blue-500 object-cover shadow-sm"
            />
            <label className="absolute bottom-1 right-1 bg-blue-600 p-2 rounded-full cursor-pointer hover:bg-blue-700 transition">
              <CameraIcon className="w-4 h-4 text-white" />
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
          </div>

          {/* USER DETAILS */}
          <h2 className="text-2xl font-semibold mt-4 text-gray-800">
            {user.name || "User"}
          </h2>
          <p className="text-gray-500">{user.email || "example@gmail.com"}</p>
          <span className="inline-block mt-2 px-4 py-1 text-sm bg-blue-100 text-blue-700 font-medium rounded-full">
            {user.role || "User"}
          </span>
        </motion.div>

        {/* STATS SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 w-full max-w-4xl"
        >
          {[
            {
              title: "Orders",
              count: user.stats.orders,
              icon: <ShoppingBagIcon className="w-10 h-10 text-green-500" />,
              color: "text-green-600",
            },
            {
              title: "Messages",
              count: user.stats.messages,
              icon: <MessageSquareIcon className="w-10 h-10 text-yellow-500" />,
              color: "text-yellow-600",
            },
            {
              title: "Wishlist",
              count: user.stats.wishlist,
              icon: <HeartIcon className="w-10 h-10 text-pink-500" />,
              color: "text-pink-600",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col items-center border border-gray-100"
            >
              {item.icon}
              <h3 className="text-lg font-semibold mt-2 text-gray-700">
                {item.title}
              </h3>
              <p className={`text-3xl font-bold ${item.color}`}>
                {item.count}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </main>

      {/* FOOTER */}
      <footer className="bg-white/80 backdrop-blur text-gray-500 text-center py-4 border-t mt-8">
        © {new Date().getFullYear()} <b>User Dashboard</b> — Crafted with 💙 by{" "}
        <span className="text-blue-600">You</span>
      </footer>
    </div>
  );
}
