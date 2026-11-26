import * as enModule from "./data/content.js";
import * as mrModule from "./data/Content.mr.js";
import * as hiModule from "./data/Content.hi.js";

/* [code, label shown on the header button] */
export const LANGS = [
  ["en", "EN"],
  ["mr", "मराठी"],
  ["hi", "हिंदी"],
];

export const EN = { ...enModule };
export const PACKS = { en: EN, mr: { ...mrModule }, hi: { ...hiModule } };

const UNSAFE = new Set(["__proto__", "constructor", "prototype"]);
export const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

/* Anything missing in the top layer falls back to the layer below, at every depth. Lists are replaced whole. */
export function deepMerge(base, over) {
  if (over === undefined) return base;
  if (!isObj(base) || !isObj(over)) return over;
  const out = { ...base };
  for (const k of Object.keys(over)) {
    if (!UNSAFE.has(k)) out[k] = deepMerge(base[k], over[k]);
  }
  return out;
}

/* Lists every English key (or list length) that another language lacks. */
export function findMissing(base, over, path = "") {
  const out = [];
  if (Array.isArray(base)) {
    if (!Array.isArray(over) || base.length !== over.length) out.push(`${path} (list length differs)`);
    return out;
  }
  if (!isObj(base)) return out;
  for (const k of Object.keys(base)) {
    if (!path && k === "images") continue; // images are shared, not translated
    if (!isObj(over) || !(k in over)) out.push(path + k);
    else out.push(...findMissing(base[k], over[k], `${path}${k}.`));
  }
  return out;
}

const DEFAULT_SEO = {
  seo: {
    title: "Supriya Reiki Heals",
    description: "Spiritual wellness: Reiki, 7 chakra healing, aura cleansing, Vastu consultation and Gayatri mantra havan.",
  },
};

/* code files  ->  shared admin edits (photos, phone, social)  ->  this language's admin edits */
export function buildContent(lang, overrides = {}) {
  let c = deepMerge(DEFAULT_SEO, EN);
  c = deepMerge(c, PACKS[lang] || {});
  c = deepMerge(c, overrides.shared || {});
  return deepMerge(c, overrides[lang] || {});
}