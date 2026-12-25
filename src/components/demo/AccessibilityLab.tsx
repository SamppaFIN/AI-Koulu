"use client";

import { useState } from "react";

/**
 * Saavutettavuuslabra: lomake, jossa on tahallisia a11y-virheitä.
 * Käyttäjä löytää virheet ja saa pisteitä.
 */

interface Issue {
  id: string;
  label: string;
  description: string;
  found: boolean;
}

const ALL_ISSUES: Issue[] = [
  { id: "missing-label", label: "Puuttuva label", description: "Sähköpostikentällä ei ole aria-labelia eikä näkyvää labelia", found: false },
  { id: "low-contrast", label: "Huono kontrasti", description: "Virheviestin vaaleanpunainen teksti vaalealla taustalla on vaikealukuista", found: false },
  { id: "no-focus", label: "Puuttuva focus-indikaattori", description: "Lähetä-painikkeella ei näy focus-rengasta", found: false },
  { id: "empty-button", label: "Tyhjä painike", description: "Sulje-painikkeessa on vain X-merkki ilman aria-labelia", found: false },
  { id: "missing-alt", label: "Puuttuva alt-teksti", description: "Kuvalla ei ole alt-tekstiä", found: false },
];

const ISSUES_EN: Record<string, [string, string]> = {
  "missing-label": ["Missing label", "The email field has no aria-label and no visible label"],
  "low-contrast": ["Poor contrast", "The error message's pink text on a light background is hard to read"],
  "no-focus": ["Missing focus indicator", "The Send button shows no focus ring"],
  "empty-button": ["Empty button", "The close button has only an X with no aria-label"],
  "missing-alt": ["Missing alt text", "The image has no alt text"],
};
const TEXT = {
  fi: { title: "Saavutettavuuslabra", intro: (n: number) => `Löydä ${n} saavutettavuusongelmaa lomakkeesta. Klikkaa ongelmaa löydettyäsi sen.`, name: "Nimi", namePh: "Syötä nimesi", email: "Sähköposti", err: "Virhe: täytä kaikki kentät", send: "Lähetä",
    closeT: "Sulje (tahallaan ilman aria-labelia)", found: (a: number, b: number) => `Löydetyt ongelmat: ${a}/${b}`, all: "Kaikki ongelmat löydetty.", click: "Klikkaa löydettyäsi tämän ongelman", hint: (on: boolean) => (on ? "Piilota vihje" : "Näytä vihje"), restart: "Aloita alusta", hintL: "Vihje:", hintT: "Tutki labelit, kontrastit, focus-tyylit, painikkeiden saavutettavuus ja kuvien alt-tekstit." },
  en: { title: "Accessibility lab", intro: (n: number) => `Find ${n} accessibility problems in the form. Click a problem once you have found it.`, name: "Name", namePh: "Enter your name", email: "Email", err: "Error: fill in all fields", send: "Send",
    closeT: "Close (deliberately without aria-label)", found: (a: number, b: number) => `Problems found: ${a}/${b}`, all: "All problems found.", click: "Click once you have found this problem", hint: (on: boolean) => (on ? "Hide hint" : "Show hint"), restart: "Start over", hintL: "Hint:", hintT: "Check the labels, contrast, focus styles, button accessibility and image alt texts." },
};

export default function AccessibilityLab({ lang = "fi" }: { lang?: "fi" | "en" }) {
  const L = TEXT[lang];
  const allIssues = lang === "en" ? ALL_ISSUES.map((i) => ({ ...i, label: ISSUES_EN[i.id][0], description: ISSUES_EN[i.id][1] })) : ALL_ISSUES;
  const [issues, setIssues] = useState<Issue[]>(allIssues);
  const [foundCount, setFoundCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const reportIssue = (id: string) => {
    setIssues((prev) =>
      prev.map((i) => (i.id === id && !i.found ? { ...i, found: true } : i))
    );
    setFoundCount((prev) => prev + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const total = issues.length;
  const found = issues.filter((i) => i.found).length;

  return (
    <div
      style={{
        background: "var(--color-bg-card)",
        border: "1px solid var(--color-border)",
        borderRadius: "12px",
        padding: "1.5rem",
        marginBlock: "1.5rem",
      }}
    >
      <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>
        {L.title}
      </p>
      <p style={{ fontSize: "0.85rem", color: "var(--color-text-muted)", marginBottom: "1rem" }}>
        {L.intro(total)}
      </p>

      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        {/* Lomake (tahallisilla virheillä) */}
        <div style={{ flex: 1, minWidth: "min(280px, 100%)" }}>
          <form
            onSubmit={handleSubmit}
            style={{
              background: "var(--color-bg)",
              borderRadius: "8px",
              border: "1px solid var(--color-border)",
              padding: "1.25rem",
            }}
          >
            {/* BUGBUG: puuttuu label, vain placeholder */}
            <div style={{ marginBottom: "1rem" }}>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.25rem" }}>{L.name}</p>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={L.namePh}
                style={{
                  width: "100%",
                  padding: "0.6rem",
                  borderRadius: "6px",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-bg-card)",
                  color: "var(--color-text)",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* BUGBUG: puuttuu label-elementti, pelkkä placeholder */}
            <div style={{ marginBottom: "1rem" }}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={L.email}
                style={{
                  width: "100%",
                  padding: "0.6rem",
                  borderRadius: "6px",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-bg-card)",
                  color: "var(--color-text)",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* BUGBUG: huono kontrasti virheviestissä */}
            {submitted && (
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "#FF9999", /* Huono kontrasti valkoisella taustalla */
                  background: "#FFF5F5",
                  padding: "0.5rem",
                  borderRadius: "6px",
                  marginBottom: "0.75rem",
                }}
              >
                {L.err}
              </p>
            )}

            {/* BUGBUG: ei focus-tyyliä */}
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "0.6rem",
                borderRadius: "6px",
                border: "none",
                background: "var(--color-brand)",
                color: "var(--on-gold)",
                fontWeight: 600,
                cursor: "pointer",
                /* outline: none — tahallinen a11y-virhe */
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.outline = "none")}
            >
              {L.send}
            </button>
          </form>

          {/* BUGBUG: painikkeessa vain X, ei aria-labelia */}
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "0.5rem",
            }}
          >
            <button
              onClick={() => reportIssue("empty-button")}
              style={{
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: "1.2rem",
                padding: "0.25rem 0.5rem",
              }}
              title={L.closeT}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Ongelmalista */}
        <div style={{ flex: 1, minWidth: "min(250px, 100%)" }}>
          <p role="status" style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.5rem" }}>
            {L.found(found, total)}
          </p>

          <div
            style={{
              background: "color-mix(in oklab, var(--color-success) 10%, var(--color-bg))",
              borderRadius: "8px",
              padding: "0.75rem",
              marginBottom: "0.75rem",
              display: found === total ? "block" : "none",
            }}
          >
            <p style={{ fontWeight: 600, margin: 0, color: "var(--color-success)" }}>
              {L.all}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {issues.map((issue) => (
              <button
                key={issue.id}
                onClick={() => reportIssue(issue.id)}
                disabled={issue.found}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.5rem",
                  padding: "0.6rem 0.75rem",
                  borderRadius: "6px",
                  border: `1px solid ${issue.found ? "var(--color-success)" : "var(--color-border)"}`,
                  background: issue.found ? "color-mix(in oklab, var(--color-success) 10%, var(--color-bg))" : "var(--color-bg)",
                  cursor: issue.found ? "default" : "pointer",
                  textAlign: "left",
                  width: "100%",
                  color: "var(--color-text)",
                  fontSize: "0.85rem",
                  fontFamily: "inherit",
                }}
              >
                <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>
                  {issue.found ? "✅" : "⬜"}
                </span>
                <div>
                  <span style={{ fontWeight: 600, display: "block", marginBottom: "0.15rem" }}>
                    {issue.label}
                  </span>
                  <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>
                    {issue.found ? issue.description : L.click}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Vihje-painike */}
          {found < total && (
            <button
              onClick={() => setShowHint(!showHint)}
              style={{
                marginTop: "0.75rem",
                padding: "0.4rem 0.75rem",
                borderRadius: "6px",
                border: "1px solid var(--color-border)",
                background: "var(--color-bg)",
                cursor: "pointer",
                fontSize: "0.8rem",
                color: "var(--color-text-secondary)",
              }}
            >
              {L.hint(showHint)}
            </button>
          )}

          {showHint && (
            <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "var(--color-accent)", background: "color-mix(in oklab, var(--color-accent) 8%, var(--color-bg))", borderRadius: "6px", padding: "0.5rem 0.75rem" }}>
              <strong>{L.hintL}</strong> {L.hintT}
            </div>
          )}

          <button
            onClick={() => { setIssues(allIssues); setFoundCount(0); setShowHint(false); setSubmitted(false); setName(""); setEmail(""); }}
            style={{
              marginTop: "0.5rem",
              padding: "0.4rem 0.75rem",
              borderRadius: "6px",
              border: "1px solid var(--color-border)",
              background: "var(--color-bg)",
              cursor: "pointer",
              fontSize: "0.8rem",
              color: "var(--color-text-secondary)",
            }}
          >
            {L.restart}
          </button>
        </div>
      </div>
    </div>
  );
}
