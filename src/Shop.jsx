
import React, { useEffect, useMemo, useState } from "react";
import { site } from "./content.js";
import { useContent, useLang } from "./i18n.jsx";
import Photo from "./components/Photo.jsx";
import "./products.css";

export const money = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

const img = (p) => `/images/products/${p.id}.jpg`;

/* ---------- cart (saved in the browser) ---------- */
export function useCart() {
  const { shop } = useContent();
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sh-cart")) || []; } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem("sh-cart", JSON.stringify(items)); } catch { /* ignore */ }
  }, [items]);

  const add = (id, qty = 1) =>
    setItems((cur) => cur.some((i) => i.id === id)
      ? cur.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
      : [...cur, { id, qty }]);
  const setQty = (id, qty) =>
    setItems((cur) => (qty < 1 ? cur.filter((i) => i.id !== id) : cur.map((i) => (i.id === id ? { ...i, qty } : i))));
  const remove = (id) => setItems((cur) => cur.filter((i) => i.id !== id));
  const clear = () => setItems([]);

  const byId = (id) => shop.products.find((p) => p.id === id);
  const lines = items.map((i) => ({ ...i, product: byId(i.id) })).filter((l) => l.product);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.product.price, 0);
  return { lines, count, total, add, setQty, remove, clear };
}

/* ---------- product card ---------- */
export function ProductCard({ p, onView, onAdd, className = "" }) {
  const { ui } = useContent();
  const [added, setAdded] = useState(false);
  const add = () => { onAdd(p.id); setAdded(true); setTimeout(() => setAdded(false), 1300); };
  return (
    <article className={`product ${className}`}>
      <button className="product-photo" onClick={() => onView(p)} aria-label={`View ${p.name}`}>
        <Photo src={img(p)} alt={p.name} name={`products/${p.id}.jpg`} />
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
export function ShopMarquee({ onView, onAdd }) {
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
export function ShopPage({ onView, onAdd }) {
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
export function QuickView({ p, onClose, onAdd }) {
  const { shop, ui } = useContent();
  const [qty, setQty] = useState(1);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!p) return null;
  // const ask = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`${ui.shop.askMsg} ${p.name}`)}`;
  const wa = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(`${ui.shop.orderHello}\n${qty} x ${p.name} (${money(p.price * qty)})`)}`;
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="qv" role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}>
        <div className="qv-photo"><Photo src={img(p)} alt={p.name} name={`products/${p.id}.jpg`} /></div>
        <div className="qv-body">
          <span className="product-cat">{p.category}</span>
          <h3>{p.name}</h3>
          {p.author && <span className="product-by">{ui.shop.by} {p.author}</span>}
          <strong className="price big">{money(p.price)}</strong>
          <p>{p.text}</p>
          {p.details && <p className="product-details">{p.details}</p>}
          <div className="qty">
            <button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span>{qty}</span>
            <button aria-label="Increase" onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <div className="btn-row" style={{ marginTop: "1rem" }}>
            <button className="btn btn-gold" onClick={() => { onAdd(p.id, qty); onClose(); }}>{ui.shop.addCart}</button>
            <a className="btn btn-line" href={wa} target="_blank" rel="noreferrer">{ui.shop.orderWA}</a>
          </div>
          {/* <a className="ask-link" href={ask} target="_blank" rel="noopener noreferrer">
            <span>{ui.shop.askQ}</span> {ui.shop.askHere}
          </a> */}
          <p className="shop-note">{shop.note}</p>
        </div>
        <button className="qv-close" onClick={onClose} aria-label="Close">×</button>
      </div>
    </div>
  );
}

/* ---------- cart drawer ---------- */
export function CartDrawer({ open, onClose, cart }) {
  const { ui } = useContent();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const order = (e) => {
    e.preventDefault();
    const text = [
      ui.shop.orderIntro,
      ...cart.lines.map((l) => `• ${l.qty} x ${l.product.name} - ${money(l.qty * l.product.price)}`),
      `${ui.shop.total}: ${money(cart.total)}`,
      "",
      `${ui.shop.nameL} ${form.name}`,
      `${ui.shop.phoneL} ${form.phone}`,
      form.address ? `${ui.shop.deliveryAddr} ${form.address}` : "",
    ].filter((x) => x !== "").join("\n");
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className={open ? "drawer-wrap open" : "drawer-wrap"} aria-hidden={!open}>
      <div className="drawer-back" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="Your cart">
        <div className="drawer-head">
          <h3>{ui.shop.cart} ({cart.count})</h3>
          <button onClick={onClose} aria-label="Close cart">×</button>
        </div>
        {cart.lines.length === 0 ? (
          <div className="drawer-empty">
            <p>{ui.shop.cartEmpty}</p>
            <a className="btn btn-gold btn-sm" href="#/shop" onClick={onClose}>{ui.shop.browse}</a>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.lines.map(({ product: p, qty }) => (
                <li key={p.id}>
                  <div className="cart-thumb"><Photo src={img(p)} alt="" /></div>
                  <div className="cart-info">
                    <strong>{p.name}</strong>
                    <span>{money(p.price)}</span>
                    <div className="qty sm">
                      <button aria-label="Decrease" onClick={() => cart.setQty(p.id, qty - 1)}>−</button>
                      <span>{qty}</span>
                      <button aria-label="Increase" onClick={() => cart.setQty(p.id, qty + 1)}>+</button>
                    </div>
                  </div>
                  <button className="cart-x" onClick={() => cart.remove(p.id)} aria-label={`${ui.shop.remove} ${p.name}`}>{ui.shop.remove}</button>
                </li>
              ))}
            </ul>
            <form className="drawer-foot" onSubmit={order}>
              <div className="total"><span>{ui.shop.total}</span><strong>{money(cart.total)}</strong></div>
              <input required placeholder={ui.shop.yourName} value={form.name} onChange={set("name")} autoComplete="name" />
              <input required type="tel" placeholder={ui.shop.phoneNumber} value={form.phone} onChange={set("phone")} autoComplete="tel" />
              <textarea rows="2" placeholder={ui.shop.address} value={form.address} onChange={set("address")} />
              <button className="btn btn-gold" type="submit">{ui.shop.placeOrder}</button>
              <p className="shop-note">{ui.shop.orderNote}</p>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}