import { useCountdown } from "../hooks/useCountdown";
import { COUPLE, WEDDING_DATE } from "../constants/weddingData";
import { fonts, colors } from "../styles/tokens";

function BotanicalSVG({ style }) {
  return (
    <svg style={style} viewBox="0 0 340 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 380 C40 300, 80 250, 60 180 C40 110, 100 60, 120 20" stroke="#8b6c4f" strokeWidth="1.5" fill="none" />
      <path d="M60 180 C80 160, 130 155, 150 130"  stroke="#8b6c4f" strokeWidth="1" fill="none" />
      <path d="M80 240 C100 220, 155 210, 170 185" stroke="#8b6c4f" strokeWidth="1" fill="none" />
      <ellipse cx="150" cy="128" rx="22" ry="14" fill={colors.gold} opacity="0.5" transform="rotate(-30 150 128)" />
      <ellipse cx="172" cy="183" rx="20" ry="12" fill={colors.gold} opacity="0.4" transform="rotate(-15 172 183)" />
      <circle  cx="120"  cy="22"  r="8"           fill={colors.gold} opacity="0.5" />
    </svg>
  );
}

function CountdownUnit({ label, value }) {
  return (
    <div style={{ textAlign: "center", minWidth: "72px" }}>
      <div
        style={{
          fontFamily: fonts.serif,
          fontSize: "2.8rem",
          fontWeight: 300,
          color: colors.brown,
          lineHeight: 1,
        }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <div
        style={{
          fontFamily: fonts.sans,
          fontSize: "0.65rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: colors.brownMuted,
          marginTop: "0.35rem",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function Hero() {
  const { days, hours, minutes, seconds } = useCountdown(WEDDING_DATE);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(160deg, ${colors.ivory} 0%, ${colors.ivoryDark} 60%, ${colors.ivoryDeep} 100%)`,
        textAlign: "center",
        padding: "6rem 2rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <BotanicalSVG
        style={{ position: "absolute", top: 0, left: 0, width: "340px", opacity: 0.13, pointerEvents: "none" }}
      />
      <BotanicalSVG
        style={{ position: "absolute", bottom: 0, right: 0, width: "300px", opacity: 0.13, pointerEvents: "none", transform: "scaleX(-1) scaleY(-1)" }}
      />

      <p style={{ fontFamily: fonts.sans, fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.brownMuted, marginBottom: "1.5rem", opacity: 0.9 }}>
        Together with their families
      </p>

      <h1 style={{ fontFamily: fonts.serif, fontSize: "clamp(3.5rem, 10vw, 7rem)", fontWeight: 300, color: colors.brown, lineHeight: 1, letterSpacing: "0.04em", marginBottom: "0.25rem" }}>
        {COUPLE.partner1}
      </h1>
      <p style={{ fontFamily: fonts.sans, fontSize: "1rem", letterSpacing: "0.4em", color: colors.gold, margin: "0.5rem 0" }}>
        &amp;
      </p>
      <h1 style={{ fontFamily: fonts.serif, fontSize: "clamp(3.5rem, 10vw, 7rem)", fontWeight: 300, color: colors.brown, lineHeight: 1, letterSpacing: "0.04em", marginBottom: "2.5rem" }}>
        {COUPLE.partner2}
      </h1>

      <div style={{ width: "40px", height: "1px", background: colors.gold, margin: "0 auto 2rem" }} />

      <p style={{ fontFamily: fonts.serif, fontSize: "1.3rem", fontStyle: "italic", color: colors.brownLight, letterSpacing: "0.05em" }}>
        September 19, 2026 · Charleston, South Carolina
      </p>

      <div style={{ display: "flex", gap: "2rem", marginTop: "3.5rem", flexWrap: "wrap", justifyContent: "center" }}>
        <CountdownUnit label="Days"    value={days} />
        <CountdownUnit label="Hours"   value={hours} />
        <CountdownUnit label="Minutes" value={minutes} />
        <CountdownUnit label="Seconds" value={seconds} />
      </div>

      <a
        href="#details"
        style={{
          marginTop: "4rem",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          fontFamily: fonts.sans,
          fontSize: "0.75rem",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: colors.brownMuted,
          textDecoration: "none",
          borderBottom: `1px solid ${colors.gold}`,
          paddingBottom: "2px",
          transition: "opacity 0.2s",
        }}
      >
        View Details
      </a>
    </section>
  );
}
