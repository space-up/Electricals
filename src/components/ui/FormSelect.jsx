import { COLORS } from "../../constants/theme";

const baseStyle = {
  width: "100%",
  padding: "10px 13px",
  borderRadius: 8,
  border: `1.5px solid ${COLORS.border}`,
  fontSize: 14,
  boxSizing: "border-box",
  outline: "none",
  transition: "border-color 0.15s, box-shadow 0.15s",
  background: COLORS.white,
};

export default function FormSelect({ value, onChange, children, style, ...props }) {
  return (
    <select
      value={value}
      onChange={onChange}
      {...props}
      style={{
        ...baseStyle,
        ...style,
      }}
      onFocus={(event) => {
        event.target.style.borderColor = COLORS.orange;
        event.target.style.boxShadow = "0 0 0 3px rgba(232,93,4,0.1)";
      }}
      onBlur={(event) => {
        event.target.style.borderColor = COLORS.border;
        event.target.style.boxShadow = "none";
      }}
    >
      {children}
    </select>
  );
}
