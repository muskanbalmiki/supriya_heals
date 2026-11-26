import React from "react";
import { useContent } from "../../i18n.jsx";
import { ServiceIcon } from "../Art.jsx";

export default function QuickServices() {
  const { services, ui } = useContent();
  return (
    <section className="quick-services" aria-label="Services">
      <div className="wrap quick-row">
        {services.items.map((s) => (
          <a key={s.title} href="#services" className="quick-item">
            <span className="quick-ic"><ServiceIcon name={s.icon} /></span>
            <span>{s.title}</span>
          </a>
        ))}
        <a href="#/shop" className="quick-item">
          <span className="quick-ic">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
          </span>
          <span>{ui.shopCrystals}</span>
        </a>
      </div>
    </section>
  );
}