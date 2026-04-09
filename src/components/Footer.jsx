import { COLORS } from "../constants/theme";

export default function Footer() {
  return (
    <footer
      style={{
        background: COLORS.text,
        color: "#999",
        padding: "28px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ color: COLORS.white, fontSize: 16, fontWeight: 800, marginBottom: 8 }}>
        ⚡ Anand Electrical Works
      </div>
      <div>Serving Chandigarh · Mohali · Panchkula</div>
      <div>📍 Tricity, Punjab | 📞 +91 98XXX XXXXX</div>
      <div style={{ fontSize: 12, lineHeight: 1.8, marginTop: 10 }}>
        © 2025 Anand Electrical Works. All rights reserved.
      </div>
    </footer>
  );
}
