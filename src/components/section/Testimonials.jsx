import React from "react";
import { useContent } from "../../i18n.jsx";
import { waLink } from "../../utils/waLink.js";

export default function Testimonials() {
  const { testimonials, ui } = useContent();
  const items = testimonials.items;
  return (
    <section className="section tint">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{ui.testiEyebrow}</span>
          <h2>{testimonials.heading}</h2>
          <p>{testimonials.sub}</p>
        </div>
        {items.length ? (
          <div className="quote-grid">
            {items.map((t) => (
              <figure key={t.name} className="quote">
                {t.rating ? <div className="stars" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating)}</div> : null}
                <blockquote>{t.review}</blockquote>
                <figcaption><strong>{t.name}</strong>{t.service ? <span>{t.service}</span> : null}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="quote-empty">
            <p>{ui.testiEmpty}</p>
            <a className="btn btn-line" href={waLink(ui.wa.shareMsg)} target="_blank" rel="noreferrer">{ui.shareExp}</a>
          </div>
        )}
      </div>
    </section>
  );
}