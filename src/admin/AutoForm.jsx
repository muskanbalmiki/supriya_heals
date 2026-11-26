import React, { useRef, useState } from "react";
import { api } from "../api.js";
import { isObj } from "../contentStore.js";

const nice = (k) => String(k).replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const READONLY = new Set(["id", "icon"]);
const IMAGE_PATH = /(^|\.)(photo|image|src)$/i;
const LONG_LABEL = /(text|paragraph|review|description|details|note|disclaimer|privacy|terms)/i;
const clone = (v) => JSON.parse(JSON.stringify(v));
const setAt = (arr, i, v) => arr.map((x, j) => (j === i ? v : x));
const move = (arr, i, d) => {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const c = [...arr];
  [c[i], c[j]] = [c[j], c[i]];
  return c;
};

function TextField({ label, value, onChange, readOnly }) {
  const [long] = useState(() => value.length > 70 || value.includes("\n") || LONG_LABEL.test(label));
  return (
    <label className="adm-field">
      <span>{label}</span>
      {long ? (
        <textarea rows={Math.min(10, Math.max(3, Math.ceil(value.length / 70)))} value={value} readOnly={readOnly} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input value={value} readOnly={readOnly} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function ImageField({ label, value, onChange }) {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setErr("");
    try {
      const { url } = await api.upload(file);
      onChange(url);
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="adm-field">
      <span>{label}</span>
      <div className="adm-img">
        {value ? <img src={value} alt="" /> : <div className="adm-img-ph">No photo</div>}
        <div className="adm-img-ctl">
          <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="/images/example.jpg" />
          <button type="button" className="adm-btn" disabled={busy} onClick={() => fileRef.current?.click()}>
            {busy ? "Uploading…" : "Upload"}
          </button>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={pick} />
        </div>
        {err && <small className="adm-err">{err}</small>}
      </div>
    </div>
  );
}

const itemTitle = (it, i) => {
  if (typeof it === "string") return it.slice(0, 40) || `Item ${i + 1}`;
  if (Array.isArray(it)) return it[0] || `Item ${i + 1}`;
  return it.title || it.name || it.alt || it.src || `Item ${i + 1}`;
};

function nextId(list) {
  const m = String(list[0]?.id ?? "").match(/^(\D*)\d+$/);
  const prefix = m ? m[1] : "item";
  const max = Math.max(0, ...list.map((x) => parseInt(String(x.id).replace(/\D/g, ""), 10) || 0));
  return `${prefix}${max + 1}`;
}

function blankFor(kind, list, path, ctx) {
  if (ctx.blank[path] !== undefined) return clone(ctx.blank[path]);
  if (kind === "strings") return "";
  if (kind === "pairs") return (list[0] || ["", ""]).map(() => "");
  const sample = list[0] || {};
  const o = {};
  for (const [k, v] of Object.entries(sample)) {
    o[k] = typeof v === "number" ? 0 : typeof v === "boolean" ? false : Array.isArray(v) ? [] : isObj(v) ? {} : "";
  }
  if ("id" in sample) o.id = nextId(list);
  return o;
}

function ListNode({ name, value, onChange, path, ctx }) {
  const kind =
    value.length === 0
      ? ctx.blank[path] !== undefined ? "objects" : "strings"
      : value.every((x) => typeof x === "string") ? "strings"
      : value.every(Array.isArray) ? "pairs"
      : "objects";
  const canEdit = !ctx.lock;
  const canMove = ctx.lock !== "all";
  const optionalKeys = ctx.optional[path] || [];

  return (
    <div className="adm-list">
      <div className="adm-list-head">
        <h4>{nice(name)}</h4>
        <span>{value.length}</span>
      </div>
      {value.length === 0 && <p className="adm-muted">Nothing here yet.</p>}
      {value.map((item, i) => (
        <div className="adm-item" key={i}>
          <div className="adm-item-head">
            <strong>{itemTitle(item, i)}</strong>
            <div className="adm-item-btns">
              {canMove && <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => onChange(move(value, i, -1))}>↑</button>}
              {canMove && <button type="button" aria-label="Move down" disabled={i === value.length - 1} onClick={() => onChange(move(value, i, 1))}>↓</button>}
              {canEdit && (
                <button type="button" className="danger" aria-label="Remove" onClick={() => window.confirm("Remove this item?") && onChange(value.filter((_, j) => j !== i))}>✕</button>
              )}
            </div>
          </div>
          <div className="adm-item-body">
            {kind === "strings" &&
              (ctx.imageMode ? (
                <ImageField label="Photo" value={item} onChange={(v) => onChange(setAt(value, i, v))} />
              ) : (
                <TextField label="Text" value={item} onChange={(v) => onChange(setAt(value, i, v))} />
              ))}
            {kind === "pairs" &&
              item.map((s, k) => (
                <TextField key={k} label={ctx.pairLabels?.[k] || `Line ${k + 1}`} value={s} onChange={(v) => onChange(setAt(value, i, setAt(item, k, v)))} />
              ))}
            {kind === "objects" &&
              (() => {
                const full = { ...item, ...Object.fromEntries(optionalKeys.filter((k) => !(k in item)).map((k) => [k, ""])) };
                return Object.entries(full).map(([k, v]) => (
                  <Node key={k} name={k} value={v} path={`${path}.${k}`} ctx={ctx} onChange={(nv) => onChange(setAt(value, i, { ...full, [k]: nv }))} />
                ));
              })()}
          </div>
        </div>
      ))}
      {canEdit && (
        <button type="button" className="adm-btn" onClick={() => onChange([...value, blankFor(kind, value, path, ctx)])}>
          + Add {kind === "strings" ? "line" : "item"}
        </button>
      )}
    </div>
  );
}

function Node({ name, value, onChange, path, ctx }) {
  const label = nice(name);
  if (typeof value === "string") {
    if (READONLY.has(name)) return <TextField label={label} value={value} readOnly onChange={() => {}} />;
    if (ctx.imageMode || IMAGE_PATH.test(path)) return <ImageField label={label} value={value} onChange={onChange} />;
    return <TextField label={label} value={value} onChange={onChange} />;
  }
  if (typeof value === "number") {
    return (
      <label className="adm-field">
        <span>{label}</span>
        <input type="number" value={value} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />
      </label>
    );
  }
  if (typeof value === "boolean") {
    return (
      <label className="adm-field adm-check">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        <span>{label}</span>
      </label>
    );
  }
  if (Array.isArray(value)) return <ListNode name={name} value={value} onChange={onChange} path={path} ctx={ctx} />;
  if (isObj(value)) {
    return (
      <fieldset className="adm-group">
        <legend>{label}</legend>
        {Object.entries(value).map(([k, v]) => (
          <Node key={k} name={k} value={v} path={`${path}.${k}`} ctx={ctx} onChange={(nv) => onChange({ ...value, [k]: nv })} />
        ))}
      </fieldset>
    );
  }
  return null;
}

export default function AutoForm({ value, onChange, ctx = {} }) {
  const c = { blank: {}, optional: {}, pairLabels: null, lock: false, imageMode: false, ...ctx };
  if (!isObj(value) || Object.keys(value).length === 0) {
    return <p className="adm-muted">This section has nothing to edit yet.</p>;
  }
  return (
    <div className="adm-form">
      {Object.entries(value).map(([k, v]) => (
        <Node key={k} name={k} value={v} path={k} ctx={c} onChange={(nv) => onChange({ ...value, [k]: nv })} />
      ))}
    </div>
  );
}