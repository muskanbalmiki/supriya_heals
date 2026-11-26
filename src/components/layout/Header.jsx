import React, { useState } from "react";
import { useContent, useLang, LANGS } from "../../i18n.jsx";
import { NAV_HREFS } from "../../utils/nav.js";

export default function Header({ count, openCart }) {
  const { ui } = useContent();
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <span className="brand-logo"><img src="/logo.jpg" alt="" /></span>
        <span className="brand-name">Supriya <em>Heals</em></span>
      </a>
      <div className="lang" role="group" aria-label="Language">
        {LANGS.map(([code, label]) => (
          <button key={code} className={lang === code ? "on" : ""} onClick={() => setLang(code)}>{label}</button>
        ))}
      </div>
      <button className="cart-btn" onClick={openCart} aria-label={`Open cart, ${count} items`}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
        {count > 0 && <span className="badge">{count}</span>}
      </button>
      <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
        <span className="sr">Menu</span>
        <span className="bars" />
      </button>
      <nav id="nav" className={open ? "nav open" : "nav"}>
        {NAV_HREFS.map((href, i) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{ui.nav[i]}</a>
        ))}
        <a className="btn btn-gold btn-sm" href="#contact" onClick={() => setOpen(false)}>{ui.book}</a>
      </nav>
    </header>
  );
}