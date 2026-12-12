import Icon from "./Icon.jsx";
import { useShop } from "../context/ShopContext.jsx";

export default function Header({ page }) {
  const { count, wishlist } = useShop();
  const current = name => (page === name ? "page" : undefined);
  return (
    <header className="site-header">
      <div className="wrap bar">
        <a href="#/" className="logo">ShopEasy</a>
        <nav aria-label="Main">
          <a href="#/" aria-current={!page ? "page" : undefined}>Shop</a>
          <a href="#/wishlist" aria-current={current("wishlist")}>
            <Icon name="heart" /> <span className="nav-text">Wishlist</span>
            <b className="badge">{wishlist.length}</b>
          </a>
          <a href="#/cart" aria-current={current("cart")}>
            <Icon name="bag" /> <span className="nav-text">Cart</span>
            <b className="badge">{count}</b>
          </a>
        </nav>
      </div>
    </header>
  );
}
