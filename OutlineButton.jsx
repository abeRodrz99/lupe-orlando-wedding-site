import { fonts, colors } from "../../styles/tokens";

export default function OutlineButton({ href, label, dark = false }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-block",
        padding: "0.6rem 1.4rem",
        border: `1px solid ${dark ? colors.brown : colors.gold}`,
        color: dark ? colors.brown : colors.brownLight,
        fontFamily: fonts.sans,
        fontSize: "0.72rem",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        textDecoration: "none",
        borderRadius: "1px",
        transition: "all 0.2s",
      }}
    >
      {label}
    </a>
  );
}
