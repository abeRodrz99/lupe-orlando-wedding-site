import SectionLabel from "./ui/SectionLabel";
import EventCard from "./EventCard";
import { CEREMONY, RECEPTION } from "../constants/weddingData";
import { headingStyle, colors } from "../styles/tokens";

export default function Details() {
  return (
    <section
      id="details"
      style={{
        padding: "7rem 2rem",
        background: `linear-gradient(180deg, ${colors.ivoryDark} 0%, ${colors.ivory} 100%)`,
      }}
    >
      <SectionLabel>The Wedding</SectionLabel>
      <h2 style={{ ...headingStyle, textAlign: "center" }}>Wedding Details</h2>

      <div
        style={{
          maxWidth: "860px",
          margin: "3rem auto 0",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
        }}
      >
        <EventCard
          icon="✦"
          title="Ceremony"
          time={CEREMONY.time}
          venue={CEREMONY.name}
          address={CEREMONY.address}
          mapUrl={CEREMONY.mapUrl}
          websiteUrl={CEREMONY.websiteUrl}
        />
        <EventCard
          icon="◈"
          title="Reception"
          time={RECEPTION.time}
          venue={RECEPTION.name}
          address={RECEPTION.address}
          mapUrl={RECEPTION.mapUrl}
          websiteUrl={RECEPTION.websiteUrl}
        />
      </div>
    </section>
  );
}
