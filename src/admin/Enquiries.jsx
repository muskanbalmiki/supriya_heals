import React, { useState } from "react";
import { api } from "../api.js";

const waLink = (phone) => {
  const d = String(phone).replace(/\D/g, "");
  return `https://wa.me/${d.length === 10 ? `91${d}` : d}`;
};

export default function Enquiries({ items, setItems }) {
  const [filter, setFilter] = useState("all");
  const [err, setErr] = useState("");
  const shown = filter === "unread" ? items.filter((e) => !e.read) : items;

  const toggle = async (e) => {
    setErr("");
    try {
      await api.markEnquiry(e.id, !e.read);
      setItems(items.map((x) => (x.id === e.id ? { ...x, read: !x.read } : x)));
    } catch (ex) { setErr(ex.message); }
  };

  const remove = async (e) => {
    if (!window.confirm(`Delete the enquiry from ${e.name}?`)) return;
    setErr("");
    try {
      await api.deleteEnquiry(e.id);
      setItems(items.filter((x) => x.id !== e.id));
    } catch (ex) { setErr(ex.message); }
  };

  return (
    <section>
      <h1>Enquiries</h1>
      <div className="adm-tabs">
        <button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>All ({items.length})</button>
        <button className={filter === "unread" ? "on" : ""} onClick={() => setFilter("unread")}>New ({items.filter((e) => !e.read).length})</button>
      </div>
      {err && <p className="adm-err">{err}</p>}
      {shown.length === 0 && <p className="adm-muted">No enquiries here yet.</p>}
      <div className="adm-enq">
        {shown.map((e) => (
          <article key={e.id} className={e.read ? "adm-enq-item" : "adm-enq-item new"}>
            <header>
              <strong>{e.name}</strong>
              <span className="adm-chip">{e.type === "order" ? "Order" : "Enquiry"}</span>
              <time>{new Date(e.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</time>
            </header>
            <p className="adm-muted">{e.phone}{e.service ? ` · ${e.service}` : ""}</p>
            {e.message && <p className="adm-pre">{e.message}</p>}
            <footer>
              <a className="adm-btn" href={waLink(e.phone)} target="_blank" rel="noreferrer">Reply on WhatsApp</a>
              <a className="adm-btn" href={`tel:${e.phone}`}>Call</a>
              <button className="adm-btn" onClick={() => toggle(e)}>{e.read ? "Mark as new" : "Mark as read"}</button>
              <button className="adm-btn danger" onClick={() => remove(e)}>Delete</button>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}