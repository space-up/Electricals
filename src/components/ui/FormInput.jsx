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
};

export default function FormInput({ value, onChange, placeholder, type = "text", style, ...props }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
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
    />
  );
}
