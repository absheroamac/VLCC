import Image from "next/image";
import TreatmentCarousel from "./components/TreatmentCarousel";
import DoctorCarousel from "./components/DoctorCarousel";
import FAQSection from "./components/FAQSection";
import CTAMapSection from "./components/CTAMapSection";
import FooterSection from "./components/FooterSection";
import ClinicalTransformation from "./components/ClinicalTransformation";
import Navbar from "./components/Navbar";
import DiagnosticSection from "./components/DiagnosticSection";

export default function Home() {

  return (
    <main style={{ width: "100vw" }}>

      {/* ── NAVBAR ── */}
      <Navbar />

      {/* ── HERO ── */}
      <section style={{ position: "relative", width: "100%", minHeight: "600px", maxHeight: "700px", overflow: "hidden", backgroundImage: "url('/assets/Hero/hero-bg.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.55) 100%)" }} />

        {/* Mobile: all stacked at bottom */}
        <div className="r-mobile-only-flex" style={{ position: "absolute", inset: 0, flexDirection: "column", justifyContent: "flex-end", padding: "0 24px 48px" }}>
          <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "44px", color: "#fff", lineHeight: 1.15, margin: "0 0 4px 0" }}>Hair fall is a signal.</p>
          <p style={{ fontFamily: "var(--font-instrument)", fontStyle: "italic", fontWeight: 400, fontSize: "44px", color: "#fff", lineHeight: 1.1, margin: "0 0 20px 0" }}>Let&apos;s read it.</p>
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "15px", color: "#fff", lineHeight: 1.5, margin: "0 0 28px 0" }}>Hair fall rarely has one cause. It&apos;s your body communicating — stress, hormones, nutrition, genetics. We listen before we treat. Always.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <a href="#" className="btn-white-solid" style={{ textAlign: "center" }}>Book a Free Hair Analysis</a>
            <a href="#" className="btn-ghost-white" style={{ textAlign: "center" }}>View All Treatments</a>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="r-desktop-only">
          <div style={{ position: "absolute", top: "15%", right: "6%" }}>
            <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "clamp(36px, 3.6vw, 62px)", color: "#fff", lineHeight: 1.2, margin: 0 }}>Hair fall is a signal.</p>
            <p style={{ fontFamily: "var(--font-instrument)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(36px, 3.6vw, 62px)", color: "#fff", lineHeight: 1.15, margin: 0 }}>Let&apos;s read it.</p>
          </div>
          <div style={{ position: "absolute", bottom: "44px", left: "6%", maxWidth: "300px" }}>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#fff", lineHeight: 1.4, margin: 0 }}>Hair fall rarely has one cause. It&apos;s your body communicating — stress, hormones, nutrition, genetics. We listen before we treat. Always.</p>
          </div>
          <div style={{ position: "absolute", bottom: "44px", right: "6%", display: "flex", gap: "12px" }}>
            <a href="#" className="btn-white-solid">Book a Free Hair Analysis</a>
            <a href="#" className="btn-ghost-white">View All Treatments</a>
          </div>
        </div>
      </section>

      {/* ── SECTION 2 — Why is your hair falling? ── */}
      <section className="r-section" style={{ backgroundColor: "#fff", paddingLeft: "6%", paddingRight: "6%" }}>
        <div className="r-section-hdr" style={{ marginBottom: "48px" }}>
          <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.05, margin: 0 }}>Why is your hair falling?</h2>
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>At VLCC, we use trichoscopy — microscopic scalp analysis — to diagnose the root cause before any treatment begins. No assumptions. No packages. Just your diagnosis.</p>
        </div>
        <div className="r-grid-4" style={{ gap: "18px" }}>
          {[
            { image: "/assets/second-section/Rectangle 12.png", title: "Androgenetic Alopecia", body: "DHT sensitivity causes follicle miniaturisation." },
            { image: "/assets/second-section/Rectangle 13.png", title: "Stress & Telogen Effluvium", body: "Stress can trigger widespread hair shedding months later." },
            { image: "/assets/second-section/Rectangle 14.png", title: "Nutritional Deficiency", body: "Nutrient deficiencies can cause reversible hair fall." },
            { image: "/assets/second-section/Rectangle 15.png", title: "Hormonal Imbalance", body: "Thyroid, PCOS & postpartum changes can trigger hair fall." },
          ].map((card) => (
            <div key={card.title}>
              <div style={{ borderRadius: "10px", overflow: "hidden", aspectRatio: "4/3", marginBottom: "16px" }}>
                <Image src={card.image} alt={card.title} width={400} height={300} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "17px", color: "#0f0f0f", lineHeight: 1.2, margin: "0 0 8px 0" }}>{card.title}</p>
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3 ── */}
      <DiagnosticSection />

      {/* ── SECTION 4 ── */}
      <section className="r-section" style={{ backgroundColor: "#fff", paddingLeft: "6%", paddingRight: "6%" }}>
        <div className="r-section-hdr" style={{ marginBottom: "48px" }}>
          <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: 0 }}>We treat stages 2–5.<br />We&apos;re honest</h2>
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>Most brands promise results for every stage of hair loss. We don&apos;t. Knowing exactly where you are — and what that means — is the beginning of real treatment.</p>
        </div>
        <div className="r-grid-4" style={{ gap: "18px" }}>
          {[
            { image: "/assets/fourth-section/stage-1.png", stage: "Stage 1", title: "Minor thinning", body: "Barely perceptible. Manageable with quality cosmetic products. Clinical intervention isn't necessary yet.", cta: "OTC products", highlight: false },
            { image: "/assets/fourth-section/stage-2.png", stage: "Stage 2-3", title: "Visible recession", body: "Hairline and crown thinning that responds well to our clinical protocols. The optimal window for intervention.", cta: "VLCC treats this", highlight: true },
            { image: "/assets/fourth-section/stage-3.png", stage: "Stage 4–5", title: "Significant loss", body: "Marked thinning across crown and temples. Still treatable with our combination protocols — results take longer.", cta: "VLCC treats this", highlight: true },
            { image: "/assets/fourth-section/stage-4.png", stage: "Stage 6–7", title: "Advanced loss", body: "Stage 6 requires a hair transplant. Stage 7 requires a hair patch. We refer you honestly — and only to trusted specialists.", cta: "We refer out", highlight: false },
          ].map((card) => (
            <div key={card.stage} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ borderRadius: "12px", overflow: "hidden", position: "relative", marginBottom: "18px" }}>
                <Image src={card.image} alt={card.stage} width={400} height={300} style={{ width: "100%", height: "auto", display: "block" }} />
                <span style={{ position: "absolute", top: "12px", left: "12px", backgroundColor: "#fff", borderRadius: "100px", padding: "5px 12px", fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "13px", color: "#0f0f0f" }}>{card.stage}</span>
              </div>
              <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "22px", color: "#0f0f0f", lineHeight: 1.15, margin: "0 0 10px 0" }}>{card.title}</p>
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#0f0f0f", lineHeight: 1.4, margin: "0 0 18px 0", flex: 1 }}>{card.body}</p>
              {card.highlight ? (
                <div style={{ borderRadius: "100px", padding: "1.5px", background: "linear-gradient(90deg, #C28A2C 2%, #F8E554 25%, #F4E270 48%, #E4BE28 76%, #C28A2C 100%)" }}>
                  <div style={{ borderRadius: "100px", padding: "10px 20px", backgroundColor: "#fff", fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "14px", color: "#0f0f0f", textAlign: "center" }}>{card.cta}</div>
                </div>
              ) : (
                <div style={{ border: "1.5px solid #c8c8c8", borderRadius: "100px", padding: "10px 20px", fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "14px", color: "#0f0f0f", textAlign: "center" }}>{card.cta}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 5 (quote banner) ── */}
      <section className="r-section" style={{ background: "linear-gradient(to top, #EDE2C6 0%, #FFFFFF 100%)", paddingLeft: "6%", paddingRight: "6%" }}>
        <div className="r-flex-row" style={{ display: "flex", alignItems: "center", gap: "48px" }}>
          <Image src="/assets/fourth-section/icon.svg" alt="VLCC icon" width={72} height={72} style={{ flexShrink: 0 }} />
          <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "clamp(22px, 2.5vw, 36px)", color: "#0f0f0f", lineHeight: 1.3, margin: 0 }}>
            A brand that tells you when it cannot help is a brand you can trust when it says it can. Your trichoscopy assessment will tell you your exact stage for free.
          </p>
        </div>
      </section>

      {/* ── SECTION 6 ── */}
      <section className="r-section" style={{ backgroundColor: "#fff", paddingLeft: "6%", paddingRight: "6%" }}>
        <div className="r-section-hdr" style={{ marginBottom: "48px" }}>
          <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: 0 }}>Your phone can&apos;t see<br />your follicles.</h2>
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>A certified trichologist using clinical-grade imaging reveals the exact stage of hair loss, the condition of your follicles, and the specific treatment pathway that is right for you.</p>
        </div>

        <div className="r-grid-2" style={{ gap: "18px", marginBottom: "0" }}>
          {/* Left column — What most platforms do */}
          <div className="r-s6-col" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ borderRadius: "12px", overflow: "hidden", marginBottom: "6px" }}>
              <Image src="/assets/fifth-section/one.png" alt="What most platforms do" width={700} height={380} style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "22px", color: "#0f0f0f", lineHeight: 1.2, margin: "0 0 2px 0" }}>What most platforms do</p>
            {["Based on what you say", "Generic recommendation", "No follicle assessment", "Confident guess"].map((item, i) => (
              <div key={i} style={{ border: "1px solid #e0e0e0", borderRadius: "8px", padding: "14px 18px", fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "15px", color: "#0f0f0f", lineHeight: 1.4 }}>{item}</div>
            ))}
          </div>
          {/* Right column — What VLCC can see */}
          <div className="r-s6-col" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ borderRadius: "12px", overflow: "hidden", marginBottom: "6px" }}>
              <Image src="/assets/fifth-section/two.png" alt="What VLCC can see" width={700} height={380} style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "22px", color: "#0f0f0f", lineHeight: 1.2, margin: "0 0 2px 0" }}>What VLCC can see</p>
            {["Based on what we see", "Stage-specific protocol", "Follicle density & miniaturisation mapped", "Clinical diagnosis"].map((item, i) => (
              <div key={i} style={{ border: "1px solid #e0e0e0", borderRadius: "8px", padding: "14px 18px", fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "15px", color: "#0f0f0f", lineHeight: 1.4 }}>{item}</div>
            ))}
          </div>
        </div>

        <div className="r-grid-3" style={{ gap: "18px", marginTop: "48px" }}>
          {[
            { title: "Trichoscope", body: "Clinical-grade scalp imaging. Maps follicle density and health at a resolution no platform can replicate." },
            { title: "Clinical Assessments", body: "Reveals nutritional deficiencies driving hair loss — invisible to any questionnaire." },
            { title: "3 specialists, 1 case", body: "Trichologist, doctor, and nutritionist — together on your assessment." },
          ].map((card) => (
            <div key={card.title} className="card-hover-border" style={{ padding: "28px", backgroundColor: "#fff" }}>
              <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "22px", color: "#0f0f0f", lineHeight: 1.15, margin: "0 0 14px 0" }}>{card.title}</p>
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 7 (Treatment Carousel) ── */}
      <section className="r-section" style={{ backgroundColor: "#fff", paddingBottom: "64px" }}>
        <div className="r-section-hdr" style={{ padding: "0 6%", marginBottom: "40px" }}>
          <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.05, margin: 0 }}>Treatment options</h2>
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>At VLCC, we use trichoscopy — microscopic scalp analysis — to diagnose the root cause before any treatment begins. No assumptions. No packages. Just your diagnosis.</p>
        </div>
        <TreatmentCarousel />
      </section>

      {/* ── CREDIBILITY SECTION ── */}
      <section style={{ position: "relative", width: "100%", minHeight: "600px", overflow: "visible", display: "flex", flexDirection: "column" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 0 }}>
          <Image src="/assets/credibility-section/background.png" alt="" fill style={{ objectFit: "cover", objectPosition: "center" }} priority />
        </div>
        <div className="r-cred" style={{ position: "relative", zIndex: 1, flex: 1 }}>
          <div className="r-cred-left">
            <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 32px 0" }}>Care built on assessment,<br />not assumptions.</h2>
            <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>VLCC&apos;s broader wellness approach has received Indian Medical Association recognition for structured protocols and science-led delivery frameworks.</p>
          </div>
          <div className="r-cred-right">
            {[["310", "Clinics across\n11 countries"], ["35+", "Years of clinical\nexpertise"], ["100k", "Consultations\nevery month"]].map(([num, label]) => (
              <div key={num} className="r-cred-stat">
                <p style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "clamp(40px, 5vw, 72px)", color: "#0f0f0f", lineHeight: 1, margin: "0 0 10px 0" }}>{num}</p>
                <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.3, margin: 0 }}>{label.split("\n").map((l, i) => <span key={i}>{l}{i === 0 ? <br /> : null}</span>)}</p>
              </div>
            ))}
            <div className="r-cred-stat" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Image src="/assets/credibility-section/icon.svg" alt="IMA" width={56} height={56} style={{ marginBottom: "12px" }} />
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.3, margin: 0 }}>Only wellness brand<br />endorsed by IMA</p>
            </div>
            {/* Carlyle logo — absolute, bottom center of right column */}
            <div className="r-desktop-only" style={{ position: "absolute", bottom: "-16px", left: "50%", transform: "translateX(-50%)" }}>
              <Image src="/assets/credibility-section/logo.png" alt="A The Carlyle Group Company" width={320} height={100} style={{ display: "block", objectFit: "contain" }} />
            </div>
          </div>
        </div>
        <div className="r-mobile-only-flex" style={{ position: "absolute", bottom: "-16px", left: "50%", transform: "translateX(-50%)", zIndex: 1, width: "60vw", justifyContent: "center" }}>
          <Image src="/assets/credibility-section/logo.png" alt="A The Carlyle Group Company" width={500} height={158} style={{ display: "block", width: "60vw", height: "auto" }} />
        </div>
      </section>

      {/* ── DOCTORS SECTION ── */}
      <section style={{ backgroundColor: "#fff", paddingBottom: "80px", overflow: "visible" }}>
        <div className="r-section" style={{ paddingBottom: "48px", paddingLeft: "6%", paddingRight: "6%", textAlign: "center" }}>
          <h2 className="r-h2 r-doctors-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 20px 0" }}>The person in the room with you.</h2>
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: "0 auto", maxWidth: "620px" }}>You should be able to see who will assess you before you walk through our door. These are not actors. These are the clinicians who have seen thousands of cases like yours.</p>
        </div>
        <DoctorCarousel />
      </section>

      {/* ── PROCESS SECTION ── */}
      <section className="r-section" style={{ backgroundColor: "#fff", paddingLeft: "6%", paddingRight: "6%" }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 className="r-h2" style={{ fontFamily: "var(--font-halyard)", fontWeight: 400, color: "#0f0f0f", lineHeight: 1.1, margin: "0 0 20px 0" }}>What happens when<br />you walk through our door.</h2>
          <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "16px", color: "#0f0f0f", lineHeight: 1.4, margin: "0 auto", maxWidth: "520px" }}>VLCC&apos;s broader wellness approach has received Indian Medical Association recognition for structured protocols and science-led delivery frameworks.</p>
        </div>
        <div className="r-grid-4" style={{ gap: "18px", marginBottom: "32px" }}>
          {[
            { image: "/assets/process-section/Rectangle 16.png", title: "Book\na consultation", body: "Free. 45 minutes. No obligations. Tell us what you're experiencing — we'll take it from there." },
            { image: "/assets/process-section/Rectangle 17.png", title: "Diagnostic\nassessment", body: "Trichoscopy, full medical history, and a clinical picture of your scalp health. All in the same visit." },
            { image: "/assets/process-section/Rectangle 18.png", title: "Your\nPersonalised plan", body: "A protocol built around your diagnosis. Treatments, and outcomes. Clearly explained." },
            { image: "/assets/process-section/Rectangle 19.png", title: "Progress\ntracking", body: "Regular trichoscopy checkpoints to measure real change — not just how it feels." },
          ].map((card, i) => (
            <div key={i}>
              <div style={{ borderRadius: "12px", overflow: "hidden", position: "relative", aspectRatio: "3/4", marginBottom: "16px" }}>
                <Image src={card.image} alt={card.title} fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)" }} />
                <p style={{ position: "absolute", bottom: "20px", left: "20px", right: "20px", fontFamily: "var(--font-halyard)", fontWeight: 400, fontSize: "22px", color: "#fff", lineHeight: 1.2, margin: 0, whiteSpace: "pre-line" }}>{card.title}</p>
              </div>
              <p style={{ fontFamily: "var(--font-inter)", fontWeight: 250, fontSize: "14px", color: "#0f0f0f", lineHeight: 1.4, margin: 0 }}>{card.body}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "48px" }}>
          <a href="#" className="btn-primary" style={{ fontSize: "15px", padding: "14px 36px" }}>Book a Free Hair Analysis</a>
        </div>
      </section>

      {/* ── CLINICAL TRANSFORMATION SECTION ── */}
      <ClinicalTransformation />

      {/* ── FAQ SECTION ── */}
      <FAQSection />

      {/* ── CTA + MAP SECTION ── */}
      <CTAMapSection />

      {/* ── FOOTER ── */}
      <FooterSection />

    </main>
  );
}
