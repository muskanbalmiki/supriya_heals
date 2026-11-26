const BASE = import.meta.env.VITE_API_URL || ""; // empty = same site (use the Vite proxy in dev)
const TOKEN_KEY = "sh-admin-token";

export const getToken = () => { try { return sessionStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; } };
export const setToken = (t) => { try { sessionStorage.setItem(TOKEN_KEY, t); } catch { /* ignore */ } };
export const clearToken = () => { try { sessionStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } };

async function req(path, { method = "GET", body, form, auth = false } = {}) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (auth) headers.Authorization = `Bearer ${getToken()}`;
  const res = await fetch(BASE + path, {
    method,
    headers,
    body: form || (body ? JSON.stringify(body) : undefined),
  });
  if (res.status === 401 && auth) {
    clearToken();
    window.dispatchEvent(new Event("sh-auth-lost"));
  }
  let data = null;
  try { data = await res.json(); } catch { /* not JSON */ }
  if (!res.ok) throw new Error(data?.error || `Request failed (${res.status})`);
  if (data === null) throw new Error("Bad response from server");
  return data;
}

export const api = {
  // public
  content: () => req("/api/content"),
  sendEnquiry: (e) => req("/api/enquiries", { method: "POST", body: e }),
  // admin
  login: (password) => req("/api/admin/login", { method: "POST", body: { password } }),
  saveSection: (scope, key, value) => req(`/api/admin/content/${scope}/${key}`, { method: "PUT", body: { value }, auth: true }),
  resetSection: (scope, key) => req(`/api/admin/content/${scope}/${key}`, { method: "DELETE", auth: true }),
  enquiries: () => req("/api/admin/enquiries", { auth: true }),
  markEnquiry: (id, read) => req(`/api/admin/enquiries/${id}`, { method: "PATCH", body: { read }, auth: true }),
  deleteEnquiry: (id) => req(`/api/admin/enquiries/${id}`, { method: "DELETE", auth: true }),
  upload: (file) => { const f = new FormData(); f.append("file", file); return req("/api/admin/upload", { method: "POST", form: f, auth: true }); },
  media: () => req("/api/admin/media", { auth: true }),
  deleteMedia: (name) => req(`/api/admin/media/${name}`, { method: "DELETE", auth: true }),
};