import React from "react";
import { useContent } from "../../i18n.jsx";
import Photo from "../Photo.jsx";

export default function About() {
  const { about, ui } = useContent();
  return (
    <section id="about" className="section about">
      <div className="wrap about-grid">
        <div className="collage">
          <Photo className="c1" src="/images/about1.jpeg" alt="Healing space with chakra lotus artwork" name="about1.jpeg" />
          <Photo className="c2" src="/images/about2.jpeg" alt="Reiki healing session" name="about2.jpeg" />
        </div>
        <div>
          <span className="eyebrow">{ui.aboutEyebrow}</span>
          <h2>{about.heading}</h2>
          {about.paragraphs.map((p) => <p key={p} className="lead">{p}</p>)}
          <a className="btn btn-line" href="#meet">{ui.knowMore}</a>
        </div>
      </div>
    </section>
  );
}