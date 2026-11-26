import React from "react";
import { ALL, GROUPS } from "./sections.js";
import { buildContent, LANGS } from "../contentStore.js";

export default function Dashboard({ overrides, enquiries }) {
  const editedCount = Object.values(overrides).reduce((n, scope) => n + Object.keys(scope || {}).length, 0);
  const products = buildContent("en", overrides).shop?.products?.length ?? 0;
  const unread = enquiries.filter((e) => !e.read).length;
  const isEdited = (entry, code) => Boolean(overrides[entry.scope === "shared" ? "shared" : code]?.[entry.key]);

  return (
    <section>
      <h1>Welcome 👋</h1>
      <p className="adm-muted">Edit the text, photos and products of your website in English, Marathi and Hindi.</p>

      <div className="adm-cards">
        <div className="adm-card"><strong>{ALL.length}</strong><span>Editable sections</span></div>
        <div className="adm-card"><strong>{editedCount}</strong><span>Sections you have edited</span></div>
        <div className="adm-card"><strong>{products}</strong><span>Products in the shop</span></div>
        <div className="adm-card"><strong>{unread}</strong><span>New enquiries</span></div>
      </div>

      <div className="adm-panel">
        <h3>All sections</h3>
        <div className="adm-scroll">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Section</th>
                {LANGS.map(([code, label]) => <th key={code}>{label}</th>)}
                <th />
              </tr>
            </thead>
            <tbody>
              {GROUPS.flatMap((g) => g.items).map((entry) => (
                <tr key={entry.id}>
                  <td><a href={`#/admin/edit/${entry.id}`}>{entry.label}</a></td>
                  {entry.scope === "shared" ? (
                    <td colSpan={LANGS.length}><span className={isEdited(entry, "en") ? "adm-chip on" : "adm-chip"}>{isEdited(entry, "en") ? "Edited · all languages" : "Default · all languages"}</span></td>
                  ) : (
                    LANGS.map(([code]) => (
                      <td key={code}><span className={isEdited(entry, code) ? "adm-chip on" : "adm-chip"}>{isEdited(entry, code) ? "Edited" : "Default"}</span></td>
                    ))
                  )}
                  <td><a className="adm-link" href={`#/admin/edit/${entry.id}`}>Edit</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}