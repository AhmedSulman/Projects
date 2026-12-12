import { useEffect, useState } from "react";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./pages/Cart.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Checkout from "./pages/Checkout.jsx";


function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return hash;
}

export default function App() {
  const [, page, id] = useHash().split("/");
  
  const [filters, setFilters] = useState({ search: "", category: "All", maxPrice: "", sort: "default" });

  useEffect(() => { window.scrollTo(0, 0); }, [page, id]);

  let view;
  if (page === "product") view = <ProductDetails id={Number(id)} />;
  else if (page === "cart") view = <Cart />;
  else if (page === "wishlist") view = <Wishlist />;
  else if (page === "checkout") view = <Checkout />;
  else view = <Home filters={filters} setFilters={setFilters} />;

  return (
    <>
      <Header page={page} />
      <main className="wrap">{view}</main>
      <Footer />
    </>
  );
}
