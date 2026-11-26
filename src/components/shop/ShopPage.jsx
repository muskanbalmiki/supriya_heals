import React, { useEffect, useMemo, useState } from "react";
import { useContent, useLang } from "../../i18n.jsx";
import Photo from "../Photo.jsx";
import ProductCard from "../../ProductCard.jsx";

export default function ShopPage({ onView, onAdd }) {
  const { shop, ui } = useContent();
  const { lang } = useLang();
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  useEffect(() => setCat("All"), [lang]);

  const list = useMemo(() => {
    let l = shop.products.filter((p) =>
      (cat === "All" || p.category === cat) &&
      (p.name + " " + p.category).toLowerCase().includes(q.trim().toLowerCase()));
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [shop, cat, q, sort]);

  return (
    <>
      <section className="shop-banner">
        <div className="shop-banner-text">
          <span className="eyebrow">{ui.shop.bannerEyebrow}</span>
          <h1>{shop.bannerTitle}</h1>
          <span className="rule"><i /></span>
          <p>{shop.bannerText}</p>
          <a className="btn btn-gold" href="#products">{ui.shop.collection}</a>
        </div>
        <div className="shop-banner-photo">
          <Photo src="/images/about1.jpeg" alt="Our crystal collection" name="products/shop-hero.jpg" />
        </div>
      </section>

      <section id="products" className="section shop-page light">
        <div className="wrap">
          <div className="chips" role="tablist" aria-label="Product categories">
            {["All", ...shop.categories].map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? "chip on" : "chip"} onClick={() => setCat(c)}>{c === "All" ? ui.shop.all : c}</button>
            ))}
          </div>
          <div className="shop-tools">
            <input type="search" placeholder={ui.shop.search} aria-label={ui.shop.search} value={q} onChange={(e) => setQ(e.target.value)} />
            <label>{ui.shop.sortBy}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="featured">{ui.shop.featured}</option>
                <option value="low">{ui.shop.low}</option>
                <option value="high">{ui.shop.high}</option>
              </select>
            </label>
          </div>
          {list.length ? (
            <div className="product-grid">
              {list.map((p) => <ProductCard key={p.id} p={p} onView={onView} onAdd={onAdd} />)}
            </div>
          ) : (
            <p className="empty">{ui.shop.empty}</p>
          )}
          <p className="shop-note">{shop.note}</p>
        </div>
      </section>
    </>
  );
}

/* ---------- quick view ---------- */