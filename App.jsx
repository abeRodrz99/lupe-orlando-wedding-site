import { useState, useEffect } from "react";
import Nav      from "./components/Nav";
import Hero     from "./components/Hero";
import OurStory from "./components/OurStory";
import Details  from "./components/Details";
import Travel   from "./components/Travel";
import Registry from "./components/Registry";
import RSVP     from "./components/RSVP";
import Footer   from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("");

  // Inject Google Fonts + global CSS once
  useEffect(() => {
    const link = document.createElement("link");
    link.rel  = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <div>
      <Nav active={activeSection} />
      <main>
        <Hero />
        <OurStory />
        <Details />
        <Travel />
        <Registry />
        <RSVP />
      </main>
      <Footer />
    </div>
  );
}
