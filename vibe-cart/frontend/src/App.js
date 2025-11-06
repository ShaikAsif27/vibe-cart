import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
    loadCart();
  }, []);

  const loadCart = () => {
    axios.get("http://localhost:5000/api/cart")
      .then(res => {
        setCart(res.data.items || []);
        setTotal(res.data.total || 0);
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 16 }}>
      <h1 style={{ textAlign: 'center' }}>🛒 Vibe Commerce Cart</h1>
      <ProductList products={products} refresh={loadCart} />
      <Cart cart={cart} total={total} refresh={loadCart} />
      <Checkout cart={cart} refresh={loadCart} />
    </div>
  );
}

export default App;
