import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../constants/theme";
import { API_BASE_URL } from "../constants/api";
import Btn from "../components/ui/Btn";
import Footer from "../components/Footer";

const productCards = [
  { icon: "🔌", title: "MCB Switch", price: "₹120 onwards" },
  { icon: "💡", title: "LED Bulbs", price: "₹60 onwards" },
  { icon: "🧲", title: "Capacitors", price: "₹80 onwards" },
  { icon: "🌀", title: "Fan Motor", price: "₹350 onwards" },
  { icon: "🔋", title: "Stabilizer", price: "₹900 onwards" },
  { icon: "🌡️", title: "Thermostat", price: "₹200 onwards" },
];

export default function ProductsPage({ showToast }) {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [notified, setNotified] = useState(false);

  const handleNotify = async () => {
    if (phone.trim().length < 10) {
      showToast("⚠️ Please enter a valid 10-digit phone number");
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/products/notify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone })
      });

      const result = await response.json();

      if (result.success) {
        setNotified(true);
        showToast("✅ You're on the list! We'll notify you when we launch.");
      } else {
        showToast("❌ " + (result.message || "Failed to register"));
      }
    } catch (error) {
      console.error('Notify error:', error);
      showToast("❌ Network error. Please try again.");
    }
  };

  return (
    <main style={{ background: COLORS.bg, minHeight: "100vh", paddingBottom: 40 }}>
      <section style={{ background: COLORS.text, color: COLORS.white, padding: "52px 24px 44px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -50, left: -50, width: 220, height: 220, borderRadius: "50%", background: "rgba(232,93,4,0.12)" }} />
        <div style={{ position: "absolute", bottom: -70, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(232,93,4,0.09)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-block", background: COLORS.orange, fontSize: 11, fontWeight: 800, padding: "5px 16px", borderRadius: 20, letterSpacing: 1.5, marginBottom: 18 }}>
            ⚡ COMING SOON
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.2, margin: "18px 0" }}>
            Our <span style={{ color: COLORS.orange }}>Products</span> Shop
            <br />
            is Almost Here!
          </h1>
          <p style={{ maxWidth: 340, margin: "0 auto", color: "#999", fontSize: 14, lineHeight: 1.65 }}>
            We're building something great — electrical spare parts, accessories & appliance components, delivered across Tricity.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginTop: 26 }}>
            {productCards.slice(0, 4).map((card) => (
              <div key={card.title} style={{ minWidth: 85, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.13)", borderRadius: 12, padding: "16px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 26, marginBottom: 8 }}>{card.icon}</div>
                <div style={{ fontSize: 11, color: "#888" }}>{card.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "32px 20px", maxWidth: 640, margin: "0 auto" }}>
        <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Sneak peek at what's coming…</div>
        <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 20 }}>These products will be available once our shop launches.</div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14, marginBottom: 24 }}>
          {productCards.map((card) => (
            <div key={card.title} style={{ position: "relative", background: COLORS.white, borderRadius: 12, border: `1px solid ${COLORS.border}`, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", textAlign: "center", overflow: "hidden", minHeight: 120 }}>
              <div style={{ filter: "blur(2.5px)", opacity: 0.4, padding: 20 }}>
                <div style={{ fontSize: 32 }}>{card.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginTop: 10 }}>{card.title}</div>
                <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 3 }}>{card.price}</div>
              </div>
              <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.85)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 12 }}>
                <div style={{ background: COLORS.orange, color: COLORS.white, fontSize: 10, fontWeight: 800, padding: "4px 12px", borderRadius: 20 }}>Coming Soon</div>
                <div style={{ fontSize: 10, color: COLORS.muted, marginTop: 5 }}>Launching soon</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: COLORS.orangeLight, borderRadius: 10, padding: 18, textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: COLORS.orangeDark }}>Meanwhile, need a repair?</div>
          <div style={{ marginTop: 6, color: COLORS.text }}>Our repair service is live right now across Tricity!</div>
          <Btn lg variant="fill" style={{ marginTop: 14 }} onClick={() => navigate("/book")}>Book a Repair Now →</Btn>
        </div>

        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 24 }}>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your 10-digit phone number"
            maxLength={10}
            style={{
              flex: 1,
              minWidth: 180,
              background: "#252525",
              border: "1px solid #333",
              color: COLORS.white,
              padding: "11px 15px",
              borderRadius: 8,
              outline: "none",
            }}
          />
          <Btn variant="fill" style={{ minWidth: 130 }} onClick={handleNotify}>Notify Me 🔔</Btn>
        </div>

        {notified && (
          <div style={{ color: "#6FCF97", fontSize: 13, textAlign: "center" }}>
            ✅ You're on the list! We'll notify you the moment we launch.
          </div>
        )}

        <button
          onClick={() => navigate("/")}
          style={{
            background: "none",
            border: "none",
            color: COLORS.orange,
            fontSize: 14,
            fontWeight: 700,
            textDecoration: "underline",
            cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>
      </section>

      <Footer />
    </main>
  );
}
