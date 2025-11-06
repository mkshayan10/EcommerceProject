
import User from "./models/UserSchema.js";
import Product from "./models/ProductSchema.js";
import UserSchema from "./models/UserSchema.js";
import CartSchema from "./models/CartSchema.js";
import bcrypt from "bcrypt"
import multer from "multer";
import path from "path"; 

// ==================== MULTER CONFIG ====================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads/"); // Folder to save images
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // e.g. 1730282738.jpg
  },
});

export const upload = multer({ storage });

// Register new user
export async function register(req, res) {
  const { name, email, password, role } = req.body;

  try {
    const exists = await UserSchema.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }
   const hpass = await bcrypt.hash(password,10)
    const user = new User({ name, email, password:hpass, role });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error registering user", error });
  }
}

// Login existing user
export async function login(req, res) {
  const { email, password } = req.body;
  console.log("Login attempt:", email,password);

  try {
    const user = await UserSchema.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
   const checkpass= await bcrypt.compare(password,user.password)
console.log(checkpass);

   if (!checkpass) {
    return res.status(404).send("wrong password")
   }
    res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", error });
  }
}


// ==================== PRODUCT HANDLERS ====================

// Add new product

export async function addProduct(req, res) {
  try {
    const { name, category, price, description, image, adminId } = req.body;

    if (!name || !category || !price || !image || !adminId) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const newProduct = new Product({
      name,
      category,
      price,
      description,
      image, // base64 string
      adminId,
    });

    await newProduct.save();
    res.status(201).json({ message: "Product added successfully", product: newProduct });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ message: "Error adding product", error });
  }
}



// Get all products
export async function getProducts(req, res) {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
}


// ✅ Add to Cart
export async function addToCart(req, res) {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId)
      return res.status(400).json({ message: "Missing userId or productId" });

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, products: [productId] });
    } else {
      if (!cart.products.includes(productId)) {
        cart.products.push(productId);
      }
    }

    await cart.save();
    res.status(200).json({ message: "Added to cart successfully", cart });
  } catch (err) {
    console.error("Error adding to cart:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
}

// ✅ Get Cart
export async function getCart(req, res) {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ userId }).populate("products"); // populate product details
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    res.json(cart);
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ message: "Server error", error: err });
  }
}
// ================= REMOVE FROM CART =================
import Cart from "./models/CartSchema.js";

export async function removeFromCart(req, res) {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ message: "Missing userId or productId" });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.products = cart.products.filter(
      (id) => id.toString() !== productId.toString()
    );

    await cart.save();
    res.status(200).json({ message: "Product removed successfully", cart });
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ message: "Error removing product", error });
  }
}
