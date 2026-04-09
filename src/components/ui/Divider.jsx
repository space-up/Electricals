import { COLORS } from "../../constants/theme";

export default function Divider({ style }) {
  return (
    <div
      style={{
        height: 1,
        background: COLORS.border,
        margin: "22px 0",
        width: "100%",
        ...style,
      }}
    />
  );
}
