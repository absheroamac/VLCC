"use client";

import { useState } from "react";
import Image from "next/image";

const items = [
  {
    image: "/assets/third-section/01.png",
    title: "Trichoscopic Analysis",
    body: "A dermatoscope examines your scalp at 20–70x magnification — hair shaft diameter, follicle density, scalp inflammation — giving us a precise clinical baseline.",
  },
  {
    image: "/assets/third-section/02.png",
    title: "Medical History Review",
    body: "Hormonal history, medications, stress markers, nutritional patterns, sleep quality. Hair fall is systemic — we look at the whole picture, not just your scalp.",
  },
  {
    image: "/assets/third-section/03.png",
    title: "Personalised Protocol",
    body: "Based on your diagnosis alone, a treatment plan is designed. No two protocols are the same. No upselling. No packages that don't match your cause.",
  },
];

export default function DiagnosticSection() {
  const [current, setCurrent] = useState(0);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const idx = Math.round(el.scrollLeft / el.offsetWidth);
    setCurrent(idx);
  };

  const scrollToSlide = (i: number) => {
    const el = document.getElementById("diag-track");
    if (!el) return;
    el.scrollTo({ left: i * el.offsetWidth, behavior: "smooth" });
    setCurrent(i);
  };

  return (
    <section className="r-section" style={{ backgroundColor: "#fff" }}>
      {/* Heading */}
      <div style={{ textAlign: "center", marginBottom: "64px", padding: "0 6%" }}>
        <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.05, margin: "0 0 16px 0" }}>
          Our diagnostic approach
        </h2>
        <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>
          No guesswork. We use clinical instruments before recommending anything.
        </p>
      </div>

      {/* ── DESKTOP rows ── */}
      <div className="r-desktop-only">
        <div className="r-s3-row" style={{ marginBottom: "64px" }}>
          <div className="r-s3-img-l">
            <Image src={items[0].image} alt={items[0].title} width={800} height={460} style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
          <div className="r-s3-text-r">
            <h3 className="r-h3" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 20px 0" }}>{items[0].title}</h3>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>{items[0].body}</p>
          </div>
        </div>
        <div className="r-s3-row" style={{ marginBottom: "64px" }}>
          <div className="r-s3-text-l">
            <h3 className="r-h3" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 20px 0" }}>{items[1].title}</h3>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>{items[1].body}</p>
          </div>
          <div className="r-s3-img-r">
            <Image src={items[1].image} alt={items[1].title} width={800} height={460} style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
        </div>
        <div className="r-s3-row">
          <div className="r-s3-img-l">
            <Image src={items[2].image} alt={items[2].title} width={800} height={460} style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
          <div className="r-s3-text-r">
            <h3 className="r-h3" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 20px 0" }}>{items[2].title}</h3>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>{items[2].body}</p>
          </div>
        </div>
      </div>

      {/* ── MOBILE carousel — no inline display style, purely CSS-controlled ── */}
      <div className="r-mobile-only">
        <div
          id="diag-track"
          onScroll={handleScroll}
          style={{
            display: "flex",
            overflowX: "scroll",
            overflowY: "hidden",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                flex: "0 0 100vw",
                width: "100vw",
                scrollSnapAlign: "start",
                scrollSnapStop: "always",
              }}
            >
              <Image src={item.image} alt={item.title} width={800} height={460} style={{ width: "100%", height: "auto", display: "block" }} />
              <div style={{ padding: "28px 6% 16px" }}>
                <h3 style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "26px", color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 14px 0" }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "15px", color: "#0f0f0f", lineHeight: 1.5, margin: 0 }}>
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 6% 16px" }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                style={{
                  width: i === current ? "20px" : "8px",
                  height: "8px",
                  borderRadius: "100px",
                  backgroundColor: i === current ? "#0f0f0f" : "#ccc",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.3s",
                  flexShrink: 0,
                  WebkitTapHighlightColor: "transparent",
                }}
              />
            ))}
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              onClick={() => scrollToSlide(Math.max(0, current - 1))}
              aria-label="Previous"
              className="btn-icon" style={{ width: "44px", height: "44px", WebkitTapHighlightColor: "transparent" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M11 4L6 9L11 14" stroke="#0f0f0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(Math.min(items.length - 1, current + 1))}
              aria-label="Next"
              className="btn-icon" style={{ width: "44px", height: "44px", WebkitTapHighlightColor: "transparent" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M7 4L12 9L7 14" stroke="#0f0f0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
