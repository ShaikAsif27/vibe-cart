import React from "react";
import axios from "axios";

const ProductList = ({ products, refresh }) => {
  const addToCart = async (id) => {
    try {
      await axios.post("http://localhost:5000/api/cart", { productId: id, qty: 1 });
      refresh();
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 12, marginTop: 16 }}>
      {products.map(p => (
        <div key={p._id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <button onClick={() => addToCart(p._id)} style={{ padding: '6px 10px' }}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
