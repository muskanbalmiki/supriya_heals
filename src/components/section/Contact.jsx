import React, { useState } from "react";
import { site } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import { CtaArt } from "../Art.jsx";
// import { waLink } from "../../utils/waLink.js";
import { api } from "../../api.js";

export default function Contact({ service, setService }) {
  const { cta, services, ui } = useContent();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = [
      ui.wa.hello,
      `${ui.wa.myName} ${form.name}.`,
      service ? `${ui.wa.interested} ${service}.` : "",
      form.message ? `${ui.wa.msg} ${form.message}` : "",
      `${ui.wa.contactNo} ${form.phone}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(text), "_blank", "noopener");
  };
  api.sendEnquiry({ type: "contact", name: form.name, phone: form.phone, service, message: form.message }).catch(() => {});
  

  return (
    <section id="contact" className="cta">
      <div className="wrap cta-grid">
        <div className="cta-copy">
          <CtaArt />
          <h2>{cta.title}</h2>
          <p className="cta-line">{cta.line}</p>
          <p>{cta.text}</p>
          <p className="cta-contact">
            <a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a><br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <form className="form" onSubmit={submit}>
          <h3>{cta.button}</h3>
          <label>{ui.form.name}
            <input required value={form.name} onChange={set("name")} autoComplete="name" />
          </label>
          <label>{ui.form.phone}
            <input required type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
          </label>
          <label>{ui.form.service}
            <select value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">{ui.form.notSure}</option>
              {services.items.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
          </label>
          <label>{ui.form.message}
            <textarea rows="3" value={form.message} onChange={set("message")} />
          </label>
          <button className="btn btn-gold" type="submit">{ui.form.send}</button>
          <p className="form-note">{ui.form.note}</p>
        </form>
      </div>
    </section>
  );
}