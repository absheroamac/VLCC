"use client";

import { useState } from "react";
import Image from "next/image";

const links = ["Concerns", "Solutions", "Find a Clinic", "About"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav style={{
        borderBottom: "1px solid #e5e5e5",
        backgroundColor: "#fff",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        height: "64px",
        width: "100%",
        position: "relative",
        zIndex: 100,
        boxSizing: "border-box",
      }}>
        {/* Logo */}
        <div style={{ marginRight: "auto" }}>
          <Image src="/vlcc-logo.svg" alt="VLCC" width={100} height={28} priority />
        </div>

        {/* Desktop nav links — hidden on mobile via CSS */}
        <div className="r-desktop-only" style={{ display: "flex", alignItems: "center", gap: "40px", marginRight: "40px" }}>
          {links.map((link) => (
            <a key={link} href="#" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "15px", color: "#1a1a1a", textDecoration: "none" }}>
              {link}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="r-desktop-only">
          <a href="#" className="btn-nav" style={{ whiteSpace: "nowrap" }}>
            Book a free consultation
          </a>
        </div>

        {/* Mobile hamburger — hidden on desktop via CSS */}
        <div className="r-mobile-only">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", display: "flex", alignItems: "center", justifyContent: "center", WebkitTapHighlightColor: "transparent" }}
            aria-label="Menu"
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M4 4L18 18M18 4L4 18" stroke="#0f0f0f" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M3 6H19M3 11H19M3 16H19" stroke="#0f0f0f" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: "64px",
          left: 0,
          right: 0,
          backgroundColor: "#fff",
          borderBottom: "1px solid #e5e5e5",
          zIndex: 99,
          padding: "16px 24px 24px",
        }}>
          {links.map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setMenuOpen(false)}
              style={{ display: "block", fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "18px", color: "#1a1a1a", textDecoration: "none", padding: "14px 0", borderBottom: "1px solid #f0f0f0" }}
            >
              {link}
            </a>
          ))}
          <a
            href="#"
            onClick={() => setMenuOpen(false)}
            className="btn-secondary" style={{ display: "block", marginTop: "20px", textAlign: "center" }}
          >
            Book a free consultation
          </a>
        </div>
      )}
    </>
  );
}
