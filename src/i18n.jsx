
// import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
// import * as enModule from "./data/content.js";
// import * as mrModule from "./data/Content.mr.js";
// import * as hiModule from "./data/Content.hi.js";
// import "./lang.css";

// /* To add another language later: make content.xx.js, import it above,
//    then add it to PACKS and to LANGS (the header buttons). */
// const EN = { ...enModule };
// const PACKS = { en: EN, mr: { ...mrModule }, hi: { ...hiModule } };

// /* [code, label shown on the button] */
// export const LANGS = [
//   ["en", "EN"],
//   ["mr", "मराठी"],
//   ["hi", "हिंदी"],
// ];

// const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

// /* Anything missing in a language falls back to English, at every depth. */
// function deepMerge(base, over) {
//   if (over === undefined) return base;
//   if (!isObj(base) || !isObj(over)) return over;
//   const out = { ...base };
//   for (const k of Object.keys(over)) out[k] = deepMerge(base[k], over[k]);
//   return out;
// }

// /* Lists every English key (or array length) that the other language lacks. */
// function findMissing(base, over, path = "") {
//   const out = [];
//   if (Array.isArray(base)) {
//     if (!Array.isArray(over) || base.length !== over.length) out.push(`${path} (list length differs)`);
//     return out;
//   }
//   if (!isObj(base)) return out;
//   for (const k of Object.keys(base)) {
//     if (!path && k === "images") continue; // images are shared, not translated
//     if (!isObj(over) || !(k in over)) out.push(path + k);
//     else out.push(...findMissing(base[k], over[k], `${path}${k}.`));
//   }
//   return out;
// }

// const Ctx = createContext({ lang: "en", setLang: () => {}, c: EN });

// export function LangProvider({ children }) {
//   const [lang, setLang] = useState(() => {
//     try {
//       const saved = localStorage.getItem("sh-lang");
//       return PACKS[saved] ? saved : "en";
//     } catch { return "en"; }
//   });

//   useEffect(() => {
//     try { localStorage.setItem("sh-lang", lang); } catch { /* ignore */ }
//     document.documentElement.lang = lang;
//   }, [lang]);

//   // Development only: warn in the browser console about untranslated keys.
//   useEffect(() => {
//     if (!import.meta.env?.DEV) return;
//     LANGS.forEach(([code]) => {
//       if (code === "en") return;
//       const missing = findMissing(EN, PACKS[code]);
//       if (missing.length) console.warn(`[i18n] "${code}" is missing:\n` + missing.join("\n"));
//     });
//   }, []);

//   const c = useMemo(() => deepMerge(EN, PACKS[lang] || {}), [lang]);
//   return <Ctx.Provider value={{ lang, setLang, c }}>{children}</Ctx.Provider>;
// }

// export const useLang = () => useContext(Ctx);
// export const useContent = () => useContext(Ctx).c;


import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { EN, PACKS, LANGS, buildContent, findMissing } from "./contentStore.js";
import { api } from "./api.js";
import "./../Lang.css";

export { LANGS };

const CACHE_KEY = "sh-overrides";
const readCache = () => {
  try { return JSON.parse(localStorage.getItem(CACHE_KEY)) || {}; } catch { return {}; }
};

const Ctx = createContext({ lang: "en", setLang: () => {}, c: buildContent("en") });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("sh-lang");
      return PACKS[saved] ? saved : "en";
    } catch { return "en"; }
  });
  const [overrides, setOverrides] = useState(readCache);

  useEffect(() => {
    try { localStorage.setItem("sh-lang", lang); } catch { /* ignore */ }
    document.documentElement.lang = lang;
  }, [lang]);

  // Fetch the admin's edits. If the server is down, the code-file content keeps working.
  useEffect(() => {
    let alive = true;
    api.content()
      .then((data) => {
        if (!alive || !data || typeof data !== "object") return;
        setOverrides(data);
        try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  // Development only: warn in the console about untranslated keys.
  useEffect(() => {
    if (!import.meta.env?.DEV) return;
    LANGS.forEach(([code]) => {
      if (code === "en") return;
      const missing = findMissing(EN, PACKS[code]);
      if (missing.length) console.warn(`[i18n] "${code}" is missing:\n` + missing.join("\n"));
    });
  }, []);

  const c = useMemo(() => buildContent(lang, overrides), [lang, overrides]);

  // Page title + meta description from the admin "SEO" section
  useEffect(() => {
    const s = c.seo;
    if (!s) return;
    if (s.title) document.title = s.title;
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute("name", "description"); document.head.appendChild(m); }
    if (s.description) m.setAttribute("content", s.description);
  }, [c]);

  return <Ctx.Provider value={{ lang, setLang, c }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
export const useContent = () => useContext(Ctx).c;