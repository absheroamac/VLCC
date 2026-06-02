"use client";

import { useState } from "react";
import Image from "next/image";
import { useMobile } from "../hooks/useMobile";

const doctors = [
  { image: "/assets/eighth-section/dr-1.png", name: "Dr. Deepa Mehta", title: "Senior Trichologist", meta: "14 years · 4,200+ cases" },
  { image: "/assets/eighth-section/dr-2.png", name: "Dr. Rajan Kulkarni", title: "Dermatologist", meta: "11 years · 3,800+ consultations" },
  { image: "/assets/eighth-section/dr-3.png", name: "Sunita Arora", title: "Clinical Nutritionist", meta: "9 years · Nutrition & Hair Loss" },
  { image: "/assets/eighth-section/dr-4.png", name: "Dr. Deepa Mehta", title: "Senior Trichologist", meta: "14 years · 4,200+ cases" },
  { image: "/assets/eighth-section/dr-1.png", name: "Dr. Deepa Mehta", title: "Senior Trichologist", meta: "14 years · 4,200+ cases" },
  { image: "/assets/eighth-section/dr-2.png", name: "Dr. Rajan Kulkarni", title: "Dermatologist", meta: "11 years · 3,800+ consultations" },
  { image: "/assets/eighth-section/dr-3.png", name: "Sunita Arora", title: "Clinical Nutritionist", meta: "9 years · Nutrition & Hair Loss" },
  { image: "/assets/eighth-section/dr-4.png", name: "Dr. Deepa Mehta", title: "Senior Trichologist", meta: "14 years · 4,200+ cases" },
];

export default function DoctorCarousel() {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const isMobile = useMobile();

  const cardWidth = isMobile ? "72vw" : "23vw";
  const cardWidthNum = isMobile ? 72 : 23;
  const gap = 18;

  const canPrev = current > 0;
  const canNext = isMobile ? current < doctors.length - 1 : current < doctors.length - 4;

  const prev = () => canPrev && setCurrent((c) => c - 1);
  const next = () => canNext && setCurrent((c) => c + 1);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div
        style={{
          display: "flex",
          gap: `${gap}px`,
          paddingLeft: "6%",
          transform: `translateX(calc(-${current} * (${cardWidthNum}vw + ${gap}px)))`,
          transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {doctors.map((doc, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ flex: `0 0 ${cardWidth}` }}
          >
            {/* Card with image overflowing top on desktop */}
            <div style={{ position: "relative", paddingTop: isMobile ? "0" : "52px", marginBottom: "16px" }}>
              <div
                style={{
                  borderRadius: "16px",
                  background: hovered === i ? "linear-gradient(to bottom, #EDE2C6 0%, #FFFFFF 100%)" : "#f5f4f1",
                  transition: "background 0.4s ease",
                  position: "relative",
                  width: "100%",
                  aspectRatio: isMobile ? "3/4" : "3/4",
                  overflow: "hidden",
                }}
              />
              {/* Image — overflows above card on desktop */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "100%",
                pointerEvents: "none",
              }}>
                <Image src={doc.image} alt={doc.name} fill style={{ objectFit: "cover", objectPosition: "top center" }} />
              </div>
            </div>
            <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: isMobile ? "18px" : "20px", color: "#0f0f0f", lineHeight: 1.2, margin: "0 0 4px 0" }}>{doc.name}</p>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#555", lineHeight: 1.2, margin: "0 0 4px 0" }}>{doc.title}</p>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#888", lineHeight: 1.2, margin: 0 }}>{doc.meta}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", padding: "24px 6% 0" }}>
        {[{ fn: prev, can: canPrev, d: "M11 4L6 9L11 14" }, { fn: next, can: canNext, d: "M7 4L12 9L7 14" }].map(({ fn, can, d }, i) => (
          <button key={i} onClick={fn} aria-label={i === 0 ? "Previous" : "Next"} className="btn-icon" data-disabled={!can} style={{ opacity: can ? 1 : 0.35 }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d={d} stroke="#0f0f0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}
