import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/pages/login";
import Register from "./components/pages/Register";
import AdminDashboard from "./components/pages/AdminDashboard";
import UserDashboard from "./components/pages/UserDashboard";
import HomePage from "./components/pages/HomePage";
import AddProduct from "./components/pages/AddProduct";
import ProductsPage from "./components/pages/ProductsPage";
import CartPage from "./components/pages/CartPage";



function App() {
  return (
     <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/cart" element={<CartPage />} />


      </Routes>
    </Router>
  );
}

export default App;
