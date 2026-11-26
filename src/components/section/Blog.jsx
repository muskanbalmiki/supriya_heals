import React from "react";
import { site, images } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import Photo from "../Photo.jsx";

export default function Blog() {
  const { blog, ui } = useContent();
  return (
    <section id="blog" className="section">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">{ui.blogEyebrow}</span>
          <h2>{blog.heading}</h2>
          <p>{blog.sub}</p>
        </div>
      </div>
      <div className="blog-scroll" tabIndex={0} aria-label="Blog articles">
        {blog.categories.map((c, i) => (
          <a key={c} className="post" href={site.instagram} target="_blank" rel="noreferrer">
            <Photo src={images.blog[i]} alt={c} name={`blog-${i + 1}.jpg`} />
            <div className="post-body">
              <span className="post-tag">{ui.article}</span>
              <h3>{c}</h3>
              <span className="text-link">{ui.readMore}</span>
            </div>
          </a>
        ))}
      </div>
      <div className="center"><a className="btn btn-line" href={site.instagram} target="_blank" rel="noreferrer">{ui.exploreAll}</a></div>
    </section>
  );
}