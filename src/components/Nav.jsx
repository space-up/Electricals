import { useNavigate } from "react-router-dom";
import { COLORS } from "../constants/theme";
import Btn from "./ui/Btn";

const navStyle = {
  position: "sticky",
  top: 0,
  zIndex: 200,
  height: 62,
  background: COLORS.white,
  borderBottom: `1.5px solid ${COLORS.border}`,
  boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  padding: "0 20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

const logoStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 12,
  cursor: "pointer",
};

const buttonRow = {
  display: "flex",
  gap: 6,
  alignItems: "center",
};

export default function Nav() {
  const navigate = useNavigate();
  return (
    <header style={navStyle}>
      <div style={logoStyle} onClick={() => navigate("/")}> 
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 9,
            background: COLORS.orange,
            color: COLORS.white,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
          }}
        >
          ⚡
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: COLORS.text }}>
            Anand Electrical Works
          </div>
          <div style={{ fontSize: 10, color: COLORS.muted }}>
            Tricity's Trusted Repair Service
          </div>
        </div>
      </div>

      <nav style={buttonRow}>
        <div style={{ position: "relative" }}>
          <Btn variant="ghost" onClick={() => navigate("/products")}> 
            🛒 Products
          </Btn>
          <span
            style={{
              position: "absolute",
              top: -4,
              right: -4,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: COLORS.orange,
              animation: "pulse 1.8s infinite",
            }}
          />
        </div>
        <Btn variant="ghost" onClick={() => navigate("/track")}>📦 Track</Btn>
        <Btn variant="fill" onClick={() => navigate("/book")}>🔧 Book Repair</Btn>
        <Btn
          variant="blue"
          style={{ padding: "8px 12px", minWidth: 0 }}
          onClick={() => navigate("/owner")}
        >
          ⚙ Owner
        </Btn>
      </nav>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.65; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </header>
  );
}
