import Icon from "./Icon.jsx";
import ProductImage from "./ProductImage.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { money } from "../products.js";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const saved = wishlist.includes(product.id);
  return (
    <article className="card">
      <div className="card-media">
        <a href={`#/product/${product.id}`}>
          <ProductImage product={product} />
        </a>
        <button className={saved ? "heart saved" : "heart"} aria-label="Toggle wishlist"
          aria-pressed={saved} onClick={() => toggleWishlist(product.id)}>
          <Icon name="heart" filled={saved} />
        </button>
      </div>
      <div className="card-title">
        <h3><a href={`#/product/${product.id}`}>{product.name}</a></h3>
        <p className="price">{money(product.price)}</p>
      </div>
      <p className="meta">
        <span>{product.category}</span>
        <span className="rating"><Icon name="star" filled /> {product.rating}</span>
      </p>
      <button className="btn outline" onClick={() => addToCart(product.id)}>Add to cart</button>
    </article>
  );
}
