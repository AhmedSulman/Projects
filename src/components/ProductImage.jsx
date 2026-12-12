import { useState } from "react";


export default function ProductImage({ product, className = "picture" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={className}>
      {failed || !product.image
        ? product.icon
        : <img src={product.image} alt={product.name} loading="lazy" onError={() => setFailed(true)} />}
    </div>
  );
}
