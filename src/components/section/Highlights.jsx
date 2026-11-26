import React from "react";
import { useContent } from "../../i18n.jsx";

/* The four boxes under the hero */
export default function Highlights() {
  const { highlights } = useContent();
  return (
    <div className="wrap">
      <ul className="strip">
        {highlights.map(([t, d]) => (
          <li key={t}><strong>{t}</strong><span>{d}</span></li>
        ))}
      </ul>
    </div>
  );
}