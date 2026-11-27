import { useState } from "react";
import { Demo } from "./kit";

// Luku 4.4: työkalukutsun kierros vaihe vaiheelta. Malli ei suorita mitään: se palauttaa työkalun nimen ja argumentit,
// ja sovellus suorittaa työkalun. Data on keksittyä esimerkkidataa.
type Actor = "Sovellus" | "Malli" | "Työkalu";
type Msg = { role: "user" | "assistant"; body: string };

const ASK: Msg = { role: "user", body: `"Missä tilaukseni 4521 on?"` };
const USE: Msg = { role: "assistant", body: `{ "type": "tool_use", "id": "toolu_1",\n  "name": "hae_tilaus", "input": { "tilausnumero": "4521" } }` };
const ok = { result: `{ "tila": "lähetetty", "arvio": "2–3 arkipäivää" }`, answer: `"Tilaus 4521 on lähetetty, ja sen pitäisi saapua 2–3 arkipäivässä."` };
const fail = { result: `"Tilausta 4521 ei löydy"`, answer: `"En löytänyt tilausta 4521. Voisitko tarkistaa numeron?"` };

export default function ToolCallStepper() {
  const [step, setStep] = useState(0), [error, setError] = useState(false);
  const r = error ? fail : ok;
  const RES: Msg = { role: "user", body: `{ "type": "tool_result", "tool_use_id": "toolu_1",${error ? `\n  "is_error": true,` : ""}\n  "content": ${JSON.stringify(r.result)} }` };
  const steps: { actor: Actor; text: string; msgs: Msg[]; stop?: string }[] = [
    { actor: "Sovellus", text: "Sovellus lähettää käyttäjän viestin ja työkalujen kuvaukset (tools) mallille.", msgs: [ASK] },
    { actor: "Malli", text: "Malli ei vastaa vielä käyttäjälle. Se pyytää työkalua ja lopettaa syyllä tool_use.", msgs: [ASK, USE], stop: "tool_use" },
    { actor: "Työkalu", text: error ? "Sovellus suorittaa hae_tilaus-funktion, ja se epäonnistuu. Virhe palautetaan tuloksena, ei jätetä pois." : "Sovellus tarkistaa argumentit ja suorittaa oman hae_tilaus-funktionsa.", msgs: [ASK, USE] },
    { actor: "Sovellus", text: "Sovellus lisää mallin viestin ja työkalun tuloksen historiaan ja kutsuu mallia uudelleen.", msgs: [ASK, USE, RES] },
    { actor: "Malli", text: error ? "Malli lukee virheen ja kysyy käyttäjältä tarkennusta. Silmukka päättyy syyllä end_turn." : "Malli muotoilee vastauksen tuloksen perusteella. Silmukka päättyy syyllä end_turn.", msgs: [ASK, USE, RES, { role: "assistant", body: r.answer }], stop: "end_turn" },
  ];
  const s = steps[step];
  return (
    <Demo title="Työkalukutsun kierros" note="Esimerkkidata on keksittyä">
      <ol className="demo-cols" style={{ listStyle: "none", padding: 0, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }} aria-label="Osapuolet">
        {(["Sovellus", "Malli", "Työkalu"] as Actor[]).map((a) => (
          <li key={a} className={`demo-card${s.actor === a ? " on" : ""}`} style={{ textAlign: "center", fontWeight: 700 }} aria-current={s.actor === a ? "step" : undefined}>{a}</li>
        ))}
      </ol>
      <p role="status" className="demo-status"><strong>Vaihe {step + 1}/{steps.length}:</strong> {s.text}{s.stop && <> <span className="demo-tag" style={{ color: "var(--gold)" }}>stop_reason: {s.stop}</span></>}</p>
      <p className="demo-note" style={{ marginTop: 10 }}>messages-taulukko tässä vaiheessa:</p>
      <ol style={{ listStyle: "none", padding: 0, margin: "6px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
        {s.msgs.map((m, i) => (
          <li key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span className="demo-tag" style={{ color: m.role === "user" ? "var(--holo)" : "var(--violet)", flex: "none", marginTop: 6 }}>{m.role}</span>
            <pre className="demo-pre" style={{ flex: 1, minWidth: 0 }} tabIndex={0} role="region" aria-label={`${m.role}-viesti ${i + 1}`}>{m.body}</pre>
          </li>
        ))}
      </ol>
      <div className="chip-row" style={{ marginTop: 14 }}>
        <button type="button" className="btn" disabled={step === 0} onClick={() => setStep(step - 1)}>Edellinen</button>
        <button type="button" className="btn btn-primary" disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>Seuraava vaihe</button>
        <button type="button" className="btn demo-toggle" aria-pressed={error} onClick={() => setError(!error)}>Työkalu epäonnistuu</button>
        <button type="button" className="btn" style={{ borderColor: "transparent" }} onClick={() => { setStep(0); setError(false); }}>Alusta</button>
      </div>
    </Demo>
  );
}
