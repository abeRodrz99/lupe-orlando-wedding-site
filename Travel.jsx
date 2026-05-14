import SectionLabel from "./ui/SectionLabel";
import { HOTEL } from "../constants/weddingData";
import { headingStyle, bodyTextStyle, fonts, colors } from "../styles/tokens";

export default function Travel() {
  return (
    <section id="travel" style={{ padding: "7rem 2rem", background: colors.ivory }}>
      <SectionLabel>Travel &amp; Stay</SectionLabel>
      <h2 style={{ ...headingStyle, textAlign: "center" }}>Getting There</h2>

      <div style={{ maxWidth: "620px", margin: "3rem auto 0" }}>
        {/* Hotel block */}
        <div
          style={{
            background: "linear-gradient(135deg, #3b2a1e 0%, #5c3d28 100%)",
            borderRadius: "2px",
            padding: "2.5rem 2rem",
            textAlign: "center",
            boxShadow: "0 8px 32px rgba(59,42,30,0.18)",
          }}
        >
          <p style={{ fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.gold, marginBottom: "0.75rem" }}>
            Room Block
          </p>
          <h3 style={{ fontFamily: fonts.serif, fontSize: "1.8rem", fontWeight: 300, color: colors.ivory, marginBottom: "0.5rem" }}>
            {HOTEL.name}
          </h3>
          <p style={{ fontFamily: fonts.sans, fontSize: "0.82rem", color: colors.gold, marginBottom: "1.25rem", lineHeight: 1.7 }}>
            {HOTEL.address}
          </p>

          <div
            style={{
              borderTop: `1px solid ${colors.goldLight}`,
              paddingTop: "1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
              marginBottom: "1.5rem",
            }}
          >
            {[
              ["Block Code", HOTEL.block],
              ["Book By",    HOTEL.deadline],
              ["Phone",      HOTEL.phone],
            ].map(([key, val]) => (
              <p key={key} style={{ fontFamily: fonts.sans, fontSize: "0.78rem", color: "#e8ddd0" }}>
                <span style={{ color: colors.gold }}>{key}:</span> {val}
              </p>
            ))}
          </div>

          <a
            href={HOTEL.websiteUrl}
            style={{
              display: "inline-block",
              padding: "0.7rem 2rem",
              background: colors.gold,
              color: colors.brown,
              fontFamily: fonts.sans,
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: "1px",
              transition: "opacity 0.2s",
            }}
          >
            Book Your Room
          </a>
        </div>

        {/* Directions placeholder */}
        <div
          style={{
            marginTop: "2rem",
            padding: "1.5rem 2rem",
            border: `1px solid ${colors.border}`,
            borderRadius: "2px",
            textAlign: "center",
          }}
        >
          <p style={{ fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: colors.brownMuted, marginBottom: "0.5rem" }}>
            Getting Here
          </p>
          <p style={bodyTextStyle}>
            [Add driving directions, nearest airports, and any parking information here.]
          </p>
        </div>
      </div>
    </section>
  );
}
