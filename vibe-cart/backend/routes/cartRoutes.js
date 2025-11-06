import express from "express";
import { addToCart, removeFromCart, getCart, checkout } from "../controllers/cartController.js";
const router = express.Router();

router.post("/", addToCart);
router.delete("/:id", removeFromCart);
router.get("/", getCart);
router.post("/checkout", checkout);

export default router;
