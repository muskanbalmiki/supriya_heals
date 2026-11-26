import React, { useState } from "react";

/* Shows the photo if the file exists. If not, shows a soft placeholder
   (or a custom fallback) so the layout never breaks. */
export default function Photo({ src, alt = "", name, className = "", fallback = null, onFail }) {
  const [failed, setFailed] = useState(!src);
  const fail = () => { setFailed(true); onFail && onFail(); };

  if (!failed) {
    return <img className={`photo ${className}`} src={src} alt={alt} loading="lazy" onError={fail} />;
  }
  if (fallback) return <div className={`photo-fb ${className}`}>{fallback}</div>;
  return (
    <div className={`photo-ph ${className}`} role="img" aria-label={alt || "Photo placeholder"}>
      <svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M32 12c-7 8-7 20 0 28 7-8 7-20 0-28z" />
          <path d="M32 40c-9 0-17-5-20-14 8-1 15 2 20 8" />
          <path d="M32 40c9 0 17-5 20-14-8-1-15 2-20 8" />
          <path d="M14 48h36" />
        </g>
      </svg>
      {name ? <span>Add photo: {name}</span> : null}
    </div>
  );
}
