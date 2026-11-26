import React from "react";
import { useContent } from "../../i18n.jsx";

export default function Process() {
  const { process } = useContent();
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><h2>{process.heading}</h2></div>
        <ol className="steps">
          {process.steps.map(([t, d], i) => (
            <li key={t}>
              <span className="step-no">{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}