import Icon from "../components/Icon.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductImage from "../components/ProductImage.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { products, money } from "../products.js";

export default function ProductDetails({ id }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const product = products.find(p => p.id === id);
  if (!product) return <p>Product not found.</p>;

  const saved = wishlist.includes(id);
  const related = products.filter(p => p.id !== id)
    .sort((a, b) => (b.category === product.category) - (a.category === product.category))
    .slice(0, 4);

  return (
    <>
      <a className="back" href="#/">Back to all products</a>
      <div className="details">
        <ProductImage key={product.id} product={product} />
        <div className="info">
          <h1>{product.name}</h1>
          <p className="meta">
            <span>{product.category}</span>
            <span className="rating"><Icon name="star" filled /> {product.rating} out of 5</span>
          </p>
          <p className="big-price">{money(product.price)}</p>
          <p className="lead">{product.description}</p>
          <div className="actions">
            <button className="btn" onClick={() => addToCart(id)}>Add to cart</button>
            <button className="btn outline" onClick={() => toggleWishlist(id)}>
              <Icon name="heart" filled={saved} /> {saved ? "Remove from wishlist" : "Add to wishlist"}
            </button>
          </div>
        </div>
      </div>
      <h2>You may also like</h2>
      <div className="grid">
        {related.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
