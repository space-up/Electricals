import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../constants/theme";
import Btn from "../components/ui/Btn";

export default function ConfirmPage() {
  const navigate = useNavigate();
  const [bookingId] = useState(() => Math.floor(2000 + Math.random() * 8999));

  return (
    <main style={{ background: COLORS.bg, minHeight: "100vh", paddingBottom: 40 }}>
      <section style={{ maxWidth: 640, margin: "0 auto", padding: "28px 20px", textAlign: "center" }}>
        <div
          style={{
            background: COLORS.greenLight,
            borderRadius: 14,
            border: "1px solid #A5D6A7",
            padding: "28px 20px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 52 }}>✅</div>
          <div style={{ color: COLORS.green, fontSize: 22, fontWeight: 800, margin: "14px 0 10px" }}>
            Request Submitted!
          </div>
          <p style={{ color: COLORS.text, fontSize: 14, lineHeight: 1.65, maxWidth: 520, margin: "0 auto" }}>
            We've received your repair request. Our team will review the photos and call you within 2 hours with an estimated cost. Please keep your phone handy.
          </p>

          <div
            style={{
              background: COLORS.white,
              borderRadius: 10,
              padding: 14,
              border: "1px solid #A5D6A7",
              textAlign: "left",
              marginTop: 16,
            }}
          >
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 8 }}>
              Your Booking ID — save this to track your repair
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: COLORS.green, letterSpacing: 2 }}>
              #AEW-{bookingId}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16, justifyContent: "center" }}>
            <Btn variant="outline" onClick={() => navigate("/track")}>📦 Track Repair</Btn>
            <Btn variant="fill" onClick={() => navigate("/")}>🏠 Go Home</Btn>
          </div>

          <div style={{ color: COLORS.muted, fontSize: 12, marginTop: 14 }}>
            Need help? Call us: +91 98XXX XXXXX
          </div>
        </div>
      </section>
    </main>
  );
}
