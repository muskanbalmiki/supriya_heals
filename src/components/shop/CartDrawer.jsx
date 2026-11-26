// import React, { useEffect, useState } from "react";
// import { site } from "../../data/content.js";
// import { useContent } from "../../i18n.jsx";
// import Photo from "../Photo.jsx";
// import { money } from "../../utils/money.js";
// import { productImage } from "../../utils/productImage.js";

// export default function CartDrawer({ open, onClose, cart }) {
//   const { ui } = useContent();
//   const [form, setForm] = useState({ name: "", phone: "", address: "" });
//   const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => e.key === "Escape" && onClose();
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, onClose]);

//   const order = (e) => {
//     e.preventDefault();
//     const text = [
//       ui.shop.orderIntro,
//       ...cart.lines.map((l) => `• ${l.qty} x ${l.product.name} - ${money(l.qty * l.product.price)}`),
//       `${ui.shop.total}: ${money(cart.total)}`,
//       "",
//       `${ui.shop.nameL} ${form.name}`,
//       `${ui.shop.phoneL} ${form.phone}`,
//       form.address ? `${ui.shop.deliveryAddr} ${form.address}` : "",
//     ].filter((x) => x !== "").join("\n");
//     window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
//   };

//   return (
//     <div className={open ? "drawer-wrap open" : "drawer-wrap"} aria-hidden={!open}>
//       <div className="drawer-back" onClick={onClose} />
//       <aside className="drawer" role="dialog" aria-label="Your cart">
//         <div className="drawer-head">
//           <h3>{ui.shop.cart} ({cart.count})</h3>
//           <button onClick={onClose} aria-label="Close cart">×</button>
//         </div>
//         {cart.lines.length === 0 ? (
//           <div className="drawer-empty">
//             <p>{ui.shop.cartEmpty}</p>
//             <a className="btn btn-gold btn-sm" href="#/shop" onClick={onClose}>{ui.shop.browse}</a>
//           </div>
//         ) : (
//           <>
//             <ul className="cart-list">
//               {cart.lines.map(({ product: p, qty }) => (
//                 <li key={p.id}>
//                   <div className="cart-thumb"><Photo src={productImage(p)} alt="" /></div>
//                   <div className="cart-info">
//                     <strong>{p.name}</strong>
//                     <span>{money(p.price)}</span>
//                     <div className="qty sm">
//                       <button aria-label="Decrease" onClick={() => cart.setQty(p.id, qty - 1)}>−</button>
//                       <span>{qty}</span>
//                       <button aria-label="Increase" onClick={() => cart.setQty(p.id, qty + 1)}>+</button>
//                     </div>
//                   </div>
//                   <button className="cart-x" onClick={() => cart.remove(p.id)} aria-label={`${ui.shop.remove} ${p.name}`}>{ui.shop.remove}</button>
//                 </li>
//               ))}
//             </ul>
//             <form className="drawer-foot" onSubmit={order}>
//               <div className="total"><span>{ui.shop.total}</span><strong>{money(cart.total)}</strong></div>
//               <input required placeholder={ui.shop.yourName} value={form.name} onChange={set("name")} autoComplete="name" />
//               <input required type="tel" placeholder={ui.shop.phoneNumber} value={form.phone} onChange={set("phone")} autoComplete="tel" />
//               <textarea rows="2" placeholder={ui.shop.address} value={form.address} onChange={set("address")} />
//               <button className="btn btn-gold" type="submit">{ui.shop.placeOrder}</button>
//               <p className="shop-note">{ui.shop.orderNote}</p>
//             </form>
//           </>
//         )}
//       </aside>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useContent } from "../../i18n.jsx";
import { api } from "../../api.js";
import Photo from "../Photo.jsx"; // keep your existing path for Photo
import { money } from "../../utils/money.js"; // keep your existing import for money

const img = (p) => p.image || `/images/products/${p.id}.jpg`;

export default function CartDrawer({ open, onClose, cart }) {
  const { ui, site } = useContent();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const order = (e) => {
    e.preventDefault();

    // Save the order in the admin panel. A failure here never blocks the customer.
    api.sendEnquiry({
      type: "order",
      name: form.name,
      phone: form.phone,
      message:
        cart.lines.map((l) => `${l.qty} x ${l.product.name}`).join("\n") +
        `\nTotal: ${money(cart.total)}\n${form.address}`,
    }).catch(() => {});

    const text = [
      ui.shop.orderIntro,
      ...cart.lines.map((l) => `• ${l.qty} x ${l.product.name} - ${money(l.qty * l.product.price)}`),
      `${ui.shop.total}: ${money(cart.total)}`,
      "",
      `${ui.shop.nameL} ${form.name}`,
      `${ui.shop.phoneL} ${form.phone}`,
      form.address ? `${ui.shop.deliveryAddr} ${form.address}` : "",
    ].filter((x) => x !== "").join("\n");
    window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <div className={open ? "drawer-wrap open" : "drawer-wrap"} aria-hidden={!open}>
      <div className="drawer-back" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="Your cart">
        <div className="drawer-head">
          <h3>{ui.shop.cart} ({cart.count})</h3>
          <button onClick={onClose} aria-label="Close cart">×</button>
        </div>
        {cart.lines.length === 0 ? (
          <div className="drawer-empty">
            <p>{ui.shop.cartEmpty}</p>
            <a className="btn btn-gold btn-sm" href="#/shop" onClick={onClose}>{ui.shop.browse}</a>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.lines.map(({ product: p, qty }) => (
                <li key={p.id}>
                  <div className="cart-thumb"><Photo src={img(p)} alt="" /></div>
                  <div className="cart-info">
                    <strong>{p.name}</strong>
                    <span>{money(p.price)}</span>
                    <div className="qty sm">
                      <button aria-label="Decrease" onClick={() => cart.setQty(p.id, qty - 1)}>−</button>
                      <span>{qty}</span>
                      <button aria-label="Increase" onClick={() => cart.setQty(p.id, qty + 1)}>+</button>
                    </div>
                  </div>
                  <button className="cart-x" onClick={() => cart.remove(p.id)} aria-label={`${ui.shop.remove} ${p.name}`}>{ui.shop.remove}</button>
                </li>
              ))}
            </ul>
            <form className="drawer-foot" onSubmit={order}>
              <div className="total"><span>{ui.shop.total}</span><strong>{money(cart.total)}</strong></div>
              <input required placeholder={ui.shop.yourName} value={form.name} onChange={set("name")} autoComplete="name" />
              <input required type="tel" placeholder={ui.shop.phoneNumber} value={form.phone} onChange={set("phone")} autoComplete="tel" />
              <textarea rows="2" placeholder={ui.shop.address} value={form.address} onChange={set("address")} />
              <button className="btn btn-gold" type="submit">{ui.shop.placeOrder}</button>
              <p className="shop-note">{ui.shop.orderNote}</p>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}