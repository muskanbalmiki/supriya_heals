import React from "react";
import { useContent } from "../../i18n.jsx";

export default function FAQ() {
  const { faqs } = useContent();
  return (
    <section className="section lavender">
      <div className="wrap narrow">
        <div className="section-head"><h2>{faqs.heading}</h2></div>
        <div className="faq">
          {faqs.items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}