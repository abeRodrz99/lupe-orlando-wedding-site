import SectionLabel from "./ui/SectionLabel";
import { headingStyle, bodyTextStyle } from "../styles/tokens";

export default function OurStory() {
  return (
    <section
      id="our-story"
      style={{ padding: "7rem 2rem", background: "#fdf8f2", textAlign: "center" }}
    >
      <SectionLabel>Our Story</SectionLabel>
      <h2 style={headingStyle}>How It All Began</h2>

      <div style={{ maxWidth: "620px", margin: "0 auto" }}>
        <p style={bodyTextStyle}>
          [Your love story goes here. Tell guests how you met, your favorite memories together,
          and how you knew this was the person you wanted to spend your life with.]
        </p>
        <p style={{ ...bodyTextStyle, marginTop: "1.25rem" }}>
          [Continue with your proposal story, what you love most about each other,
          and what you're looking forward to as you begin this new chapter.]
        </p>
      </div>
    </section>
  );
}
