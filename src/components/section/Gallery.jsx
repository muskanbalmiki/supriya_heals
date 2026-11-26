import React, { useEffect, useState } from "react";
import { images } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import Photo from "../Photo.jsx";

export default function Gallery() {
  const { gallerySection, ui } = useContent();
  const [open, setOpen] = useState(null);
  const [bad, setBad] = useState({});
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <section id="gallery" className="section lavender">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{ui.galleryEyebrow}</span>
          <h2>{gallerySection.heading}</h2>
          <p>{gallerySection.sub}</p>
        </div>
        <div className="gallery">
          {images.gallery.map((g, i) => (
            <button
             key={`${g.src}-${i}`}
              className={`g g${i + 1}`}
              disabled={bad[i]}
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${g.alt}`}
            >
              <Photo src={g.src} alt={g.alt} name={g.src.split("/").pop()} onFail={() => setBad((b) => ({ ...b, [i]: true }))} />
            </button>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="modal-back" onClick={() => setOpen(null)}>
          <img className="lightbox" src={images.gallery[open].src} alt={images.gallery[open].alt} />
        </div>
      )}
    </section>
  );
}