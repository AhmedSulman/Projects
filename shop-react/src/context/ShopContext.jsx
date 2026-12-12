import { createContext, useContext, useEffect, useState } from "react";
import { products } from "../products.js";

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);


function useStored(key) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked */ }
  }, [key, value]);
  return [value, setValue];
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useStored("cart");             
  const [wishlist, setWishlist] = useStored("wishlist"); 

  
  const [toast, setToast] = useState(null);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = id => {
    setToast({ text: `${products.find(p => p.id === id).name} added to cart` });
    setCart(prev => prev.some(i => i.id === id)
      ? prev.map(i => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
      : [...prev, { id, qty: 1 }]);
  };

  const changeQty = (id, amount) =>
    setCart(prev => prev
      .map(i => (i.id === id ? { ...i, qty: i.qty + amount } : i))
      .filter(i => i.qty > 0));

  const removeFromCart = id => setCart(prev => prev.filter(i => i.id !== id));
  const clearCart = () => setCart([]);

  const toggleWishlist = id =>
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  
  const cartItems = cart.map(i => ({ ...products.find(p => p.id === i.id), qty: i.qty }));
  const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = cartItems.reduce((sum, i) => sum + i.qty, 0);

  const value = {
    cartItems, total, count, wishlist,
    addToCart, changeQty, removeFromCart, clearCart, toggleWishlist,
  };
  return (
    <ShopContext.Provider value={value}>
      {children}
      <div role="status">
        {toast && <div className="toast">{toast.text} <a href="#/cart">View cart</a></div>}
      </div>
    </ShopContext.Provider>
  );
}
