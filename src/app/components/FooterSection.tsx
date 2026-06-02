import Image from "next/image";

export default function FooterSection() {
  return (
    <footer style={{ background: "linear-gradient(to bottom, #E8D9B8 0%, #F5EED8 40%, #FDFAF2 100%)", padding: "64px 6% 48px" }}>
      {/* Top row */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "40px", marginBottom: "80px" }}>
        {/* Nav columns */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "60px" }}>
          <div>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 600, fontSize: "15px", color: "#0f0f0f", margin: "0 0 20px 0" }}>Solutions</p>
            {["Hair", "Skin", "Weight", "Body", "Wellness"].map((item) => (
              <p key={item} style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "15px", color: "#0f0f0f", margin: "0 0 14px 0", cursor: "pointer" }}>{item}</p>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 600, fontSize: "15px", color: "#0f0f0f", margin: "0 0 20px 0" }}>Company</p>
            {["About VLCC", "Careers", "Franchise", "Investor Relations"].map((item) => (
              <p key={item} style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "15px", color: "#0f0f0f", margin: "0 0 14px 0", cursor: "pointer" }}>{item}</p>
            ))}
          </div>
          <div>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 600, fontSize: "15px", color: "#0f0f0f", margin: "0 0 20px 0" }}>Support</p>
            {["1800-102-8522", "Book Consultation", "Find a Clinic", "Privacy Policy"].map((item) => (
              <p key={item} style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "15px", color: "#0f0f0f", margin: "0 0 14px 0", cursor: "pointer" }}>{item}</p>
            ))}
          </div>
        </div>

        {/* IMA badge */}
        <div style={{ backgroundColor: "#fff", borderRadius: "16px", padding: "16px 20px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
          <Image src="/assets/footer/ima-logo.svg" alt="IMA" width={40} height={40} />
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 400, fontSize: "14px", color: "#0f0f0f", margin: 0, lineHeight: 1.4 }}>Only wellness brand<br />endorsed by IMA</p>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
        <Image src="/assets/footer/vlcc-logo.svg" alt="VLCC" width={200} height={60} style={{ width: "200px", height: "auto" }} />
        <p style={{ fontFamily: "var(--font-inter)", fontWeight: 300, fontSize: "15px", color: "#0f0f0f", margin: 0, lineHeight: 1.6 }}>
          Science-led wellness. Founded 1989.<br />310 clinics across 11 countries.
        </p>
      </div>
    </footer>
  );
}
