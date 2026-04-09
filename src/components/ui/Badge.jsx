import { COLORS } from "../../constants/theme";

const badgeStyles = {
  pending: {
    background: "#FFF3E0",
    color: "#E65100",
  },
  accepted: {
    background: COLORS.greenLight,
    color: COLORS.green,
  },
  transit: {
    background: COLORS.blueLight,
    color: COLORS.blue,
  },
  done: {
    background: "#E8F5E9",
    color: "#1B5E20",
  },
};

export default function Badge({ children, type = "pending" }) {
  const styles = badgeStyles[type] || badgeStyles.pending;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 10px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 700,
        background: styles.background,
        color: styles.color,
      }}
    >
      {children}
    </span>
  );
}
