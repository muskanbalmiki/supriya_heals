import React, { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../api.js";

export default function Media() {
  const [files, setFiles] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState("");
  const fileRef = useRef(null);

  const load = useCallback(() => {
    api.media().then(setFiles).catch((e) => setErr(e.message));
  }, []);
  useEffect(load, [load]);

  const upload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setErr("");
    try { await api.upload(file); load(); } catch (ex) { setErr(ex.message); } finally { setBusy(false); }
  };

  const remove = async (f) => {
    if (!window.confirm("Delete this photo? If your website uses it, it will disappear from the page.")) return;
    try { await api.deleteMedia(f.name); load(); } catch (ex) { setErr(ex.message); }
  };

  const copy = async (url) => {
    try { await navigator.clipboard.writeText(url); setCopied(url); setTimeout(() => setCopied(""), 1500); } catch { setCopied(""); }
  };

  return (
    <section>
      <h1>Photo library</h1>
      <p className="adm-muted">Photos you uploaded from the editor. Copy a link to use it anywhere.</p>
      <div className="adm-savebar">
        <button className="adm-btn primary" disabled={busy} onClick={() => fileRef.current?.click()}>{busy ? "Uploading…" : "Upload a photo"}</button>
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={upload} />
      </div>
      {err && <p className="adm-err">{err}</p>}
      {files && files.length === 0 && <p className="adm-muted">No uploaded photos yet.</p>}
      <div className="adm-media">
        {(files || []).map((f) => (
          <figure key={f.name}>
            <img src={f.url} alt="" loading="lazy" />
            <figcaption>
              <small>{Math.round(f.size / 1024)} KB</small>
              <button className="adm-btn" onClick={() => copy(f.url)}>{copied === f.url ? "Copied ✓" : "Copy link"}</button>
              <button className="adm-btn danger" onClick={() => remove(f)}>Delete</button>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}