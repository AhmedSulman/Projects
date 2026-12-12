import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { ShopProvider } from "./context/ShopContext.jsx";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <ShopProvider>
    <App />
  </ShopProvider>
);
