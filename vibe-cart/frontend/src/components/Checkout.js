import React, { useState } from "react";
import axios from "axios";

const Checkout = ({ cart, refresh }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [receipt, setReceipt] = useState(null);

  const handleCheckout = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/cart/checkout", { cartItems: cart });
      setReceipt(res.data);
      // Optionally clear cart by calling backend to delete items
      if (refresh) refresh();
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    }
  };

  return (
    <div style={{ marginTop: 18 }}>
      <h2>Checkout</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
      <button onClick={handleCheckout} style={{ padding: '8px 12px' }}>Checkout</button>

      {receipt && (
        <div style={{ marginTop: 12, padding: 10, border: '1px solid #ccc', borderRadius: 6 }}>
          <h3>Receipt</h3>
          <div>Total: ₹{receipt.total}</div>
          <div>Time: {new Date(receipt.timestamp).toLocaleString()}</div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
