import { useState } from "react";
import Cart from "./Cart.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { money } from "../products.js";

export default function Checkout() {
  const { cartItems, total, clearCart } = useShop();
  const [placed, setPlaced] = useState(false);

  const submit = e => {
    e.preventDefault();
    clearCart();
    setPlaced(true);
  };

  if (placed) {
    return (
      <div className="empty">
        <h1>Order placed</h1>
        <p>This is a demo, so no real order or payment was made.</p>
        <a className="btn" href="#/">Continue shopping</a>
      </div>
    );
  }
  if (!cartItems.length) return <Cart />;

  return (
    <>
      <h1>Checkout</h1>
      <div className="split">
        <form className="checkout-form" onSubmit={submit}>
          <label>Full name <input name="name" required minLength={3} /></label>
          <label>Email <input name="email" type="email" required /></label>
          <label>Phone <input name="phone" type="tel" required pattern="[0-9+ \-]{7,15}" /></label>
          <label>Address <textarea name="address" required rows={3} /></label>
          <label>City <input name="city" required /></label>
          <label>Payment method
            <select name="payment">
              <option>Cash on Delivery</option>
              <option>Bank Transfer</option>
            </select>
          </label>
          <button type="submit" className="btn">Place order</button>
        </form>
        <aside className="summary">
          <h3>Order summary</h3>
          {cartItems.map(i => (
            <div className="sum-row" key={i.id}>
              <span>{i.name} × {i.qty}</span>
              <span>{money(i.price * i.qty)}</span>
            </div>
          ))}
                    <div className="sum-row total"><span>Total</span><span>{money(total)}</span></div>
        </aside>
      </div>
    </>
  );
}
