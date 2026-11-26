
// import React, { useState } from "react";
// import { images } from "../../data/content.js";
// import { useContent } from "../../i18n.jsx";
// import "../../hero.css";

// const COLORS = ["#9a7b4f", "#4aa3d8", "#e8793a", "#bfe3d6", "#a98be0"];

// /* [top position in the image, colour] — crown first, root last */
// const CHAKRAS = [
//   ["25.9%", "#a855f7"],
//   ["31.5%", "#4f6bff"],
//   ["38.3%", "#22d3ee"],
//   ["44.3%", "#7ee02c"],
//   ["51%", "#ffd23a"],
//   ["57.5%", "#ff9a1f"],
//   ["64%", "#ff2a2a"],
// ];

// /* [left, top, delay] for the twinkling sparkles */
// const SPARKLES = [
//   ["12%", "22%", "0s"],
//   ["86%", "18%", "1.2s"],
//   ["8%", "62%", "2.1s"],
//   ["92%", "58%", "0.6s"],
//   ["24%", "90%", "1.7s"],
//   ["78%", "88%", "2.6s"],
// ];

// export default function HeroSection({ whatsapp }) {
//   const { hero, ui } = useContent();
//   const [bg, setBg] = useState(true);
//   return (
//     <section id="home" className="vh">
//       {bg && <img className="vh-photo" src={images.hero} alt="" onError={() => setBg(false)} />}
//       <div className="vh-pattern" aria-hidden="true" />

//       <div className="vh-text">
//         <span className="vh-eyebrow"><i /> {ui.heroEyebrow}</span>
//         <h1>{hero.title}</h1>
//         <p className="vh-tag">{hero.tagline}</p>
//         <p className="vh-line">{hero.line}</p>
//         <p className="vh-copy">{hero.text}</p>
//         <div className="vh-btns">
//           <a className="btn btn-gold" href="#contact">{ui.book}</a>
//           <a className="btn btn-line" href={whatsapp} target="_blank" rel="noreferrer">{ui.chat}</a>
//         </div>
//         <ul className="vh-elements" aria-label="The five elements">
//           {ui.elements.map((n, i) => (
//             <li key={n}><span style={{ background: COLORS[i] }} />{n}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="vh-visual">
//         {/* soft glow that breathes behind the artwork */}
//         <div className="vh-glow" aria-hidden="true" />

//         {/* slowly spinning orbit rings */}
//         <div className="vh-ring vh-ring-a" aria-hidden="true" />
//         <div className="vh-ring vh-ring-b" aria-hidden="true" />

//         {/* artwork + chakra pulses float together */}
//         <div className="vh-art">
//           <img
//             className="vh-art-img"
//             src="/images/chakra-compass.png"
//             alt="Meditating figure with seven glowing chakras inside a Vastu direction compass"
//           />
//           {CHAKRAS.map(([top, color], i) => (
//             <span
//               key={color}
//               className="vh-chakra"
//               aria-hidden="true"
//               style={{
//                 "--y": top,
//                 "--c": color,
//                 "--d": `${(CHAKRAS.length - 1 - i) * 0.35}s`,
//               }}
//             />
//           ))}
//         </div>

//         {SPARKLES.map(([l, t, d], i) => (
//           <span key={i} className="vh-spark" aria-hidden="true" style={{ left: l, top: t, animationDelay: d }} />
//         ))}

//         <div className="vh-chip vh-chip-a">
//           <strong>{ui.chipA[0]}</strong>
//           {/* <span>{ui.chipA[1]}</span> */}
//         </div>
//         <div className="vh-chip vh-chip-b">
//           <strong>{ui.chipB[0]}</strong>
//           {/* <span>{ui.chipB[1]}</span> */}
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from "react";
import { images } from "../../data/content.js";
import { useContent } from "../../i18n.jsx";
import { waLink } from "../../utils/waLink.js";
import "../../Hero.css";

const COLORS = ["#9a7b4f", "#4aa3d8", "#e8793a", "#bfe3d6", "#a98be0"];

/* [top position in the image, colour] — crown first, root last */
const CHAKRAS = [
  ["25.9%", "#a855f7"],
  ["31.5%", "#4f6bff"],
  ["38.3%", "#22d3ee"],
  ["44.3%", "#7ee02c"],
  ["51%", "#ffd23a"],
  ["57.5%", "#ff9a1f"],
  ["64%", "#ff2a2a"],
];

/* [left, top, delay] for the twinkling sparkles */
const SPARKLES = [
  ["12%", "22%", "0s"],
  ["86%", "18%", "1.2s"],
  ["8%", "62%", "2.1s"],
  ["92%", "58%", "0.6s"],
  ["24%", "90%", "1.7s"],
  ["78%", "88%", "2.6s"],
];

export default function HeroSection() {
  const { hero, ui } = useContent();
  const whatsapp = waLink(ui.wa.talk);
  const [bg, setBg] = useState(true);
  return (
    <section id="home" className="vh">
      {bg && <img className="vh-photo" src={images.hero} alt="" onError={() => setBg(false)} />}
      <div className="vh-pattern" aria-hidden="true" />

      <div className="vh-text">
        <span className="vh-eyebrow"><i /> {ui.heroEyebrow}</span>
        <h1>{hero.title}</h1>
        <p className="vh-tag">{hero.tagline}</p>
        <p className="vh-line">{hero.line}</p>
        <p className="vh-copy">{hero.text}</p>
        <div className="vh-btns">
          <a className="btn btn-gold" href="#contact">{ui.book}</a>
          <a className="btn btn-line" href={whatsapp} target="_blank" rel="noreferrer">{ui.chat}</a>
        </div>
        <ul className="vh-elements" aria-label="The five elements">
          {ui.elements.map((n, i) => (
            <li key={n}><span style={{ background: COLORS[i] }} />{n}</li>
          ))}
        </ul>
      </div>

      <div className="vh-visual">
        {/* soft glow that breathes behind the artwork */}
        <div className="vh-glow" aria-hidden="true" />

        {/* slowly spinning orbit rings */}
        <div className="vh-ring vh-ring-a" aria-hidden="true" />
        <div className="vh-ring vh-ring-b" aria-hidden="true" />

        {/* artwork + chakra pulses float together */}
        <div className="vh-art">
          <img
            className="vh-art-img"
            src="/images/chakra-compass.png"
            alt="Meditating figure with seven glowing chakras inside a Vastu direction compass"
          />
          {CHAKRAS.map(([top, color], i) => (
            <span
              key={color}
              className="vh-chakra"
              aria-hidden="true"
              style={{
                "--y": top,
                "--c": color,
                "--d": `${(CHAKRAS.length - 1 - i) * 0.35}s`,
              }}
            />
          ))}
        </div>

        {SPARKLES.map(([l, t, d], i) => (
          <span key={i} className="vh-spark" aria-hidden="true" style={{ left: l, top: t, animationDelay: d }} />
        ))}

        <div className="vh-chip vh-chip-a">
          <strong>{ui.chipA[0]}</strong>
          {/* <span>{ui.chipA[1]}</span> */}
        </div>
        <div className="vh-chip vh-chip-b">
          <strong>{ui.chipB[0]}</strong>
          {/* <span>{ui.chipB[1]}</span> */}
        </div>
      </div>
    </section>
  );
}