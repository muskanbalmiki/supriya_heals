import React from "react";
import { site } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import { waLink } from "../../utils/waLink.js";

export default function FloatingActions({ count, openCart }) {
  const { ui } = useContent();
  return (
    <div className="fab-stack">
      <button className="fab fab-cart" onClick={openCart} aria-label={`Open cart, ${count} items`}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
        {count > 0 && <span className="badge">{count}</span>}
      </button>
      <a className="fab fab-wa" href={waLink(ui.wa.general)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.500l1.200-4.300A8.500 8.500 0 1 1 20.500 12z" /><path d="M9 9.200c.3 2.500 2.500 4.800 5.800 5.800l1.200-1.500-2-1-.9.900c-.9-.4-1.700-1.200-2.200-2.200l.9-.8-1-2z" /></svg>
      </a>
      <a className="fab fab-call" href={`tel:+${site.whatsappNumber}`} aria-label="Call us">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
      </a>
    </div>
  );
}