"use client";

import { useState } from "react";
import Image from "next/image";
import { useMobile } from "../hooks/useMobile";

const treatments = [
  { image: "/assets/sixth-section/treatment1.png", title: "Scalp Revival Therapy", body: "Targeted treatment to improve microcirculation, reduce inflammation, and reactivate dormant follicles at the root level." },
  { image: "/assets/sixth-section/treatment1.png", title: "PRP Therapy", body: "Platelet-rich plasma injected into the scalp to stimulate follicle regeneration using your body's own growth factors." },
  { image: "/assets/sixth-section/treatment1.png", title: "Low Level Laser Therapy", body: "FDA-cleared photobiomodulation that energises weakened follicles and slows pattern hair loss progression." },
  { image: "/assets/sixth-section/treatment1.png", title: "Mesotherapy", body: "Microinjections of vitamins, enzymes, and nutrients delivered directly into the scalp to nourish follicles." },
];

export default function TreatmentCarousel() {
  const [current, setCurrent] = useState(0);
  const isMobile = useMobile();

  const cardWidth = isMobile ? 88 : 82;
  const prev = () => setCurrent((c) => (c - 1 + treatments.length) % treatments.length);
  const next = () => setCurrent((c) => (c + 1) % treatments.length);

  return (
    <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
          transform: `translateX(calc(${current} * (-${cardWidth}vw - 16px)))`,
          gap: "16px",
          paddingLeft: "6vw",
          paddingRight: "6vw",
        }}
      >
        {treatments.map((t, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              flex: `0 0 ${cardWidth}vw`,
              borderRadius: "16px",
              overflow: "hidden",
              position: "relative",
              height: isMobile ? "clamp(260px, 60vw, 420px)" : "clamp(320px, 38vw, 560px)",
              cursor: i !== current ? "pointer" : "default",
              transition: "opacity 0.4s",
              opacity: i === current ? 1 : 0.5,
            }}
          >
            <Image src={t.image} alt={t.title} fill style={{ objectFit: "cover" }} priority={i === 0} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)" }} />
            {i === current && (
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  transform: "translateY(-50%)",
                  right: isMobile ? "5%" : "6%",
                  textAlign: "left",
                  width: isMobile ? "80%" : "38%",
                }}
              >
                <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: isMobile ? "clamp(22px, 6vw, 32px)" : "clamp(28px, 2.8vw, 44px)", color: "#ffffff", lineHeight: 1.1, margin: "0 0 16px 0" }}>{t.title}</p>
                <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: isMobile ? "14px" : "16px", color: "rgba(255,255,255,0.85)", lineHeight: 1.4, margin: 0 }}>{t.body}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", padding: "24px 6vw 0" }}>
        {[{ fn: prev, d: "M11 4L6 9L11 14" }, { fn: next, d: "M7 4L12 9L7 14" }].map(({ fn, d }, i) => (
          <button key={i} onClick={fn} aria-label={i === 0 ? "Previous" : "Next"} className="btn-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d={d} stroke="#0f0f0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}
