import React, { useEffect } from "react";
import { useContent } from "../../i18n.jsx";

export default function LegalModal({ kind, onClose }) {
  const { legal, ui } = useContent();
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  if (!kind) return null;
  const titles = { privacy: ui.footer.privacy, terms: ui.footer.terms, disclaimer: ui.footer.disclaimer };
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={titles[kind]} onClick={(e) => e.stopPropagation()}>
        <h3>{titles[kind]}</h3>
        <p>{legal[kind]}</p>
        <button className="btn btn-gold btn-sm" onClick={onClose}>{ui.footer.close}</button>
      </div>
    </div>
  );
}