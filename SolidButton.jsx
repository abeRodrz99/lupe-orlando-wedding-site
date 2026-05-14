import { fonts, colors } from "../../styles/tokens";

export default function SolidButton({ href, label }) {
  return (
    <a
      href={href}
      style={{
        display: "inline-block",
        padding: "0.7rem 1.8rem",
        background: colors.brown,
        color: colors.ivory,
        fontFamily: fonts.sans,
        fontSize: "0.72rem",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        textDecoration: "none",
        borderRadius: "1px",
        transition: "opacity 0.2s",
      }}
    >
      {label}
    </a>
  );
}
