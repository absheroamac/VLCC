"use client";

import { useState } from "react";
import { useMobile } from "../hooks/useMobile";

const faqs = [
  { question: "How do I know which treatment is right for me?", answer: "You won't know until you're diagnosed — and neither will we. That's the point. We use trichoscopy first, then recommend. No generic packages are offered at VLCC." },
  { question: "How long before I see results?", answer: "Most patients notice a reduction in shedding within 4–6 weeks. Visible regrowth typically appears between weeks 8–12 depending on the protocol and hair loss stage." },
  { question: "Is the first consultation really free?", answer: "Yes. Your initial trichoscopy consultation and diagnosis is completely free. You only pay if you choose to proceed with a treatment plan." },
  { question: "Do you treat both men and women?", answer: "Yes. VLCC treats androgenetic alopecia, diffuse hair loss, and scalp conditions in both men and women, with gender-specific protocols." },
  { question: "What makes VLCC different from a hair clinic?", answer: "VLCC combines clinical trichoscopy, in-house formulations, and multi-modal treatments under one roof — with outcome tracking at every stage rather than generic packages." },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const isMobile = useMobile();

  return (
    <section style={{ backgroundColor: "#ffffff", padding: isMobile ? "60px 6%" : "100px 6%" }}>
      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1.4fr", gap: isMobile ? "40px" : "80px", alignItems: "start" }}>
        <h2 style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: isMobile ? "36px" : "56px", color: "#0f0f0f", lineHeight: 1.1, margin: 0 }}>
          Common<br />questions asked
        </h2>
        <div>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderTop: "1px solid #e0e0e0" }}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", padding: "20px 0", textAlign: "left", gap: "16px" }}
              >
                <span style={{ fontFamily: "var(--font-inter)", fontWeight: 350, fontSize: isMobile ? "16px" : "20px", color: "#0f0f0f", lineHeight: 1.3 }}>{faq.question}</span>
                <span style={{ flexShrink: 0, fontSize: "20px", color: "#0f0f0f", lineHeight: 1 }}>{openIndex === i ? "−" : "+"}</span>
              </button>
              {openIndex === i && (
                <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "15px", color: "#555", lineHeight: 1.6, margin: "0 0 20px 0" }}>{faq.answer}</p>
              )}
            </div>
          ))}
          <div style={{ borderTop: "1px solid #e0e0e0" }} />
        </div>
      </div>
    </section>
  );
}
