import React, { useEffect, useState } from "react";
import { site } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import Photo from "../Photo.jsx";
import { money } from "../../utils/money.js";
import { productImage } from "../../utils/productImage.js";

export default function QuickView({ p, onClose, onAdd }) {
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
        <div className="qv-photo"><Photo src={productImage(p)} alt={p.name} name={`products/${p.id}.jpg`} /></div>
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