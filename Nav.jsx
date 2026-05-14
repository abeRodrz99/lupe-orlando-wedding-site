import { useState, useEffect } from "react";
import { NAV_LINKS, COUPLE } from "../constants/weddingData";
import { fonts, colors } from "../styles/tokens";

export default function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const initials = `${COUPLE.partner1[0]} & ${COUPLE.partner2[0]}`;

  return (
    <nav
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: "0 2rem",
        background: scrolled ? "rgba(252,248,243,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `1px solid ${colors.border}` : "none",
        transition: "all 0.4s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "64px",
      }}
    >
      {/* Monogram */}
      <span
        style={{
          fontFamily: fonts.serif,
          fontSize: "1.3rem",
          letterSpacing: "0.1em",
          color: colors.brownMid,
        }}
      >
        {initials}
      </span>

      {/* Desktop links */}
      <ul className="nav-desktop" style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}>
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              style={{
                fontFamily: fonts.sans,
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: colors.brownMid,
                textDecoration: "none",
                opacity: active === link ? 1 : 0.65,
                borderBottom: active === link ? `1px solid ${colors.gold}` : "1px solid transparent",
                paddingBottom: "2px",
                transition: "all 0.2s",
              }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className="nav-hamburger"
        onClick={() => setOpen((o) => !o)}
        style={{ background: "none", border: "none", cursor: "pointer", padding: 8, color: colors.brownMid }}
      >
        <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
          <line x1="0" y1="1"  x2="22" y2="1"  stroke="currentColor" strokeWidth="1.5" />
          <line x1="0" y1="8"  x2="22" y2="8"  stroke="currentColor" strokeWidth="1.5" />
          <line x1="0" y1="15" x2="22" y2="15" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 64, left: 0, right: 0, bottom: 0,
            background: "rgba(252,248,243,0.98)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2.5rem",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: fonts.sans,
                fontSize: "0.85rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: colors.brownMid,
                textDecoration: "none",
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
