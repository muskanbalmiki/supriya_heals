import React, { useEffect, useState } from "react";
import { useContent } from "../i18n.jsx";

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