import { COUPLE } from "../constants/weddingData";
import { fonts, colors } from "../styles/tokens";

export default function Footer() {
  return (
    <footer style={{ padding: "2.5rem 2rem", background: colors.brownDeep, textAlign: "center" }}>
      <p style={{ fontFamily: fonts.serif, fontSize: "1.1rem", fontStyle: "italic", color: colors.gold, marginBottom: "0.5rem" }}>
        {COUPLE.partner1} &amp; {COUPLE.partner2}
      </p>
      <p style={{ fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.15em", color: "rgba(201,168,124,0.45)" }}>
        September 19, 2026 · Charleston, SC
      </p>
    </footer>
  );
}
