import { COLORS } from "../../constants/theme";

export default function ApplianceTag({ children }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: COLORS.orangeLight,
        color: COLORS.orangeDark,
        fontSize: 10,
        fontWeight: 700,
        padding: "2px 8px",
        borderRadius: 5,
      }}
    >
      {children}
    </span>
  );
}
