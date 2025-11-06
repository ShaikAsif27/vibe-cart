import React from "react";
import axios from "axios";

const Cart = ({ cart, total, refresh }) => {
  const removeItem = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${id}`);
      refresh();
    } catch (err) {
      console.error(err);
      alert("Failed to remove item");
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Your Cart</h2>
      {cart.length === 0 && <p>No items in cart</p>}
      {cart.map(i => (
        <div key={i._id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #eee', padding: '8px 0' }}>
          <div>
            <div style={{ fontWeight: 600 }}>{i.product.name}</div>
            <div>Qty: {i.qty} • ₹{i.product.price} • Line: ₹{i.lineTotal}</div>
          </div>
          <div>
            <button onClick={() => removeItem(i._id)} style={{ color: 'red' }}>Remove</button>
          </div>
        </div>
      ))}
      <h3 style={{ marginTop: 8 }}>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
