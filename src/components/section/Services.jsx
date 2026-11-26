import React from "react";
import { images } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import { ServiceIcon } from "../Art.jsx";
import Photo from "../Photo.jsx";

export default function Services({ onPick }) {
  const { services, ui } = useContent();
  return (
    <section id="services" className="section tint">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{ui.servicesEyebrow}</span>
          <h2>{services.heading}</h2>
          <p>{services.sub}</p>
        </div>
        <div className="service-grid">
          {services.items.map((s) => {
            // works with one photo ("/a.jpg") or several (["/a.jpg", "/b.jpg"])
            const pics = [].concat(images.services[s.icon] || []);
            return (
              <article key={s.title} className="service">
                <div className={pics.length > 1 ? "service-photo multi" : "service-photo"}>
                  {pics.length ? (
                    pics.map((src, i) => (
                      <Photo
                        key={src}
                        className="sp"
                        src={src}
                        alt={`${s.title} ${i + 1}`}
                        name={src.split("/").pop()}
                      />
                    ))
                  ) : (
                    <Photo className="sp" src="" alt={s.title} name={`service-${s.icon}.jpg`} />
                  )}
                  <span className="service-icon"><ServiceIcon name={s.icon} /></span>
                </div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a className="btn btn-gold btn-sm" href="#contact" onClick={() => onPick(s.title)}>{ui.bookNow}</a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}