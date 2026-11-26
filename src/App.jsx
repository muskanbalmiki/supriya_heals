
// import React, { useEffect, useState } from "react";
// import { site, images } from "./content.js";
// import { LangProvider, useLang, useContent, LANGS } from "./i18n.jsx";
// import { CtaArt, ServiceIcon, SocialIcon } from "./components/Art.jsx";
// import Photo from "./components/Photo.jsx";
// import HeroSection from "./components/section/HeroSection.jsx";
// import { useCart, ShopMarquee, ShopPage, QuickView, CartDrawer } from "./Shop.jsx";

// const waLink = (text = "") =>
//   `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// const NAV_HREFS = ["#home", "#about", "#services", "#/shop", "#gallery", "#blog", "#contact"];

// function Header({ count, openCart }) {
//   const { ui } = useContent();
//   const { lang, setLang } = useLang();
//   const [open, setOpen] = useState(false);
//   return (
//     <header className="header">
//       <a className="brand" href="#home" onClick={() => setOpen(false)}>
//         <span className="brand-logo"><img src="/logo.jpg" alt="" /></span>
//         <span className="brand-name">Supriya <em>Heals</em></span>
//       </a>
//       <div className="lang" role="group" aria-label="Language">
//         {LANGS.map(([code, label]) => (
//           <button key={code} className={lang === code ? "on" : ""} onClick={() => setLang(code)}>{label}</button>
//         ))}
//       </div>
//       <button className="cart-btn" onClick={openCart} aria-label={`Open cart, ${count} items`}>
//         <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
//         {count > 0 && <span className="badge">{count}</span>}
//       </button>
//       <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
//         <span className="sr">Menu</span>
//         <span className="bars" />
//       </button>
//       <nav id="nav" className={open ? "nav open" : "nav"}>
//         {NAV_HREFS.map((href, i) => (
//           <a key={href} href={href} onClick={() => setOpen(false)}>{ui.nav[i]}</a>
//         ))}
//         <a className="btn btn-gold btn-sm" href="#contact" onClick={() => setOpen(false)}>{ui.book}</a>
//       </nav>
//     </header>
//   );
// }

// function Hero() {
//   const { highlights, ui } = useContent();
//   return (
//     <>
//       <HeroSection whatsapp={waLink(ui.wa.talk)} />
//       <div className="wrap">
//         <ul className="strip">
//           {highlights.map(([t, d]) => (
//             <li key={t}><strong>{t}</strong><span>{d}</span></li>
//           ))}
//         </ul>
//       </div>
//       <QuickServices />
//     </>
//   );
// }

// function QuickServices() {
//   const { services, ui } = useContent();
//   return (
//     <section className="quick-services" aria-label="Services">
//       <div className="wrap quick-row">
//         {services.items.map((s) => (
//           <a key={s.title} href="#services" className="quick-item">
//             <span className="quick-ic"><ServiceIcon name={s.icon} /></span>
//             <span>{s.title}</span>
//           </a>
//         ))}
//         <a href="#/shop" className="quick-item">
//           <span className="quick-ic">
//             <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
//           </span>
//           <span>{ui.shopCrystals}</span>
//         </a>
//       </div>
//     </section>
//   );
// }

// function About() {
//   const { about, ui } = useContent();
//   return (
//     <section id="about" className="section about">
//       <div className="wrap about-grid">
//         <div className="collage">
//           <Photo className="c1" src="/images/about1.jpeg" alt="Healing space with chakra lotus artwork" name="about1.jpeg" />
//           <Photo className="c2" src="/images/about2.jpeg" alt="Reiki healing session" name="about2.jpeg" />
//         </div>
//         <div>
//           <span className="eyebrow">{ui.aboutEyebrow}</span>
//           <h2>{about.heading}</h2>
//           {about.paragraphs.map((p) => <p key={p} className="lead">{p}</p>)}
//           <a className="btn btn-line" href="#meet">{ui.knowMore}</a>
//         </div>
//       </div>
//     </section>
//   );
// }

// function Services({ onPick }) {
//   const { services, ui } = useContent();
//   return (
//     <section id="services" className="section tint">
//       <div className="wrap">
//         <div className="section-head">
//           <span className="eyebrow">{ui.servicesEyebrow}</span>
//           <h2>{services.heading}</h2>
//           <p>{services.sub}</p>
//         </div>
//         <div className="service-grid">
//           {services.items.map((s) => {
//             // works with one photo ("/a.jpg") or several (["/a.jpg", "/b.jpg"])
//             const pics = [].concat(images.services[s.icon] || []);
//             return (
//               <article key={s.title} className="service">
//                 <div className={pics.length > 1 ? "service-photo multi" : "service-photo"}>
//                   {pics.length ? (
//                     pics.map((src, i) => (
//                       <Photo
//                         key={src}
//                         className="sp"
//                         src={src}
//                         alt={`${s.title} ${i + 1}`}
//                         name={src.split("/").pop()}
//                       />
//                     ))
//                   ) : (
//                     <Photo className="sp" src="" alt={s.title} name={`service-${s.icon}.jpg`} />
//                   )}
//                   <span className="service-icon"><ServiceIcon name={s.icon} /></span>
//                 </div>
//                 <div className="service-body">
//                   <h3>{s.title}</h3>
//                   <p>{s.text}</p>
//                   <a className="btn btn-gold btn-sm" href="#contact" onClick={() => onPick(s.title)}>{ui.bookNow}</a>
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Meet() {
//   const { meet, ui } = useContent();
//   return (
//     <section id="meet" className="section lavender">
//       <div className="wrap meet">
//         <div className="portrait">
//           <Photo
//             src={meet.photo}
//             alt="Supriya Tambe"
//             name="supriya.jpg"
//             fallback={<div className="portrait-ph"><img src="/images/supriyatambe.jpeg" alt="Supriya Heals logo" /></div>}
//           />
//         </div>
//         <div>
//           <span className="eyebrow">{ui.guideEyebrow}</span>
//           <h2>{meet.heading}</h2>
//           <p className="script">{meet.sub}</p>
//           {meet.paragraphs.map((p) => <p key={p}>{p}</p>)}
//           <a className="btn btn-gold" href="#contact">{ui.connect}</a>
//         </div>
//       </div>
//     </section>
//   );
// }

// function Process() {
//   const { process } = useContent();
//   return (
//     <section className="section">
//       <div className="wrap">
//         <div className="section-head"><h2>{process.heading}</h2></div>
//         <ol className="steps">
//           {process.steps.map(([t, d], i) => (
//             <li key={t}>
//               <span className="step-no">{i + 1}</span>
//               <h3>{t}</h3>
//               <p>{d}</p>
//             </li>
//           ))}
//         </ol>
//       </div>
//     </section>
//   );
// }

// function Gallery() {
//   const { gallerySection, ui } = useContent();
//   const [open, setOpen] = useState(null);
//   const [bad, setBad] = useState({});
//   useEffect(() => {
//     if (open === null) return;
//     const onKey = (e) => e.key === "Escape" && setOpen(null);
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open]);
//   return (
//     <section id="gallery" className="section lavender">
//       <div className="wrap">
//         <div className="section-head">
//           <span className="eyebrow">{ui.galleryEyebrow}</span>
//           <h2>{gallerySection.heading}</h2>
//           <p>{gallerySection.sub}</p>
//         </div>
//         <div className="gallery">
//           {images.gallery.map((g, i) => (
//             <button
//               key={g.src}
//               className={`g g${i + 1}`}
//               disabled={bad[i]}
//               onClick={() => setOpen(i)}
//               aria-label={`Open photo: ${g.alt}`}
//             >
//               <Photo src={g.src} alt={g.alt} name={g.src.split("/").pop()} onFail={() => setBad((b) => ({ ...b, [i]: true }))} />
//             </button>
//           ))}
//         </div>
//       </div>
//       {open !== null && (
//         <div className="modal-back" onClick={() => setOpen(null)}>
//           <img className="lightbox" src={images.gallery[open].src} alt={images.gallery[open].alt} />
//         </div>
//       )}
//     </section>
//   );
// }

// function Testimonials() {
//   const { testimonials, ui } = useContent();
//   const items = testimonials.items;
//   return (
//     <section className="section tint">
//       <div className="wrap">
//         <div className="section-head">
//           <span className="eyebrow">{ui.testiEyebrow}</span>
//           <h2>{testimonials.heading}</h2>
//           <p>{testimonials.sub}</p>
//         </div>
//         {items.length ? (
//           <div className="quote-grid">
//             {items.map((t) => (
//               <figure key={t.name} className="quote">
//                 {t.rating ? <div className="stars" aria-label={`${t.rating} out of 5 stars`}>{"★".repeat(t.rating)}</div> : null}
//                 <blockquote>{t.review}</blockquote>
//                 <figcaption><strong>{t.name}</strong>{t.service ? <span>{t.service}</span> : null}</figcaption>
//               </figure>
//             ))}
//           </div>
//         ) : (
//           <div className="quote-empty">
//             <p>{ui.testiEmpty}</p>
//             <a className="btn btn-line" href={waLink(ui.wa.shareMsg)} target="_blank" rel="noreferrer">{ui.shareExp}</a>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// function Blog() {
//   const { blog, ui } = useContent();
//   return (
//     <section id="blog" className="section">
//       <div className="wrap">
//         <div className="section-head">
//           <span className="eyebrow">{ui.blogEyebrow}</span>
//           <h2>{blog.heading}</h2>
//           <p>{blog.sub}</p>
//         </div>
//       </div>
//       <div className="blog-scroll" tabIndex={0} aria-label="Blog articles">
//         {blog.categories.map((c, i) => (
//           <a key={c} className="post" href={site.instagram} target="_blank" rel="noreferrer">
//             <Photo src={images.blog[i]} alt={c} name={`blog-${i + 1}.jpg`} />
//             <div className="post-body">
//               <span className="post-tag">{ui.article}</span>
//               <h3>{c}</h3>
//               <span className="text-link">{ui.readMore}</span>
//             </div>
//           </a>
//         ))}
//       </div>
//       <div className="center"><a className="btn btn-line" href={site.instagram} target="_blank" rel="noreferrer">{ui.exploreAll}</a></div>
//     </section>
//   );
// }

// function FAQ() {
//   const { faqs } = useContent();
//   return (
//     <section className="section lavender">
//       <div className="wrap narrow">
//         <div className="section-head"><h2>{faqs.heading}</h2></div>
//         <div className="faq">
//           {faqs.items.map(([q, a]) => (
//             <details key={q}>
//               <summary>{q}</summary>
//               <p>{a}</p>
//             </details>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Contact({ service, setService }) {
//   const { cta, services, ui } = useContent();
//   const [form, setForm] = useState({ name: "", phone: "", message: "" });
//   const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

//   const submit = (e) => {
//     e.preventDefault();
//     const text = [
//       ui.wa.hello,
//       `${ui.wa.myName} ${form.name}.`,
//       service ? `${ui.wa.interested} ${service}.` : "",
//       form.message ? `${ui.wa.msg} ${form.message}` : "",
//       `${ui.wa.contactNo} ${form.phone}`,
//     ].filter(Boolean).join("\n");
//     window.open(waLink(text), "_blank", "noopener");
//   };

//   return (
//     <section id="contact" className="cta">
//       <div className="wrap cta-grid">
//         <div className="cta-copy">
//           <CtaArt />
//           <h2>{cta.title}</h2>
//           <p className="cta-line">{cta.line}</p>
//           <p>{cta.text}</p>
//           <p className="cta-contact">
//             <a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a><br />
//             <a href={`mailto:${site.email}`}>{site.email}</a>
//           </p>
//         </div>
//         <form className="form" onSubmit={submit}>
//           <h3>{cta.button}</h3>
//           <label>{ui.form.name}
//             <input required value={form.name} onChange={set("name")} autoComplete="name" />
//           </label>
//           <label>{ui.form.phone}
//             <input required type="tel" value={form.phone} onChange={set("phone")} autoComplete="tel" />
//           </label>
//           <label>{ui.form.service}
//             <select value={service} onChange={(e) => setService(e.target.value)}>
//               <option value="">{ui.form.notSure}</option>
//               {services.items.map((s) => <option key={s.title}>{s.title}</option>)}
//             </select>
//           </label>
//           <label>{ui.form.message}
//             <textarea rows="3" value={form.message} onChange={set("message")} />
//           </label>
//           <button className="btn btn-gold" type="submit">{ui.form.send}</button>
//           <p className="form-note">{ui.form.note}</p>
//         </form>
//       </div>
//     </section>
//   );
// }

// function Footer({ openLegal }) {
//   const { site: S, services, ui } = useContent();
//   const socials = [
//     ["instagram", site.instagram],
//     ["facebook", site.facebook],
//     ["youtube", site.youtube],
//   ].filter(([, url]) => url);

//   return (
//     <footer className="footer">
//       <div className="wrap footer-grid">
//         <div className="footer-about">
//           <img className="footer-logo" src="/logo.jpg" alt="Supriya Heals" />
//           <p>{S.shortDescription}</p>
//         </div>
//         <div>
//           <h4>{ui.footer.quickLinks}</h4>
//           <ul>{NAV_HREFS.map((h, i) => <li key={h}><a href={h}>{ui.nav[i]}</a></li>)}</ul>
//         </div>
//         <div>
//           <h4>{ui.footer.services}</h4>
//           <ul>
//             {services.items.slice(0, 4).map((s) => (
//               <li key={s.title}><a href="#services">{s.title}</a></li>
//             ))}
//             <li><a href="#/shop">{ui.shopCrystals}</a></li>
//           </ul>
//         </div>
//         <div>
//           <h4>{ui.footer.contact}</h4>
//           <ul>
//             <li><a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a></li>
//             <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
//           </ul>
//           <div className="social">
//             {socials.map(([n, url]) => (
//               <a key={n} href={url} target="_blank" rel="noreferrer" aria-label={n}><SocialIcon name={n} /></a>
//             ))}
//           </div>
//         </div>
//       </div>
//       <div className="wrap footer-base">
//         <div className="legal-links">
//           <button onClick={() => openLegal("privacy")}>{ui.footer.privacy}</button>
//           <button onClick={() => openLegal("terms")}>{ui.footer.terms}</button>
//           <button onClick={() => openLegal("disclaimer")}>{ui.footer.disclaimer}</button>
//         </div>
//         <p>{ui.footer.copyright}</p>
//       </div>
//     </footer>
//   );
// }

// function LegalModal({ kind, onClose }) {
//   const { legal, ui } = useContent();
//   useEffect(() => {
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [onClose]);
//   if (!kind) return null;
//   const titles = { privacy: ui.footer.privacy, terms: ui.footer.terms, disclaimer: ui.footer.disclaimer };
//   return (
//     <div className="modal-back" onClick={onClose}>
//       <div className="modal" role="dialog" aria-modal="true" aria-label={titles[kind]} onClick={(e) => e.stopPropagation()}>
//         <h3>{titles[kind]}</h3>
//         <p>{legal[kind]}</p>
//         <button className="btn btn-gold btn-sm" onClick={onClose}>{ui.footer.close}</button>
//       </div>
//     </div>
//   );
// }

// function useRoute() {
//   const get = () => (window.location.hash.startsWith("#/shop") ? "shop" : "home");
//   const [route, setRoute] = useState(get);
//   useEffect(() => {
//     const on = () => setRoute(get());
//     window.addEventListener("hashchange", on);
//     return () => window.removeEventListener("hashchange", on);
//   }, []);
//   useEffect(() => {
//     const h = window.location.hash;
//     if (route === "shop") { if (h === "#/shop") window.scrollTo(0, 0); return; }
//     if (h.length > 1) requestAnimationFrame(() => document.querySelector(h)?.scrollIntoView());
//   }, [route]);
//   return route;
// }

// function FloatingActions({ count, openCart }) {
//   const { ui } = useContent();
//   return (
//     <div className="fab-stack">
//       <button className="fab fab-cart" onClick={openCart} aria-label={`Open cart, ${count} items`}>
//         <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
//         {count > 0 && <span className="badge">{count}</span>}
//       </button>
//       <a className="fab fab-wa" href={waLink(ui.wa.general)} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
//         <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.500l1.200-4.300A8.500 8.500 0 1 1 20.500 12z" /><path d="M9 9.200c.3 2.500 2.500 4.800 5.800 5.800l1.200-1.500-2-1-.9.900c-.9-.4-1.700-1.200-2.200-2.200l.9-.8-1-2z" /></svg>
//       </a>
//       <a className="fab fab-call" href={`tel:+${site.whatsappNumber}`} aria-label="Call us">
//         <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
//       </a>
//     </div>
//   );
// }

// function AppInner() {
//   const { ui } = useContent();
//   const [service, setService] = useState("");
//   const [legalKind, setLegalKind] = useState(null);
//   const [view, setView] = useState(null);
//   const [cartOpen, setCartOpen] = useState(false);
//   const cart = useCart();
//   const route = useRoute();
//   const openCart = () => setCartOpen(true);
//   return (
//     <>
//       <div className="topbar">
//         <div className="topbar-in">
//           <a href={`tel:+${site.whatsappNumber}`}>{site.phoneDisplay}</a>
//           <a href={`mailto:${site.email}`}>{site.email}</a>
//           <a className="topbar-wa" href={waLink(ui.wa.general)} target="_blank" rel="noreferrer">{ui.chat}</a>
//         </div>
//       </div>
//       <Header count={cart.count} openCart={openCart} />
//       <main>
//         {route === "shop" ? (
//           <ShopPage onView={setView} onAdd={cart.add} />
//         ) : (
//           <>
//             <Hero />
//             <About />
//             <Services onPick={setService} />
//             <ShopMarquee onView={setView} onAdd={cart.add} />
//             <Meet />
//             <Process />
//             <Gallery />
//             <Testimonials />
//             <Blog />
//             <FAQ />
//             <Contact service={service} setService={setService} />
//           </>
//         )}
//       </main>
//       <Footer openLegal={setLegalKind} />
//       <LegalModal kind={legalKind} onClose={() => setLegalKind(null)} />
//       <QuickView key={view?.id} p={view} onClose={() => setView(null)} onAdd={cart.add} />
//       <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
//       <FloatingActions count={cart.count} openCart={openCart} />
//     </>
//   );
// }

// export default function App() {
//   return (
//     <LangProvider>
//       <AppInner />
//     </LangProvider>
//   );
// }

import React, { Suspense, lazy, useEffect, useState } from "react";
import { LangProvider } from "./i18n.jsx";
import { useCart } from "./hooks/useCart.js";
import { useRoute } from "./hooks/useRoute.js";

import TopBar from "./components/layout/TopBar.jsx";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import FloatingActions from "./components/layout/FloatingActions.jsx";

import HeroSection from "./components/section/HeroSection.jsx";
import Highlights from "./components/section/Highlights.jsx";
import QuickServices from "./components/section/QuickServices.jsx";
import About from "./components/section/About.jsx";
import Services from "./components/section/Services.jsx";
import Meet from "./components/section/Meet.jsx";
import Process from "./components/section/Process.jsx";
import Gallery from "./components/section/Gallery.jsx";
import Testimonials from "./components/section/Testimonials.jsx";
import Blog from "./components/section/Blog.jsx";
import FAQ from "./components/section/FAQ.jsx";
import Contact from "./components/section/Contact.jsx";

import ShopMarquee from "./components/shop/ShopMarquee.jsx";
import ShopPage from "./components/shop/ShopPage.jsx";
import QuickView from "./components/shop/QuickView.jsx";
import CartDrawer from "./components/shop/CartDrawer.jsx";
import LegalModal from "./components/shop/LegalModal.jsx";

/* The admin panel is loaded only when someone opens  yourdomain/#/admin */
const AdminApp = lazy(() => import("./admin/AdminApp.jsx"));

function useIsAdmin() {
  const get = () => window.location.hash.startsWith("#/admin");
  const [isAdmin, setIsAdmin] = useState(get);
  useEffect(() => {
    const on = () => setIsAdmin(get());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return isAdmin;
}

/* =====================================================
   The PAGE: the order of the sections is decided here.
   To move a section up/down, move its line. To hide one, delete its line.
   ===================================================== */
function AppInner() {
  const [service, setService] = useState("");
  const [legalKind, setLegalKind] = useState(null);
  const [view, setView] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const cart = useCart();
  const route = useRoute();
  const openCart = () => setCartOpen(true);
  return (
    <>
      <TopBar />
      <Header count={cart.count} openCart={openCart} />
      <main>
        {route === "shop" ? (
          <ShopPage onView={setView} onAdd={cart.add} />
        ) : (
          <>
            <HeroSection />
            <Highlights />
            <QuickServices />
            <About />
            <Services onPick={setService} />
            <ShopMarquee onView={setView} onAdd={cart.add} />
            <Meet />
            <Process />
            <Gallery />
            <Testimonials />
            <Blog />
            <FAQ />
            <Contact service={service} setService={setService} />
          </>
        )}
      </main>
      <Footer openLegal={setLegalKind} />
      <LegalModal kind={legalKind} onClose={() => setLegalKind(null)} />
      <QuickView key={view?.id} p={view} onClose={() => setView(null)} onAdd={cart.add} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
      <FloatingActions count={cart.count} openCart={openCart} />
    </>
  );
}

export default function App() {
  const isAdmin = useIsAdmin();
  if (isAdmin) {
    return (
      <Suspense fallback={null}>
        <AdminApp />
      </Suspense>
    );
  }
  return (
    <LangProvider>
      <AppInner />
    </LangProvider>
  );
}