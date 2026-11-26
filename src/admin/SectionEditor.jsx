import React, { useEffect, useRef, useState } from "react";
import AutoForm from "./AutoForm.jsx";
import { api } from "../api.js";
import { LANGS } from "../contentStore.js";
import { guard, valueFor } from "./sections.js";

const setSiteLang = (l) => { try { localStorage.setItem("sh-lang", l); } catch { /* ignore */ } };

function EditorBody({ entry, lang, overrides, onSaved, onReset }) {
  const scopeKey = entry.scope === "shared" ? "shared" : lang;
  const [value, setValue] = useState(() => valueFor(entry, lang, overrides));
  const [baseline, setBaseline] = useState(() => JSON.stringify(valueFor(entry, lang, overrides)));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);
  const [preview, setPreview] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);

  const dirty = JSON.stringify(value) !== baseline;
  const edited = Boolean(overrides?.[scopeKey]?.[entry.key]);

  useEffect(() => {
    guard.dirty = dirty;
    return () => { guard.dirty = false; };
  }, [dirty]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const save = async () => {
    setBusy(true);
    setMsg(null);
    try {
      await api.saveSection(scopeKey, entry.key, value);
      setBaseline(JSON.stringify(value));
      onSaved(scopeKey, entry.key, value);
      setPreviewKey((k) => k + 1);
      setMsg({ ok: true, text: "Saved. Your website is updated." });
    } catch (e) {
      setMsg({ ok: false, text: e.message });
    } finally {
      setBusy(false);
    }
  };

  const reset = async () => {
    if (!window.confirm("Go back to the original text from your code files? Your saved edits for this section will be removed.")) return;
    setBusy(true);
    setMsg(null);
    try {
      await api.resetSection(scopeKey, entry.key);
      const fresh = valueFor(entry, lang, overrides, true);
      setValue(fresh);
      setBaseline(JSON.stringify(fresh));
      onReset(scopeKey, entry.key);
      setPreviewKey((k) => k + 1);
      setMsg({ ok: true, text: "Reset to the original." });
    } catch (e) {
      setMsg({ ok: false, text: e.message });
    } finally {
      setBusy(false);
    }
  };

  const togglePreview = () => {
    if (!preview) setSiteLang(entry.scope === "shared" ? "en" : lang);
    setPreview(!preview);
  };

  const ctx = {
    imageMode: entry.imageMode,
    lock: entry.lock,
    blank: entry.blank || {},
    optional: entry.optional || {},
    pairLabels: entry.pairLabels || null,
  };

  return (
    <div className={preview ? "adm-split" : ""}>
      <div>
        {entry.hint && <p className="adm-hint">{entry.hint}</p>}
        <AutoForm value={value} onChange={setValue} ctx={ctx} />
        <div className="adm-savebar">
          <button type="button" className="adm-btn primary" disabled={!dirty || busy} onClick={save}>{busy ? "Saving…" : "Save changes"}</button>
          <button type="button" className="adm-btn" onClick={togglePreview}>{preview ? "Hide preview" : "Show preview"}</button>
          {edited && <button type="button" className="adm-btn danger" disabled={busy} onClick={reset}>Reset to default</button>}
          {dirty && <span className="adm-muted">Unsaved changes</span>}
          {msg && <span className={msg.ok ? "adm-ok" : "adm-err"}>{msg.text}</span>}
        </div>
      </div>
      {preview && (
        <div className="adm-preview">
          <iframe key={previewKey} title="Website preview" src={`/${entry.anchor || "#home"}`} />
        </div>
      )}
    </div>
  );
}

export default function SectionEditor({ entry, overrides, onSaved, onReset }) {
  const [lang, setLang] = useState("en");
  const shared = entry.scope === "shared";
  const dirtyRef = useRef(guard);

  const switchLang = (code) => {
    if (code === lang) return;
    if (dirtyRef.current.dirty && !window.confirm("You have unsaved changes. Discard them?")) return;
    setSiteLang(code);
    setLang(code);
  };

  return (
    <section>
      <h1>{entry.label}</h1>
      {shared ? (
        <p className="adm-muted">This is the same for all languages.</p>
      ) : (
        <div className="adm-tabs" role="tablist" aria-label="Language">
          {LANGS.map(([code, label]) => (
            <button key={code} role="tab" aria-selected={lang === code} className={lang === code ? "on" : ""} onClick={() => switchLang(code)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <EditorBody key={`${entry.id}:${lang}`} entry={entry} lang={lang} overrides={overrides} onSaved={onSaved} onReset={onReset} />
    </section>
  );
}