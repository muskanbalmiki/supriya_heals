import React from "react";
import { useContent } from "../../i18n.jsx";
import Photo from "../Photo.jsx";

export default function Meet() {
  const { meet, ui } = useContent();
  return (
    <section id="meet" className="section lavender">
      <div className="wrap meet">
        <div className="portrait">
          <Photo
            src={meet.photo}
            alt="Supriya Tambe"
            name="supriya.jpg"
            fallback={<div className="portrait-ph"><img src="/images/supriyatambe.jpeg" alt="Supriya Heals logo" /></div>}
          />
        </div>
        <div>
          <span className="eyebrow">{ui.guideEyebrow}</span>
          <h2>{meet.heading}</h2>
          <p className="script">{meet.sub}</p>
          {meet.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <a className="btn btn-gold" href="#contact">{ui.connect}</a>
        </div>
      </div>
    </section>
  );
}