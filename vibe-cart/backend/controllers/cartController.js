import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({ message: "productId and qty required" });

    const existing = await Cart.findOne({ productId });
    if (existing) {
      existing.qty += Number(qty);
      await existing.save();
      return res.json(existing);
    }
    const newItem = new Cart({ productId, qty });
    await newItem.save();
    res.json(newItem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const id = req.params.id;
    await Cart.findByIdAndDelete(id);
    res.json({ message: "Item removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getCart = async (req, res) => {
  try {
    const items = await Cart.find().lean();
    let total = 0;
    const detailed = [];
    for (const item of items) {
      const product = await Product.findById(item.productId).lean();
      if (!product) continue;
      const lineTotal = product.price * item.qty;
      total += lineTotal;
      detailed.push({
        _id: item._id,
        product: { _id: product._id, name: product.name, price: product.price },
        qty: item.qty,
        lineTotal
      });
    }
    res.json({ items: detailed, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const checkout = async (req, res) => {
  try {
    const { cartItems } = req.body;
    if (!Array.isArray(cartItems)) return res.status(400).json({ message: "cartItems must be an array" });
    const total = cartItems.reduce((sum, i) => sum + (i.product?.price ?? i.price ?? 0) * (i.qty ?? 0), 0);
    const timestamp = new Date().toISOString();
    // Optionally clear cart here: await Cart.deleteMany({});
    res.json({ total, timestamp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
