import SectionLabel from "./ui/SectionLabel";
import SolidButton from "./ui/SolidButton";
import OutlineButton from "./ui/OutlineButton";
import { REGISTRY_LINKS } from "../constants/weddingData";
import { headingStyle, bodyTextStyle, colors } from "../styles/tokens";

export default function Registry() {
  return (
    <section
      id="registry"
      style={{
        padding: "7rem 2rem",
        background: `linear-gradient(180deg, ${colors.ivoryDark} 0%, ${colors.ivory} 100%)`,
        textAlign: "center",
      }}
    >
      <SectionLabel>Registry</SectionLabel>
      <h2 style={headingStyle}>Gift Registry</h2>

      <p style={{ ...bodyTextStyle, maxWidth: "520px", margin: "1rem auto 2.5rem" }}>
        Your presence at our wedding is the greatest gift of all. For those who wish to honor us
        with a gift, we are registered at the following:
      </p>

      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
        {REGISTRY_LINKS.map(({ label, href, variant }) =>
          variant === "solid"
            ? <SolidButton   key={label} href={href} label={label} />
            : <OutlineButton key={label} href={href} label={label} dark />
        )}
      </div>
    </section>
  );
}
