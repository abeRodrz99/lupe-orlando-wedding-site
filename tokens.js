// ── Color palette ─────────────────────────────────────────────────────────────
export const colors = {
  ivory:       "#fdf8f2",
  ivoryDark:   "#f5ece0",
  ivoryDeep:   "#ede0d0",
  gold:        "#c9a87c",
  goldLight:   "rgba(201,168,124,0.3)",
  brown:       "#3b2a1e",
  brownMid:    "#4a3728",
  brownLight:  "#7a5c42",
  brownMuted:  "#9c7a5a",
  brownDeep:   "#2a1e15",
  border:      "#e8ddd0",
};

// ── Typography ─────────────────────────────────────────────────────────────────
export const fonts = {
  serif:  "'Cormorant Garamond', serif",
  sans:   "'Jost', sans-serif",
};

// ── Reusable style objects ─────────────────────────────────────────────────────
export const headingStyle = {
  fontFamily: fonts.serif,
  fontSize: "clamp(2rem, 5vw, 3rem)",
  fontWeight: 300,
  color: colors.brown,
  letterSpacing: "0.03em",
  marginBottom: "1rem",
};

export const bodyTextStyle = {
  fontFamily: fonts.sans,
  fontSize: "0.92rem",
  color: colors.brownLight,
  lineHeight: 1.85,
  letterSpacing: "0.01em",
};

export const labelTextStyle = {
  fontFamily: fonts.sans,
  fontSize: "0.7rem",
  letterSpacing: "0.3em",
  textTransform: "uppercase",
  color: colors.brownMuted,
};
