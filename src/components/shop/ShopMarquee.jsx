import React from "react";
import { useContent } from "../../i18n.jsx";
import ProductCard from "../../ProductCard.jsx";

export default function ShopMarquee({ onView, onAdd }) {
  const { shop, ui } = useContent();
  const list = shop.products;
  return (
    <section id="shop" className="section shop-home light">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{ui.shop.eyebrow}</span>
          <h2>{shop.homeHeading}</h2>
          <p>{shop.homeSub}</p>
        </div>
      </div>
      <div className="marquee" aria-label="Featured products">
        <div className="marquee-track">
          {list.map((p) => <ProductCard key={p.id} p={p} onView={onView} onAdd={onAdd} />)}
          <div className="marquee-copy" aria-hidden="true">
            {list.map((p) => <ProductCard key={p.id} p={p} onView={onView} onAdd={onAdd} />)}
          </div>
        </div>
      </div>
      <div className="center"><a className="btn btn-gold" href="#/shop">{ui.shop.viewAll}</a></div>
    </section>
  );
}

/* ---------- full products page ---------- */