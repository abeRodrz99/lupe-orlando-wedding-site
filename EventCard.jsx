import OutlineButton from "./ui/OutlineButton";
import { fonts, colors } from "../styles/tokens";

export default function EventCard({ icon, title, time, venue, address, mapUrl, websiteUrl }) {
  return (
    <div
      style={{
        background: "#fff",
        border: `1px solid ${colors.border}`,
        borderRadius: "2px",
        padding: "2.5rem 2rem",
        textAlign: "center",
        boxShadow: "0 4px 24px rgba(74,55,40,0.06)",
      }}
    >
      <div style={{ fontSize: "1.5rem", color: colors.gold, marginBottom: "1rem" }}>{icon}</div>

      <p style={{ fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.25em", textTransform: "uppercase", color: colors.brownMuted, marginBottom: "0.5rem" }}>
        {title}
      </p>
      <p style={{ fontFamily: fonts.serif, fontSize: "1.5rem", fontStyle: "italic", color: colors.brown, marginBottom: "0.25rem" }}>
        {time}
      </p>
      <p style={{ fontFamily: fonts.serif, fontSize: "1.15rem", color: colors.brownMid, fontWeight: 600, marginBottom: "0.25rem" }}>
        {venue}
      </p>
      <p style={{ fontFamily: fonts.sans, fontSize: "0.82rem", color: colors.brownMuted, lineHeight: 1.6, marginBottom: "1.5rem" }}>
        {address}
      </p>

      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
        <OutlineButton href={mapUrl}     label="View Map" />
        <OutlineButton href={websiteUrl} label="Venue Site" />
      </div>
    </div>
  );
}
