import React, { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import FoodList from "./components/FoodList";
import Cart from "./components/Cart";
import Login from "./components/Login";
import foodsData from "./data/foods";
import "./App.css";

function getImageFor(query) {
  return `https://source.unsplash.com/600x400/?${encodeURIComponent(query + " food")}`;
}

export default function App() {
  const initialFoods = useMemo(
    () => foodsData.map((f) => ({ ...f, imageUrl: getImageFor(f.name) })),
    []
  );

  const [foods] = useState(initialFoods);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null); // login state

  const filtered = foods.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found)
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((p) => p.id !== id));

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="app-root">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onSearch={setSearch}
        username={user}
      />

      <main className="container">
        <h1 className="page-title">Delish — Food Delivery (Mini)</h1>
        <FoodList foods={filtered} addToCart={addToCart} />
      </main>

      <Cart
        isOpen={isCartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        total={total}
        updateQty={updateQty}
        removeFromCart={removeFromCart}
      />
    </div>
  );
}
