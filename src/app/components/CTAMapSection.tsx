"use client";

import { useState } from "react";
import { useMobile } from "../hooks/useMobile";

export default function CTAMapSection() {
  const [query, setQuery] = useState("");
  const isMobile = useMobile();
  const [mapSrc, setMapSrc] = useState(
    "https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d448193.95105334566!2d76.76357315!3d28.6436285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sVLCC+hair+clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
  );

  const handleFind = () => {
    if (query.trim()) {
      setMapSrc(`https://maps.google.com/maps?q=VLCC+${encodeURIComponent(query)}&output=embed`);
    }
  };

  return (
    <section
      style={{
        backgroundImage: "url('/assets/10th-section/bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: isMobile ? "60px 6%" : "100px 6%",
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
        gap: isMobile ? "48px" : "80px",
        alignItems: "center",
      }}
    >
      {/* Left */}
      <div>
        <h2 style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: isMobile ? "36px" : "56px", color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 24px 0" }}>
          Ready to read your<br />hair signals?
        </h2>
        <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.6, margin: "0 0 48px 0" }}>
          A few thoughtful questions can reveal more than symptoms alone. Begin with an assessment designed to understand your hair, your lifestyle, and what may be influencing change.
        </p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <button style={{ fontFamily: "var(--font-inter)", fontWeight: 400, fontSize: "15px", color: "#fff", backgroundColor: "#0f0f0f", border: "none", borderRadius: "100px", padding: "14px 28px", cursor: "pointer" }}>
            Discover Your Hair Profile
          </button>
          <button style={{ fontFamily: "var(--font-inter)", fontWeight: 400, fontSize: "15px", color: "#0f0f0f", backgroundColor: "transparent", border: "1px solid #0f0f0f", borderRadius: "100px", padding: "14px 28px", cursor: "pointer" }}>
            View All Treatments
          </button>
        </div>
      </div>

      {/* Right: map */}
      <div style={{ borderRadius: "20px", overflow: "hidden", position: "relative", border: "2px solid #ffffff", boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}>
        <iframe
          src={mapSrc}
          width="100%"
          height={isMobile ? "340" : "520"}
          style={{ border: "none", display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div style={{ position: "absolute", bottom: "20px", left: "16px", right: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleFind()}
            placeholder="Enter your city or Pin Code"
            style={{ width: "100%", padding: "14px 18px", fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "15px", color: "#0f0f0f", border: "none", borderRadius: "10px", outline: "none", boxSizing: "border-box", backgroundColor: "rgba(255,255,255,0.96)", boxShadow: "0 2px 12px rgba(0,0,0,0.1)" }}
          />
          <button
            onClick={handleFind}
            style={{ width: "100%", padding: "14px 18px", fontFamily: "var(--font-inter)", fontWeight: 400, fontSize: "15px", color: "#fff", backgroundColor: "#0f0f0f", border: "none", borderRadius: "10px", cursor: "pointer" }}
          >
            Find a Clinic Nearby
          </button>
        </div>
      </div>
    </section>
  );
}
