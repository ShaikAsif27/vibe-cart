import Product from "../models/productModel.js";

export const getProducts = async (req, res) => {
  try {
    let products = await Product.find();
    if (products.length === 0) {
      await Product.insertMany([
        { name: "Vibe Headphones", price: 1999 },
        { name: "Wireless Mouse", price: 599 },
        { name: "Bluetooth Speaker", price: 1299 },
        { name: "Gaming Keyboard", price: 999 },
        { name: "Smartwatch", price: 2499 }
      ]);
    }
    products = await Product.find();
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
