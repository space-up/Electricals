import { useNavigate } from "react-router-dom";
import { COLORS } from "../constants/theme";
import Btn from "../components/ui/Btn";
import Divider from "../components/ui/Divider";
import Footer from "../components/Footer";

const services = [
  { icon: "🏠", label: "Home Pickup & Drop" },
  { icon: "🔧", label: "Expert Technicians" },
  { icon: "📦", label: "Live Repair Tracking" },
];

const steps = [
  {
    title: "Fill the repair form",
    description:
      "Share your name, phone, address, appliance type & problem. Upload clear photos of the damaged appliance.",
  },
  {
    title: "Owner reviews & calls you",
    description:
      "We check your photos, assess the problem, and call you with an estimated repair cost within 2 hours.",
  },
  {
    title: "We pick up, fix & deliver",
    description:
      "Our technician picks up from your home (₹200–300 logistics), repairs at our centre & drops back same/next day.",
  },
  {
    title: "Track every step live",
    description:
      "Watch your repair: Pickup → At Centre → Repairing → Testing → Delivered back home.",
  },
];

const pills = [
  "🫧 Washing Machine",
  "🔥 Microwave",
  "⚙️ Motor",
  "💧 Water Motor",
  "🌀 Fan Motor",
  "💨 Fan / Cooler",
  "🔌 Other Electrical",
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <main style={{ background: COLORS.bg, minHeight: "100vh", paddingBottom: 30 }}>
      <section
        style={{
          background: "linear-gradient(135deg, #FFF8F3 0%, #FEF0E0 100%)",
          padding: "56px 24px 48px",
          textAlign: "center",
          borderBottom: `1px solid ${COLORS.border}`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: COLORS.orange,
            color: COLORS.white,
            padding: "5px 16px",
            borderRadius: 20,
            fontSize: 12,
            marginBottom: 18,
          }}
        >
          📍 Chandigarh · Mohali · Panchkula
        </div>
        <h1 style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.2, margin: "18px 0 14px" }}>
          Your Appliances,
          <br />
          <span style={{ color: COLORS.orange }}>Fixed at Your Door</span>
        </h1>
        <p
          style={{
            color: COLORS.muted,
            fontSize: 15,
            lineHeight: 1.65,
            maxWidth: 440,
            margin: "0 auto 28px",
          }}
        >
          Expert repairs, home pickup & drop service. Book in 2 minutes and track your repair live — just like ordering online.
        </p>

        <div
          style={{
            maxWidth: 480,
            margin: "0 auto 32px",
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 12,
          }}
        >
          {services.map((item) => (
            <div
              key={item.label}
              style={{
                background: COLORS.white,
                borderRadius: 10,
                border: `1px solid ${COLORS.border}`,
                padding: "16px 10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{ fontSize: 24 }}>{item.icon}</div>
              <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600 }}>{item.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn lg variant="fill" onClick={() => navigate("/book")}>Book a Repair →</Btn>
          <Btn lg variant="outline" onClick={() => navigate("/track")}>Track My Repair</Btn>
        </div>

        <button
          onClick={() => navigate("/products")}
          style={{
            marginTop: 22,
            background: "none",
            border: "none",
            color: COLORS.orange,
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            textDecoration: "underline",
          }}
        >
          🛒 Check our upcoming products shop
        </button>
      </section>

      <section style={{ padding: "40px 24px", maxWidth: 640, margin: "0 auto" }}>
        <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 18 }}>How it works</div>
        {steps.map((step, index) => (
          <div
            key={step.title}
            style={{
              background: COLORS.white,
              borderRadius: 12,
              border: `1px solid ${COLORS.border}`,
              padding: "16px 18px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
              display: "flex",
              gap: 14,
              alignItems: "flex-start",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: COLORS.orange,
                color: COLORS.white,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 14,
                flexShrink: 0,
              }}
            >
              {index + 1}
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{step.title}</div>
              <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.6 }}>{step.description}</div>
            </div>
          </div>
        ))}
      </section>

      <section style={{ background: COLORS.text, padding: "32px 24px", textAlign: "center" }}>
        <div style={{ color: "#EEE", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Appliances We Repair</div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          {pills.map((pill) => (
            <span
              key={pill}
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: 8,
                padding: "8px 14px",
                fontSize: 12,
                color: "#CCC",
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </section>

      <section style={{ padding: "36px 20px", maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>Ready to get your appliance fixed?</div>
        <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 18 }}>
          Quick, reliable, and doorstep service across Tricity.
        </div>
        <Btn lg variant="fill" block onClick={() => navigate("/book")}>Book a Repair Now →</Btn>
        <div style={{ marginTop: 14, fontSize: 13, color: COLORS.muted }}>
          📞 Call us: +91 98XXX XXXXX
        </div>
      </section>

      <Divider style={{ margin: "0 auto 24px", maxWidth: 640 }} />
      <Footer />
    </main>
  );
}
