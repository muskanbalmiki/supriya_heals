import React from "react";
import { site } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import { waLink } from "../../utils/waLink.js";

/* Thin bar at the very top: phone, email, WhatsApp */
export default function TopBar() {
  const { ui } = useContent();
  return (
    <div className="topbar">
      <div className="topbar-in">
        <a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <a className="topbar-wa" href={waLink(ui.wa.general)} target="_blank" rel="noreferrer">{ui.chat}</a>
      </div>
    </div>
  );
}