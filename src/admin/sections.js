import { buildContent } from "../contentStore.js";

/* Set to true while a form has unsaved changes (used to warn before leaving). */
export const guard = { dirty: false };

export const SITE_KEYS = ["whatsappNumber", "phoneDisplay", "email", "instagram", "facebook", "youtube"];

/* scope "lang"   = edited separately for English / Marathi / Hindi
   scope "shared" = one value for all languages (photos, phone number, social links)
   Options:
     anchor      where the live preview scrolls to
     pairLabels  names for the two boxes of [title, text] rows
     lock        true = cannot add/remove rows;  "all" = cannot add/remove/reorder
     blank       what a new row looks like when the list is empty
     optional    extra fields offered on list items
     pick        only show these keys of the section
     imageMode   every text box is a photo field                                  */
const lang = (key, label, extra = {}) => ({ id: `lang:${key}`, scope: "lang", key, label, ...extra });
const shared = (key, label, extra = {}) => ({ id: `shared:${key}`, scope: "shared", key, label, ...extra });

export const GROUPS = [
  {
    title: "Home page",
    items: [
      lang("hero", "Hero (top banner)", { anchor: "#home" }),
      lang("highlights", "Highlights strip", { anchor: "#home", pairLabels: ["Title", "Subtitle"] }),
      lang("about", "About us", { anchor: "#about" }),
      lang("services", "Services", { anchor: "#services", lock: true, hint: "Service names and text can be edited. The list itself is fixed because each service has its own icon." }),
      lang("why", "Why choose us", { pairLabels: ["Title", "Text"] }),
      lang("meet", "Meet Supriya", { anchor: "#meet" }),
      lang("process", "How it works", { pairLabels: ["Step title", "Description"] }),
      lang("gallerySection", "Gallery heading", { anchor: "#gallery" }),
      lang("testimonials", "Testimonials", { anchor: "#home", blank: { items: { name: "", service: "", rating: 5, review: "" } }, hint: "Add real reviews only, with the client's permission." }),
      lang("blog", "Blog", { anchor: "#blog" }),
      lang("faqs", "FAQ", { pairLabels: ["Question", "Answer"] }),
      lang("cta", "Contact section", { anchor: "#contact" }),
    ],
  },
  {
    title: "Shop",
    items: [
      lang("shop", "Shop texts and products", {
        anchor: "#/shop",
        optional: { products: ["image", "author", "details"] },
        hint: "A product's category must match one of the categories listed here. When you add a product or change a price, do the same in every language and keep the product id identical.",
      }),
    ],
  },
  {
    title: "Website",
    items: [
      lang("ui", "Buttons and labels", { lock: "all", hint: "All the small texts: menu, buttons, form labels, cart. The order of the lists matters, so they cannot be reordered." }),
      lang("legal", "Privacy, Terms and Disclaimer"),
      lang("site", "Footer description", { pick: ["shortDescription"], anchor: "#contact" }),
      lang("seo", "Page title and description (SEO)"),
      shared("site", "Phone, email and social links", { pick: SITE_KEYS, anchor: "#contact" }),
      shared("images", "Photos", { imageMode: true, hint: "The gallery layout is designed for its current number of photos, so replace photos rather than adding more." }),
    ],
  },
];

export const ALL = GROUPS.flatMap((g) => g.items);
export const findEntry = (id) => ALL.find((e) => e.id === id);

const clone = (v) => JSON.parse(JSON.stringify(v));

/* The value a section's form starts with: code files + admin edits.
   ignoreOwn = true gives the original (used by "Reset to default"). */
export function valueFor(entry, lang, overrides, ignoreOwn = false) {
  let o = overrides || {};
  const bucket = entry.scope === "shared" ? "shared" : lang;
  if (ignoreOwn) {
    o = { ...o, [bucket]: { ...(o[bucket] || {}) } };
    delete o[bucket][entry.key];
  }
  let v = buildContent(entry.scope === "shared" ? "en" : lang, o)[entry.key];
  if (entry.pick) v = Object.fromEntries(entry.pick.map((k) => [k, v?.[k] ?? ""]));
  return clone(v ?? {});
}