import React, { useCallback, useEffect, useState } from "react";
import "./admin.css";
import { api, clearToken, getToken } from "../api.js";
import { GROUPS, findEntry, guard } from "./sections.js";
import Login from "./Login.jsx";
import Dashboard from "./Dashboard.jsx";
import SectionEditor from "./SectionEditor.jsx";
import Enquiries from "./Enquiries.jsx";
import Media from "./Media.jsx";

const CACHE_KEY = "sh-overrides";
const writeCache = (o) => { try { localStorage.setItem(CACHE_KEY, JSON.stringify(o)); } catch { /* ignore */ } };

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return hash;
}

function Panel({ onLogout }) {
  const hash = useHash();
  const route = hash.replace(/^#\/admin\/?/, "");
  const [overrides, setOverrides] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");
  const [menu, setMenu] = useState(false);

  const load = useCallback(() => {
    setError("");
    Promise.all([api.content(), api.enquiries()])
      .then(([o, e]) => { setOverrides(o); setEnquiries(e); })
      .catch((ex) => setError(ex.message));
  }, []);
  useEffect(load, [load]);

  const onSaved = (scope, key, value) => {
    const next = { ...overrides, [scope]: { ...(overrides[scope] || {}), [key]: value } };
    setOverrides(next);
    writeCache(next);
  };
  const onReset = (scope, key) => {
    const bucket = { ...(overrides[scope] || {}) };
    delete bucket[key];
    const next = { ...overrides, [scope]: bucket };
    setOverrides(next);
    writeCache(next);
  };

  const go = (e) => {
    if (guard.dirty && !window.confirm("You have unsaved changes. Leave without saving?")) { e.preventDefault(); return; }
    setMenu(false);
  };
  const Link = ({ to, children }) => (
    <a href={`#/admin${to ? `/${to}` : ""}`} className={route === to ? "on" : ""} onClick={go}>{children}</a>
  );

  let page;
  if (error) page = <div><p className="adm-err">{error}</p><button className="adm-btn" onClick={load}>Try again</button></div>;
  else if (!overrides) page = <p className="adm-muted">Loading…</p>;
  else if (route === "") page = <Dashboard overrides={overrides} enquiries={enquiries} />;
  else if (route === "enquiries") page = <Enquiries items={enquiries} setItems={setEnquiries} />;
  else if (route === "media") page = <Media />;
  else if (route.startsWith("edit/")) {
    const entry = findEntry(decodeURIComponent(route.slice(5)));
    page = entry
      ? <SectionEditor key={entry.id} entry={entry} overrides={overrides} onSaved={onSaved} onReset={onReset} />
      : <p className="adm-muted">Section not found.</p>;
  } else page = <p className="adm-muted">Page not found.</p>;

  const unread = enquiries.filter((e) => !e.read).length;

  return (
    <div className="adm">
      <aside className={menu ? "adm-side open" : "adm-side"}>
        <div className="adm-brand">Supriya Heals <span className="adm-badge">Admin</span></div>
        <nav>
          <h6>Manage</h6>
          <Link to="">📊 Dashboard</Link>
          <Link to="enquiries">✉️ Enquiries {unread > 0 && <em className="adm-count">{unread}</em>}</Link>
          <Link to="media">🖼 Photo library</Link>
          {GROUPS.map((g) => (
            <React.Fragment key={g.title}>
              <h6>{g.title}</h6>
              {g.items.map((it) => <Link key={it.id} to={`edit/${it.id}`}>{it.label}</Link>)}
            </React.Fragment>
          ))}
        </nav>
      </aside>
      <div className="adm-main">
        <div className="adm-top">
          <button className="adm-menu" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
          <span className="adm-muted">Signed in as admin</span>
          <div className="adm-top-right">
            <a className="adm-btn" href="/#home" target="_blank" rel="noreferrer">View website</a>
            <button className="adm-btn" onClick={onLogout}>Sign out</button>
          </div>
        </div>
        <div className="adm-content">{page}</div>
      </div>
    </div>
  );
}

// export default function AdminApp() {
//   const [authed, setAuthed] = useState(() => Boolean(getToken()));

//   useEffect(() => {
//     const lost = () => setAuthed(false);
//     window.addEventListener("sh-auth-lost", lost);
//     return () => window.removeEventListener("sh-auth-lost", lost);
//   }, []);

//   useEffect(() => {
//     const prev = document.title;
//     document.title = "Admin · Supriya Heals";
//     return () => { document.title = prev; };
//   }, []);

//   if (!authed) return <div className="adm"><Login onDone={() => setAuthed(true)} /></div>;
//   return <Panel onLogout={() => { clearToken(); setAuthed(false); }} />;
// }

// Dev only: skip the login screen. In a production build this is false automatically.
const DEV_BYPASS = import.meta.env.DEV;

export default function AdminApp() {
  const [authed, setAuthed] = useState(() => DEV_BYPASS || Boolean(getToken()));

  useEffect(() => {
    const lost = () => { if (!DEV_BYPASS) setAuthed(false); };
    window.addEventListener("sh-auth-lost", lost);
    return () => window.removeEventListener("sh-auth-lost", lost);
  }, []);

  useEffect(() => {
    const prev = document.title;
    document.title = "Admin · Supriya Heals";
    return () => { document.title = prev; };
  }, []);

  if (!authed) return <div className="adm"><Login onDone={() => setAuthed(true)} /></div>;
  return <Panel onLogout={() => { clearToken(); setAuthed(DEV_BYPASS); }} />;
}