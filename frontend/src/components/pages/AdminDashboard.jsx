import { useState, useEffect } from "react";
import {
  UsersIcon,
  PackageIcon,
  BarChart3Icon,
  LogOutIcon,
  HomeIcon,
} from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    role: "Admin",
    stats: {
      users: 0,
      products: 0,
      reports: 0,
    },
  });
  const [users, setUsers] = useState([]);

  // ✅ Load Admin Details
  useEffect(() => {
    const storedAdmin = localStorage.getItem("admin");
    if (storedAdmin) {
      const adminData = JSON.parse(storedAdmin);
      setAdmin((prev) => ({
        ...prev,
        name: adminData.name,
        email: adminData.email,
        role: adminData.role || "Admin",
      }));
    }
  }, []);

  // ✅ Fetch Users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/users");
        setUsers(res.data);
        setAdmin((prev) => ({
          ...prev,
          stats: { ...prev.stats, users: res.data.length },
        }));
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

  // ✅ Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/products");
        setAdmin((prev) => ({
          ...prev,
          stats: { ...prev.stats, products: res.data.length },
        }));
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  // ✅ Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/";
  };

  // ✅ Card Component
  const StatCard = ({ title, count, icon: Icon, color, onClick }) => (
    <div
      onClick={onClick}
      className={`bg-white shadow-md hover:shadow-xl transition-all duration-300 
        rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer border-t-4 ${color}`}
    >
      <Icon className="w-12 h-12 mb-3 text-gray-700" />
      <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
      <p className="text-3xl font-bold mt-2">{count}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex flex-col">
      {/* Navbar */}
      <header className="bg-purple-700 text-white p-4 flex items-center justify-between shadow-lg">
        <div>
          <h1 className="text-2xl font-bold tracking-wide">Admin Dashboard</h1>
          <p className="text-sm text-purple-200 mt-1">
            Welcome back, <span className="font-medium">{admin.name}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 bg-purple-800 px-4 py-2 rounded-lg hover:bg-purple-900 transition"
          >
            <HomeIcon className="w-4 h-4" />
            Home
          </button>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-purple-800 px-4 py-2 rounded-lg hover:bg-purple-900 transition"
          >
            <LogOutIcon className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>
      

      {/* Main Dashboard */}
      <main className="flex-1 flex flex-col items-center p-8">
        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-5xl mt-10">
          <StatCard
            title="Total Users"
            count={admin.stats.users}
            icon={UsersIcon}
            color="border-blue-500"
          />

          <StatCard
            title="Total Products"
            count={admin.stats.products}
            icon={PackageIcon}
            color="border-green-500"
            onClick={() => navigate("/products")}
          />

          <StatCard
            title="Reports"
            count={admin.stats.reports}
            icon={BarChart3Icon}
            color="border-red-500"
          />
        </div>

        {/* Add Product Button */}
        <button
          onClick={() => navigate("/addproduct")}
          className="mt-12 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg font-semibold transition-all"
        >
          + Add New Product
        </button>
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} Admin Panel — Powered by{" "}
        <span className="font-semibold text-purple-600">E-Commerce System</span>
      </footer>
    </div>
  );
}
