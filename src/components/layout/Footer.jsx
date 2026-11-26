import React from "react";
import { site } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import { SocialIcon } from "../Art.jsx";
import { NAV_HREFS } from "../../utils/nav.js";

export default function Footer({ openLegal }) {
  const { site: S, services, ui } = useContent();
  const socials = [
    ["instagram", site.instagram],
    ["facebook", site.facebook],
    ["youtube", site.youtube],
  ].filter(([, url]) => url);

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <img className="footer-logo" src="/logo.jpg" alt="Supriya Heals" />
          <p>{S.shortDescription}</p>
        </div>
        <div>
          <h4>{ui.footer.quickLinks}</h4>
          <ul>{NAV_HREFS.map((h, i) => <li key={h}><a href={h}>{ui.nav[i]}</a></li>)}</ul>
        </div>
        <div>
          <h4>{ui.footer.services}</h4>
          <ul>
            {services.items.slice(0, 4).map((s) => (
              <li key={s.title}><a href="#services">{s.title}</a></li>
            ))}
            <li><a href="#/shop">{ui.shopCrystals}</a></li>
          </ul>
        </div>
        <div>
          <h4>{ui.footer.contact}</h4>
          <ul>
            <li><a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <div className="social">
            {socials.map(([n, url]) => (
              <a key={n} href={url} target="_blank" rel="noreferrer" aria-label={n}><SocialIcon name={n} /></a>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap footer-base">
        <div className="legal-links">
          <button onClick={() => openLegal("privacy")}>{ui.footer.privacy}</button>
          <button onClick={() => openLegal("terms")}>{ui.footer.terms}</button>
          <button onClick={() => openLegal("disclaimer")}>{ui.footer.disclaimer}</button>
        </div>
        <p>{ui.footer.copyright}</p>
      </div>
    </footer>
  );
}