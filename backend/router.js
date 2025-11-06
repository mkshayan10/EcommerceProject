import { Router } from "express";
import * as rh from "./reqhandler.js";




const router = Router();


router.post("/register", rh.register);
router.post("/login", rh.login);
router.post("/addproduct", rh.addProduct);
router.get("/products", rh.getProducts);
router.post("/addtocart", rh.addToCart);
router.get("/cart/:userId", rh.getCart);
router.post("/removefromcart", rh.removeFromCart);






export default router;
