import { useState } from "react";
import { fonts, colors } from "../styles/tokens";

const INITIAL_FORM = { name: "", email: "", guests: "1", attending: "yes", dietary: "" };

const inputBase = {
  width: "100%",
  padding: "0.75rem 1rem",
  border: `1px solid rgba(201,168,124,0.3)`,
  background: "rgba(253,248,242,0.07)",
  fontFamily: fonts.sans,
  fontSize: "0.88rem",
  color: colors.ivory,
  outline: "none",
  borderRadius: "1px",
  boxSizing: "border-box",
};

function Field({ label, children }) {
  return (
    <div>
      <label style={{ fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", color: colors.gold, display: "block", marginBottom: "0.4rem" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email) return;
    // TODO: wire up to a backend (Airtable, Supabase, etc.)
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      style={{ padding: "7rem 2rem", background: colors.brown, textAlign: "center" }}
    >
      <p style={{ fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", color: colors.gold, marginBottom: "0.75rem" }}>
        Kindly Reply By July 1, 2026
      </p>
      <h2 style={{ fontFamily: fonts.serif, fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 300, color: colors.ivory, letterSpacing: "0.04em", marginBottom: "3rem" }}>
        RSVP
      </h2>

      {submitted ? (
        <p style={{ color: colors.gold, fontFamily: fonts.serif, fontSize: "1.5rem", fontStyle: "italic" }}>
          Thank you, {form.name}! We can't wait to celebrate with you. ✦
        </p>
      ) : (
        <div style={{ maxWidth: "480px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "1.25rem", textAlign: "left" }}>
          <Field label="Full Name">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Emma & James Smith" style={inputBase} />
          </Field>

          <Field label="Email">
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" style={inputBase} />
          </Field>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <Field label="Attending?">
              <select name="attending" value={form.attending} onChange={handleChange} style={{ ...inputBase, background: colors.brown }}>
                <option value="yes">Joyfully Accepts</option>
                <option value="no">Regretfully Declines</option>
              </select>
            </Field>
            <Field label="Guests">
              <select name="guests" value={form.guests} onChange={handleChange} style={{ ...inputBase, background: colors.brown }}>
                {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Dietary Restrictions">
            <input name="dietary" value={form.dietary} onChange={handleChange} placeholder="None, vegetarian, gluten-free…" style={inputBase} />
          </Field>

          <button
            onClick={handleSubmit}
            style={{
              marginTop: "0.5rem",
              padding: "0.9rem",
              background: colors.gold,
              border: "none",
              color: colors.brown,
              fontFamily: fonts.sans,
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "pointer",
              borderRadius: "1px",
              transition: "opacity 0.2s",
            }}
          >
            Send RSVP
          </button>
        </div>
      )}
    </section>
  );
}
