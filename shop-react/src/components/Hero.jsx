import ProductImage from "./ProductImage.jsx";
import { products, money } from "../products.js";

const featured = [1, 3, 8].map(id => products.find(p => p.id === id));

export default function Hero() {
  const scrollToShop = () =>
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero">
      <div className="hero-copy">
        <h1>Good things for every day</h1>
        <p>Phones, laptops, audio, cameras and smart gadgets, picked to be used and not just owned.</p>
        <button className="btn sun" onClick={scrollToShop}>Shop all products</button>
      </div>
      <div className="showcase">
        {featured.map(p => (
          <a key={p.id} href={`#/product/${p.id}`} className="show-card">
            <ProductImage product={p} />
            <span><strong>{p.name}</strong>{money(p.price)}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
