// import React, { useState } from "react";
// import { api, setToken } from "../api.js";

// export default function Login({ onDone }) {
//   const [password, setPassword] = useState("");
//   const [err, setErr] = useState("");
//   const [busy, setBusy] = useState(false);

//   const submit = async (e) => {
//     e.preventDefault();
//     setBusy(true);
//     setErr("");
//     try {
//       const { token } = await api.login(password);
//       setToken(token);
//       onDone();
//     } catch (ex) {
//       setErr(ex.message);
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <div className="adm-login">
//       <form onSubmit={submit}>
//         <h1>Supriya Heals <span className="adm-badge">Admin</span></h1>
//         <p className="adm-muted">Sign in to edit your website.</p>
//         <label className="adm-field">
//           <span>Password</span>
//           <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
//         </label>
//         {err && <p className="adm-err">{err}</p>}
//         <button className="adm-btn primary" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
//         <a className="adm-link" href="#home">← Back to website</a>
//       </form>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { api, setToken } from "../api.js";

// Dev only: skip the login screen. Set to false (or remove) when you're done.
const AUTO_LOGIN = import.meta.env.DEV && true;

export default function Login({ onDone }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(AUTO_LOGIN);

  useEffect(() => {
    if (!AUTO_LOGIN) return;
    api.login("")
      .then(({ token }) => { setToken(token); onDone(); })
      .catch((ex) => { setErr(ex.message); setBusy(false); });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const { token } = await api.login(password);
      setToken(token);
      onDone();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setBusy(false);
    }
  };

  if (AUTO_LOGIN && busy) return <p className="adm-muted">Opening admin…</p>;

  return (
    <div className="adm-login">
      <form onSubmit={submit}>
        <h1>Supriya Heals <span className="adm-badge">Admin</span></h1>
        <p className="adm-muted">Sign in to edit your website.</p>
        <label className="adm-field">
          <span>Password</span>
          <input
            type={show ? "text" : "password"}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoFocus
          />
        </label>
        <label className="adm-field adm-check">
          <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} />
          <span>Show password</span>
        </label>
        {err && <p className="adm-err">{err}</p>}
        <button className="adm-btn primary" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <a className="adm-link" href="#home">← Back to website</a>
      </form>
    </div>
  );
}