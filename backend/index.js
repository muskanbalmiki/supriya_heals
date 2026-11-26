import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import multer from "multer";
import rateLimit from "express-rate-limit";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Always read the .env that sits next to this file, and let it win over old values
const envPath = path.join(__dirname, ".env");
const envResult = dotenv.config({ path: envPath, override: true });
console.log("Reading .env from:", envPath);
console.log("File exists:", fs.existsSync(envPath), "| error:", envResult.error ? envResult.error.message : "none");

const { PORT = 5000, ADMIN_PASSWORD, JWT_SECRET, CLIENT_ORIGIN = "http://localhost:5173" } = process.env;
console.log("Admin password length the server loaded:", ADMIN_PASSWORD?.length);

const SKIP_AUTH = process.env.DEV_SKIP_AUTH === "true" && process.env.NODE_ENV !== "production";
if (SKIP_AUTH) console.warn("⚠️  DEV_SKIP_AUTH is ON: admin login is disabled. Never use this online.");

if (!ADMIN_PASSWORD || !JWT_SECRET) {
  console.error("Please set ADMIN_PASSWORD and JWT_SECRET in backend/.env");
  process.exit(1);
}
console.log("DEV_SKIP_AUTH =", JSON.stringify(process.env.DEV_SKIP_AUTH), "| NODE_ENV =", JSON.stringify(process.env.NODE_ENV), "| SKIP_AUTH =", SKIP_AUTH);

const DATA_DIR = path.join(__dirname, "data");
const UPLOAD_DIR = path.join(__dirname, "uploads");
const DIST_DIR = path.join(__dirname, "..", "dist");
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const CONTENT_PREV = path.join(DATA_DIR, "content.previous.json");
const ENQ_FILE = path.join(DATA_DIR, "enquiries.json");

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
}
function writeJson(file, data) {
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file);
}
const clip = (v, n) => String(v ?? "").trim().slice(0, n);
const sha = (s) => crypto.createHash("sha256").update(String(s)).digest();

/* Rejects objects that try to sneak in keys like __proto__ */
const UNSAFE = new Set(["__proto__", "constructor", "prototype"]);
function hasUnsafeKey(v) {
  if (Array.isArray(v)) return v.some(hasUnsafeKey);
  if (v && typeof v === "object") return Object.keys(v).some((k) => UNSAFE.has(k) || hasUnsafeKey(v[k]));
  return false;
}

const app = express();
app.set("trust proxy", 1);
app.use(cors({ origin: CLIENT_ORIGIN.split(",").map((s) => s.trim()) }));
app.use(express.json({ limit: "1mb" }));
app.use((req, res, next) => { res.setHeader("X-Content-Type-Options", "nosniff"); next(); });

/* ---------- login ---------- */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false,
  message: { error: "Too many attempts. Please try again in 15 minutes." },
});

// app.post("/api/admin/login", loginLimiter, (req, res) => {
//   const typed = String(req.body?.password ?? "").trim();
//   const ok = crypto.timingSafeEqual(sha(typed), sha(String(ADMIN_PASSWORD).trim()));
//   if (!ok) return res.status(401).json({ error: "Wrong password" });
//   res.json({ token: jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "12h", algorithm: "HS256" }) });
// });


app.post("/api/admin/login", loginLimiter, (req, res) => {
  if (!SKIP_AUTH) {
    const typed = String(req.body?.password ?? "").trim();
    const expected = String(ADMIN_PASSWORD).trim();
    const ok = crypto.timingSafeEqual(sha(typed), sha(expected));
    if (!ok) return res.status(401).json({ error: "Wrong password" });
  }
  res.json({ token: jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "12h", algorithm: "HS256" }) });
});

// function requireAuth(req, res, next) {
//   const h = req.headers.authorization || "";
//   const token = h.startsWith("Bearer ") ? h.slice(7) : "";
//   try { jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] }); next(); }
//   catch { res.status(401).json({ error: "Please sign in again" }); }
// }
function requireAuth(req, res, next) {
  if (SKIP_AUTH) return next();
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  try { jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] }); next(); }
  catch { res.status(401).json({ error: "Please sign in again" }); }
}


/* ---------- content (public read, admin write) ---------- */
const SCOPES = new Set(["en", "mr", "hi", "shared"]);
const validKey = (k) => /^[A-Za-z][A-Za-z0-9]{0,40}$/.test(k) && !UNSAFE.has(k);

app.get("/api/content", (req, res) => {
  res.set("Cache-Control", "no-cache");
  res.json(readJson(CONTENT_FILE, {}));
});

app.put("/api/admin/content/:scope/:key", requireAuth, (req, res) => {
  const { scope, key } = req.params;
  const value = req.body?.value;
  if (!SCOPES.has(scope) || !validKey(key)) return res.status(400).json({ error: "Unknown section" });
  if (!value || typeof value !== "object" || hasUnsafeKey(value)) return res.status(400).json({ error: "Invalid content" });
  if (fs.existsSync(CONTENT_FILE)) fs.copyFileSync(CONTENT_FILE, CONTENT_PREV); // one-step backup
  const all = readJson(CONTENT_FILE, {});
  all[scope] = all[scope] || {};
  all[scope][key] = value;
  writeJson(CONTENT_FILE, all);
  res.json({ ok: true });
});

app.delete("/api/admin/content/:scope/:key", requireAuth, (req, res) => {
  const { scope, key } = req.params;
  if (!SCOPES.has(scope) || !validKey(key)) return res.status(400).json({ error: "Unknown section" });
  if (fs.existsSync(CONTENT_FILE)) fs.copyFileSync(CONTENT_FILE, CONTENT_PREV);
  const all = readJson(CONTENT_FILE, {});
  if (all[scope]) delete all[scope][key];
  writeJson(CONTENT_FILE, all);
  res.json({ ok: true });
});

/* ---------- enquiries (public create, admin manage) ---------- */
const enqLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});

app.post("/api/enquiries", enqLimiter, (req, res) => {
  const b = req.body || {};
  const name = clip(b.name, 120);
  const phone = clip(b.phone, 30);
  if (!name || !phone) return res.status(400).json({ error: "Name and phone are required" });
  const list = readJson(ENQ_FILE, []);
  list.unshift({
    id: crypto.randomUUID(),
    type: b.type === "order" ? "order" : "contact",
    name, phone,
    service: clip(b.service, 200),
    message: clip(b.message, 3000),
    createdAt: new Date().toISOString(),
    read: false,
  });
  writeJson(ENQ_FILE, list.slice(0, 5000));
  res.status(201).json({ ok: true });
});

app.get("/api/admin/enquiries", requireAuth, (req, res) => res.json(readJson(ENQ_FILE, [])));

app.patch("/api/admin/enquiries/:id", requireAuth, (req, res) => {
  const list = readJson(ENQ_FILE, []);
  const item = list.find((e) => e.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Not found" });
  item.read = Boolean(req.body?.read);
  writeJson(ENQ_FILE, list);
  res.json({ ok: true });
});

app.delete("/api/admin/enquiries/:id", requireAuth, (req, res) => {
  writeJson(ENQ_FILE, readJson(ENQ_FILE, []).filter((e) => e.id !== req.params.id));
  res.json({ ok: true });
});

/* ---------- photo uploads ---------- */
const EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif" };
const MEDIA_RE = /^[a-f0-9]{16}\.(jpg|png|webp|gif)$/;

const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (req, file, cb) => cb(null, crypto.randomBytes(8).toString("hex") + EXT[file.mimetype]),
  }),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => cb(null, Boolean(EXT[file.mimetype])),
});

app.post("/api/admin/upload", requireAuth, (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.code === "LIMIT_FILE_SIZE" ? "Image is larger than 5 MB" : "Upload failed" });
    if (!req.file) return res.status(400).json({ error: "Only JPG, PNG, WEBP or GIF images are allowed" });
    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });
});

app.get("/api/admin/media", requireAuth, (req, res) => {
  const files = fs.readdirSync(UPLOAD_DIR)
    .filter((f) => MEDIA_RE.test(f))
    .map((f) => {
      const s = fs.statSync(path.join(UPLOAD_DIR, f));
      return { name: f, url: `/uploads/${f}`, size: s.size, createdAt: s.mtime.toISOString() };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json(files);
});

app.delete("/api/admin/media/:name", requireAuth, (req, res) => {
  if (!MEDIA_RE.test(req.params.name)) return res.status(400).json({ error: "Bad file name" });
  fs.rmSync(path.join(UPLOAD_DIR, req.params.name), { force: true });
  res.json({ ok: true });
});

/* ---------- static files ---------- */
app.use("/uploads", express.static(UPLOAD_DIR, { maxAge: "7d", index: false }));
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR)); // production: serves your built website too
} else {
  app.get("/", (req, res) => {
    res.send("Supriya Heals API is running. Website: http://localhost:5173  Admin: http://localhost:5173/#/admin");
  });
}

app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Server error. Check the backend terminal." });
});

app.listen(PORT, () => console.log(`Supriya Heals server running on http://localhost:${PORT}`));