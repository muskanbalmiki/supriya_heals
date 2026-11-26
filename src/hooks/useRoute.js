import React, { useEffect, useState } from "react";

export function useRoute() {
  const get = () => (window.location.hash.startsWith("#/shop") ? "shop" : "home");
  const [route, setRoute] = useState(get);
  useEffect(() => {
    const on = () => setRoute(get());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  useEffect(() => {
    const h = window.location.hash;
    if (route === "shop") { if (h === "#/shop") window.scrollTo(0, 0); return; }
    if (h.length > 1) requestAnimationFrame(() => document.querySelector(h)?.scrollIntoView());
  }, [route]);
  return route;
}