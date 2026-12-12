import Hero from "../components/Hero.jsx";
import Icon from "../components/Icon.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../products.js";

const categories = ["All", ...new Set(products.map(p => p.category))];

const sorters = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  name: (a, b) => a.name.localeCompare(b.name),
};

export default function Home({ filters, setFilters }) {
  const update = e => setFilters({ ...filters, [e.target.name]: e.target.value });

  const text = filters.search.trim().toLowerCase();
  const list = products.filter(p =>
    p.name.toLowerCase().includes(text) &&
    (filters.category === "All" || p.category === filters.category) &&
    (filters.maxPrice === "" || p.price <= Number(filters.maxPrice))
  );
  if (sorters[filters.sort]) list.sort(sorters[filters.sort]);

  return (
    <>
      <Hero />
      <section id="shop">
        <h2>Shop the collection</h2>
        <div className="chips" role="group" aria-label="Category">
          {categories.map(c => (
            <button key={c} className="chip" aria-pressed={filters.category === c}
              onClick={() => setFilters({ ...filters, category: c })}>
              {c}
            </button>
          ))}
        </div>
        <div className="filters">
          <div className="search">
            <Icon name="search" />
            <input id="search" name="search" placeholder="Search products" aria-label="Search"
              value={filters.search} onChange={update} />
          </div>
          <input type="number" min="0" name="maxPrice" placeholder="Max price" aria-label="Max price"
            value={filters.maxPrice} onChange={update} />
          <select name="sort" aria-label="Sort" value={filters.sort} onChange={update}>
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Name: A-Z</option>
          </select>
        </div>
        {list.length ? (
          <div className="grid">
            {list.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty">
            <p>No products match these filters.</p>
            <button className="btn" onClick={() =>
              setFilters({ search: "", category: "All", maxPrice: "", sort: "default" })}>
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}
