import React, { useState } from "react";
import { useContent } from "./i18n.jsx";
import Photo from "./components/Photo.jsx";
import { money } from "./utils/money.js";
import { productImage } from "./utils/productImage.js";

export default function ProductCard({ p, onView, onAdd, className = "" }) {
  const { ui } = useContent();
  const [added, setAdded] = useState(false);
  const add = () => { onAdd(p.id); setAdded(true); setTimeout(() => setAdded(false), 1300); };
  return (
    <article className={`product ${className}`}>
      <button className="product-photo" onClick={() => onView(p)} aria-label={`View ${p.name}`}>
        <Photo src={productImage(p)} alt={p.name} name={`products/${p.id}.jpg`} />
        <span className="quick">{ui.shop.quickView}</span>
      </button>
      <div className="product-body">
        <span className="product-cat">{p.category}</span>
        <h3>{p.name}</h3>
        {p.author && <span className="product-by">{ui.shop.by} {p.author}</span>}
        <div className="product-row">
          <strong className="price">{money(p.price)}</strong>
          <button className={`btn btn-gold btn-sm ${added ? "done" : ""}`} onClick={add}>
            {added ? ui.shop.added : ui.shop.addCart}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ---------- home page: marquee of products ---------- */