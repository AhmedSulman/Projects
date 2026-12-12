import ProductImage from "../components/ProductImage.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { money } from "../products.js";

export default function Cart() {
  const { cartItems, total, changeQty, removeFromCart } = useShop();

  if (!cartItems.length) {
    return (
      <div className="empty">
        <h1>Your cart is empty</h1>
        <p>Add something you like and it will show up here.</p>
        <a className="btn" href="#/">Start shopping</a>
      </div>
    );
  }

  return (
    <>
      <h1>Your cart</h1>
      <div className="split">
        <ul className="lines">
          {cartItems.map(item => (
            <li key={item.id}>
              <ProductImage product={item} className="thumb" />
              <div className="line-name">
                <a href={`#/product/${item.id}`}>{item.name}</a>
                <span>{money(item.price)} each</span>
                <button className="link" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
              <div className="qty">
                <button aria-label="Decrease" onClick={() => changeQty(item.id, -1)}>−</button>
                <span>{item.qty}</span>
                <button aria-label="Increase" onClick={() => changeQty(item.id, 1)}>+</button>
              </div>
              <strong>{money(item.price * item.qty)}</strong>
            </li>
          ))}
        </ul>
        <aside className="summary">
          <h3>Order summary</h3>
          <div className="sum-row total"><span>Total</span><span>{money(total)}</span></div>
          <a className="btn sun" href="#/checkout">Proceed to checkout</a>
        </aside>
      </div>
    </>
  );
}
