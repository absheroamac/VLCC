"use client";

import { useState } from "react";
import Image from "next/image";

const personas = [
  {
    name: "Rahul V., 34",
    detail: "Androgenetic Alopecia · Stage 3 · Delhi, IN",
    image: "/assets/Nineth-section/persona1.png",
    mobileImage: "/assets/Nineth-section/nineth-section.png",
    stats: [
      { value: "68% reduction", label: "in daily shedding" },
      { value: "New growth", label: "confirmed at week 8" },
      { value: "Stage 3 → 2", label: "trichoscopy confirmed" },
    ],
    timeline: [
      {
        week: "Baseline · Week 0",
        density: "142/cm²",
        desc: "Stage 3 confirmed. Miniaturisation at 44%. Vitamin D and ferritin deficient.",
        image: "/assets/Nineth-section/week1.png",
        quote: '"Trichoscopy confirms androgenetic pattern. Scalp Revival Therapy initiated alongside targeted supplementation protocol."',
      },
      {
        week: "Week 4",
        density: "158/cm²",
        desc: "Shedding down 60%. Early follicle revival visible at frontal zone.",
        image: "/assets/Nineth-section/week2.png",
        quote: '"Response within expected range. No adverse reaction observed. Protocol maintained; session frequency held at weekly."',
      },
      {
        week: "Week 12",
        density: "198/cm²",
        desc: "Miniaturisation at 21%. Recession stabilised. Crown coverage restored.",
        image: "/assets/Nineth-section/week3.png",
        quote: '"Clinically significant outcome. Transitioning to maintenance phase every 3 weeks. Recommend continued scalp care formulation."',
      },
    ],
  },
  {
    name: "Priya S., 29",
    detail: "Telogen Effluvium · Post-partum · Mumbai, IN",
    image: "/assets/Nineth-section/persona1.png",
    mobileImage: "/assets/Nineth-section/nineth-section.png",
    stats: [
      { value: "55% reduction", label: "in daily shed count" },
      { value: "Ferritin restored", label: "to optimal range" },
      { value: "Full recovery", label: "by week 16" },
    ],
    timeline: [
      {
        week: "Baseline · Week 0",
        density: "118/cm²",
        desc: "Diffuse shedding onset 3 months post-delivery. Ferritin critically low at 8 ng/mL.",
        image: "/assets/Nineth-section/week1.png",
        quote: '"Classic post-partum telogen effluvium. Supplementation protocol initiated. PRP deferred pending ferritin recovery."',
      },
      {
        week: "Week 6",
        density: "134/cm²",
        desc: "Daily shed count reduced by 55%. Ferritin rising. No new miniaturisation.",
        image: "/assets/Nineth-section/week2.png",
        quote: '"Encouraging early response. PRP session 1 completed. Nutritional markers trending toward optimal range."',
      },
      {
        week: "Week 16",
        density: "171/cm²",
        desc: "Density restored to pre-pregnancy baseline. Shedding within normal range.",
        image: "/assets/Nineth-section/week3.png",
        quote: '"Full recovery achieved. Transitioning to quarterly maintenance. Patient advised on ongoing nutritional support."',
      },
    ],
  },
  {
    name: "Arjun M., 41",
    detail: "Androgenetic Alopecia · Stage 4 · Bangalore, IN",
    image: "/assets/Nineth-section/persona1.png",
    mobileImage: "/assets/Nineth-section/nineth-section.png",
    stats: [
      { value: "Stage 4 → 3", label: "density improved" },
      { value: "34% miniaturisation", label: "down from 62%" },
      { value: "+52/cm²", label: "follicle density gain" },
    ],
    timeline: [
      {
        week: "Baseline · Week 0",
        density: "96/cm²",
        desc: "Stage 4 with significant crown thinning. Miniaturisation at 62%. DHT-sensitive pattern confirmed.",
        image: "/assets/Nineth-section/week1.png",
        quote: '"Advanced pattern with active miniaturisation. Combination protocol — LLLT, PRP, and Scalp Revival — initiated simultaneously."',
      },
      {
        week: "Week 8",
        density: "112/cm²",
        desc: "Shedding stabilised. Early vellus hair visible at crown. No further recession.",
        image: "/assets/Nineth-section/week2.png",
        quote: '"Stabilisation achieved faster than expected for Stage 4. LLLT frequency increased to accelerate follicle recovery."',
      },
      {
        week: "Week 20",
        density: "148/cm²",
        desc: "Crown coverage visibly improved. Miniaturisation reduced to 34%. Patient highly satisfied.",
        image: "/assets/Nineth-section/week3.png",
        quote: '"Significant outcome for Stage 4 presentation. Maintenance phase commenced. Recommend 6-month trichoscopy review."',
      },
    ],
  },
];

export default function ClinicalTransformation() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + personas.length) % personas.length);
  const next = () => setCurrent((c) => (c + 1) % personas.length);

  const p = personas[current];

  return (
    <section style={{ background: "linear-gradient(to bottom, #E0D7CA 0%, #F4F0EC 100%)", overflow: "hidden", paddingTop: "80px", paddingBottom: "0" }}>
      <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, textAlign: "center", margin: "0 0 40px 0", padding: "0 6%" }}>
        Clinical transformation,<br />tracked at every stage
      </h2>

      {/* Patient selector — prev | card+dots | next in one row */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", marginBottom: "-26px", position: "relative", zIndex: 2, padding: "0 6%" }}>
        <button onClick={prev} className="btn-icon" style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "8px" }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 3L5 7L9 11" stroke="#0f0f0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "12px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: 0 }}>
          <span style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "16px", color: "#0f0f0f", textAlign: "center" }}>{p.name}</span>
          <span style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "13px", color: "#666", textAlign: "center" }}>{p.detail}</span>
        </div>
        <button onClick={next} className="btn-icon" style={{ width: "36px", height: "36px", flexShrink: 0, borderRadius: "8px" }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3L9 7L5 11" stroke="#0f0f0f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>

      {/* Wrapper */}
      <div className="r-ct-wrapper" style={{ backgroundColor: "rgba(255,255,255,0.3)", borderRadius: "24px", marginBottom: "32px", marginTop: "10px" }}>
        {/* Mobile image + stats (CSS-shown on mobile) */}
        <div className="r-ct-stats" style={{ display: "none", marginBottom: "32px", borderRadius: "20px", overflow: "hidden" }}>
          <Image src={p.mobileImage} alt={p.name} width={600} height={600} style={{ width: "70%", height: "auto", display: "block", margin: "0 auto" }} />
          <div style={{ padding: "20px 0 0" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
              {p.stats.slice(0, 2).map((s, i) => (
                <div key={i} style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "14px 16px" }}>
                  <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "16px", color: "#B8860B", margin: "0 0 4px 0", lineHeight: 1.2 }}>{s.value}</p>
                  <p style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "13px", color: "#555", margin: 0, lineHeight: 1.3 }}>{s.label}</p>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "14px 16px" }}>
              <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "16px", color: "#B8860B", margin: "0 0 4px 0", lineHeight: 1.2 }}>{p.stats[2].value}</p>
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "13px", color: "#555", margin: 0, lineHeight: 1.3 }}>{p.stats[2].label}</p>
            </div>
          </div>
        </div>

        {/* Desktop image (CSS-hidden on mobile) */}
        <div className="r-ct-desktop-img">
          <Image src={p.image} alt={p.name} width={900} height={500} style={{ width: "1000px", maxWidth: "100%", height: "auto", display: "block", margin: "0 auto" }} />
        </div>

        {/* Timeline cards */}
        <div className="r-ct-timeline">
          {p.timeline.map((item, i) => (
            <div key={i} style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                <span style={{ fontFamily: "var(--font-inter)", fontWeight: 350, fontSize: "13px", color: "#0f0f0f", border: "1px solid #E1CB9B", borderRadius: "100px", padding: "4px 12px" }}>{item.week}</span>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "20px", color: "#0f0f0f", margin: 0, lineHeight: 1 }}>{item.density}</p>
                  <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "12px", color: "#888", margin: 0 }}>Follicle density</p>
                </div>
              </div>
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 400, fontSize: "14px", color: "#0f0f0f", lineHeight: 1.4, margin: "0 0 14px 0" }}>{item.desc}</p>
              <div style={{ borderRadius: "10px", overflow: "hidden", marginBottom: "14px" }}>
                <Image src={item.image} alt={`Week ${i + 1}`} width={530} height={192} style={{ width: "100%", height: "auto", display: "block" }} />
              </div>
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "13px", color: "#555", lineHeight: 1.4, margin: "0 0 10px 0" }}>{item.quote}</p>
              <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "14px", color: "#0f0f0f", margin: 0 }}>Dr. Rohini Sharma</p>
            </div>
          ))}
        </div>
      </div>

      {/* Doctor bar — desktop: SVG background, mobile: CSS pill */}
      <div className="r-ct-doctor-bar" style={{ display: "flex", justifyContent: "center", marginTop: "32px", marginBottom: "-20px", padding: "0 6%" }}>
        {/* Desktop version with SVG */}
        <div className="r-desktop-only" style={{ position: "relative", width: "673px", maxWidth: "100%" }}>
          <Image src="/assets/Nineth-section/container.svg" alt="" width={673} height={97} style={{ width: "100%", height: "auto", display: "block" }} />
          <div style={{ position: "absolute", top: 0, left: "32px", right: "32px", height: "80px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "#e8e0d4", flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "16px", color: "#0f0f0f", margin: 0 }}>Dr. Rohini Sharma</p>
                <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "13px", color: "#666", margin: 0 }}>MD Dermatology · AIIMS-trained · 11 years clinical practice</p>
              </div>
            </div>
            <div style={{ borderRadius: "100px", padding: "1.5px", background: "linear-gradient(90deg, #C28A2C 0%, #F8E554 25%, #E4BE28 76%, #C28A2C 100%)", flexShrink: 0 }}>
              <div style={{ borderRadius: "100px", padding: "8px 18px", backgroundColor: "#fff", display: "flex", alignItems: "center", gap: "6px" }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M13.5 4.5L6.5 11.5L2.5 7.5" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "13px", color: "#0f0f0f" }}>Verified</span>
              </div>
            </div>
          </div>
        </div>
        {/* Mobile version — pure CSS pill, full width */}
        <div className="r-mobile-only-flex" style={{ width: "100%", minWidth: 0, backgroundColor: "#fff", borderRadius: "100px", padding: "16px 20px", alignItems: "center", justifyContent: "space-between", gap: "12px", boxSizing: "border-box", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "#e8e0d4", flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "16px", color: "#0f0f0f", margin: 0 }}>Dr. Rohini Sharma</p>
            </div>
          </div>
          <div style={{ borderRadius: "100px", padding: "1.5px", background: "linear-gradient(90deg, #C28A2C 0%, #F8E554 25%, #E4BE28 76%, #C28A2C 100%)", flexShrink: 0 }}>
            <div style={{ borderRadius: "100px", padding: "8px 18px", backgroundColor: "#fff", display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M13.5 4.5L6.5 11.5L2.5 7.5" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "13px", color: "#0f0f0f" }}>Verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
