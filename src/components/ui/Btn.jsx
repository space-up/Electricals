import { COLORS } from "../../constants/theme";

const variantStyles = {
  fill: {
    background: COLORS.orange,
    color: COLORS.white,
    border: `1px solid ${COLORS.orange}`,
  },
  outline: {
    background: COLORS.white,
    color: COLORS.orange,
    border: `1px solid ${COLORS.orange}`,
  },
  ghost: {
    background: COLORS.white,
    color: COLORS.text,
    border: `1px solid ${COLORS.border}`,
  },
  blue: {
    background: COLORS.blue,
    color: COLORS.white,
    border: `1px solid ${COLORS.blue}`,
  },
  green: {
    background: COLORS.green,
    color: COLORS.white,
    border: `1px solid ${COLORS.green}`,
  },
  red: {
    background: COLORS.white,
    color: "#B00020",
    border: `1px solid #B00020`,
  },
};

export default function Btn({
  children,
  variant = "fill",
  onClick,
  block,
  sm,
  lg,
  style,
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: block ? "center" : "flex-start",
        gap: 5,
        borderRadius: 9,
        fontWeight: 700,
        cursor: "pointer",
        transition: "all 0.15s",
        border: variantStyles[variant]?.border,
        background: variantStyles[variant]?.background,
        color: variantStyles[variant]?.color,
        padding: sm ? "6px 12px" : lg ? "13px 30px" : "10px 18px",
        fontSize: sm ? 12 : lg ? 15 : 14,
        width: block ? "100%" : "auto",
        ...style,
      }}
    >
      {children}
    </button>
  );
}
