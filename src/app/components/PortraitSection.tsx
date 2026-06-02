"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";

export default function PortraitSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<{ x1: number; y1: number; x2: number; y2: number }[]>([]);

  useEffect(() => {
    const measure = () => {
      const container = containerRef.current;
      const portrait = portraitRef.current;
      const cards = [card1Ref.current, card2Ref.current, card3Ref.current];
      if (!container || !portrait || cards.some((c) => !c)) return;

      const cRect = container.getBoundingClientRect();
      const pRect = portrait.getBoundingClientRect();

      // Portrait center relative to container
      const px = pRect.left + pRect.width / 2 - cRect.left;
      const py = pRect.top + pRect.height / 2 - cRect.top;
      const pr = pRect.width / 2; // radius

      const newLines = cards.map((card, i) => {
        const r = card!.getBoundingClientRect();
        // card center relative to container
        const cx = r.left + r.width / 2 - cRect.left;
        const cy = r.top + r.height / 2 - cRect.top;

        // angle from portrait center to card center
        const angle = Math.atan2(cy - py, cx - px);

        // point on portrait circle edge
        const edgeX = px + pr * Math.cos(angle);
        const edgeY = py + pr * Math.sin(angle);

        // point on card edge facing portrait
        let cardEdgeX: number, cardEdgeY: number;
        if (cx < px) {
          // card is to the left → use right edge of card
          cardEdgeX = r.right - cRect.left;
          cardEdgeY = cy;
        } else {
          // card is to the right → use left edge of card
          cardEdgeX = r.left - cRect.left;
          cardEdgeY = cy;
        }

        return { x1: cardEdgeX, y1: cardEdgeY, x2: edgeX, y2: edgeY };
      });

      setLines(newLines);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const statCardStyle = {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "16px 20px",
  };

  return (
    <div ref={containerRef} style={{ position: "relative", height: "420px", marginBottom: "48px" }}>
      {/* SVG lines */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {lines.map((l, i) => (
          <line
            key={i}
            x1={l.x1} y1={l.y1}
            x2={l.x2} y2={l.y2}
            stroke="#B8860B"
            strokeWidth="1"
            strokeDasharray="5 5"
            opacity="0.6"
          />
        ))}
      </svg>

      {/* Stat card: 68% reduction — upper left */}
      <div ref={card1Ref} style={{ ...statCardStyle, position: "absolute", left: "10%", top: "60px", minWidth: "200px", zIndex: 2 }}>
        <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "20px", color: "#B8860B", margin: "0 0 4px 0" }}>68% reduction</p>
        <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#0f0f0f", margin: 0 }}>in daily shedding</p>
      </div>

      {/* Stat card: New growth — lower left */}
      <div ref={card2Ref} style={{ ...statCardStyle, position: "absolute", left: "14%", top: "250px", minWidth: "180px", zIndex: 2 }}>
        <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "20px", color: "#B8860B", margin: "0 0 4px 0" }}>New growth</p>
        <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#0f0f0f", margin: 0 }}>confirmed at week 8</p>
      </div>

      {/* Stat card: Stage 3>2 — right */}
      <div ref={card3Ref} style={{ ...statCardStyle, position: "absolute", right: "10%", top: "155px", minWidth: "200px", zIndex: 2 }}>
        <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "20px", color: "#B8860B", margin: "0 0 4px 0" }}>Stage 3 &gt; 2</p>
        <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#0f0f0f", margin: 0 }}>trichoscopy confirmed</p>
      </div>

      {/* Portrait — no clip, no circle */}
      <div
        ref={portraitRef}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: "240px",
          zIndex: 2,
        }}
      >
        <Image
          src="/assets/Nineth-section/nineth-section.png"
          alt="Rahul V."
          width={418}
          height={500}
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
    </div>
  );
}
