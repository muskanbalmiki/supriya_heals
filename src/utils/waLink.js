import { site } from "../data/content.js";

/* Link that opens WhatsApp with a ready message */
export const waLink = (text = "") =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;