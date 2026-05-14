import { fonts, colors } from "../../styles/tokens";

export default function SectionLabel({ children }) {
  return (
    <p
      style={{
        fontFamily: fonts.sans,
        fontSize: "0.7rem",
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        color: colors.brownMuted,
        marginBottom: "0.75rem",
        textAlign: "center",
      }}
    >
      {children}
    </p>
  );
}
