import ProductCard from "../components/ProductCard.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { products } from "../products.js";

export default function Wishlist() {
  const { wishlist } = useShop();
  if (!wishlist.length) {
    return (
      <div className="empty">
        <h1>Your wishlist is empty</h1>
        <p>Tap the heart on a product to save it for later.</p>
        <a className="btn" href="#/">Browse products</a>
      </div>
    );
  }

  return (
    <>
      <h1>Your wishlist</h1>
      <div className="grid">
        {wishlist.map(id => <ProductCard key={id} product={products.find(p => p.id === id)} />)}
      </div>
    </>
  );
}
