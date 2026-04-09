import { COLORS } from "../constants/theme";

export default function Toast({ message, visible }) {
  return (
    <div
      style={{
        position: "fixed",
        left: "50%",
        bottom: 34,
        transform: `translateX(-50%) translateY(${visible ? "0" : "80px"})`,
        background: COLORS.text,
        color: COLORS.white,
        padding: "12px 24px",
        borderRadius: 10,
        fontSize: 13,
        fontWeight: 600,
        zIndex: 9999,
        boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
        pointerEvents: "none",
        transition: "transform 0.3s ease",
      }}
    >
      {message}
    </div>
  );
}
