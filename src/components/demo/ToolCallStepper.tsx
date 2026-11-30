import { useState } from "react";
import { Demo, type Lang } from "./kit";

// Luku 4.4: työkalukutsun kierros vaihe vaiheelta. Malli ei suorita mitään: se palauttaa työkalun nimen ja argumentit,
// ja sovellus suorittaa työkalun. Data on keksittyä esimerkkidataa.
type Actor = "app" | "model" | "tool";
type Msg = { role: "user" | "assistant"; body: string };

const DATA = {
  fi: {
    ask: `"Missä tilaukseni 4521 on?"`, use: `{ "type": "tool_use", "id": "toolu_1",\n  "name": "hae_tilaus", "input": { "tilausnumero": "4521" } }`,
    ok: { result: `{ "tila": "lähetetty", "arvio": "2–3 arkipäivää" }`, answer: `"Tilaus 4521 on lähetetty, ja sen pitäisi saapua 2–3 arkipäivässä."` },
    fail: { result: `"Tilausta 4521 ei löydy"`, answer: `"En löytänyt tilausta 4521. Voisitko tarkistaa numeron?"` },
    steps: ["Sovellus lähettää käyttäjän viestin ja työkalujen kuvaukset (tools) mallille.", "Malli ei vastaa vielä käyttäjälle. Se pyytää työkalua ja lopettaa syyllä tool_use.",
      "Sovellus suorittaa hae_tilaus-funktion, ja se epäonnistuu. Virhe palautetaan tuloksena, ei jätetä pois.", "Sovellus tarkistaa argumentit ja suorittaa oman hae_tilaus-funktionsa.",
      "Sovellus lisää mallin viestin ja työkalun tuloksen historiaan ja kutsuu mallia uudelleen.", "Malli lukee virheen ja kysyy käyttäjältä tarkennusta. Silmukka päättyy syyllä end_turn.", "Malli muotoilee vastauksen tuloksen perusteella. Silmukka päättyy syyllä end_turn."],
    actors: { app: "Sovellus", model: "Malli", tool: "Työkalu" }, title: "Työkalukutsun kierros", note: "Esimerkkidata on keksittyä", parties: "Osapuolet", phase: "Vaihe", msgs: "messages-taulukko tässä vaiheessa:", msg: "viesti",
    prev: "Edellinen", next: "Seuraava vaihe", fails: "Työkalu epäonnistuu", reset: "Alusta",
  },
  en: {
    ask: `"Where is my order 4521?"`, use: `{ "type": "tool_use", "id": "toolu_1",\n  "name": "get_order", "input": { "order_id": "4521" } }`,
    ok: { result: `{ "status": "shipped", "estimate": "2–3 working days" }`, answer: `"Order 4521 has shipped and should arrive in 2–3 working days."` },
    fail: { result: `"Order 4521 not found"`, answer: `"I couldn't find order 4521. Could you check the number?"` },
    steps: ["The application sends the user's message and the tool descriptions (tools) to the model.", "The model does not answer the user yet. It requests a tool and stops with the reason tool_use.",
      "The application runs the get_order function, and it fails. The error is returned as a result, not left out.", "The application checks the arguments and runs its own get_order function.",
      "The application adds the model's message and the tool result to the history and calls the model again.", "The model reads the error and asks the user for clarification. The loop ends with the reason end_turn.", "The model writes the answer from the result. The loop ends with the reason end_turn."],
    actors: { app: "Application", model: "Model", tool: "Tool" }, title: "A tool call round trip", note: "The example data is made up", parties: "Parties", phase: "Step", msgs: "The messages array at this step:", msg: "message",
    prev: "Previous", next: "Next step", fails: "Tool fails", reset: "Reset",
  },
};

export default function ToolCallStepper({ lang = "fi" }: { lang?: Lang }) {
  const L = DATA[lang];
  const ASK: Msg = { role: "user", body: L.ask }, USE: Msg = { role: "assistant", body: L.use };
  const [step, setStep] = useState(0), [error, setError] = useState(false);
  const r = error ? L.fail : L.ok;
  const RES: Msg = { role: "user", body: `{ "type": "tool_result", "tool_use_id": "toolu_1",${error ? `\n  "is_error": true,` : ""}\n  "content": ${JSON.stringify(r.result)} }` };
  const steps: { actor: Actor; text: string; msgs: Msg[]; stop?: string }[] = [
    { actor: "app", text: L.steps[0], msgs: [ASK] },
    { actor: "model", text: L.steps[1], msgs: [ASK, USE], stop: "tool_use" },
    { actor: "tool", text: error ? L.steps[2] : L.steps[3], msgs: [ASK, USE] },
    { actor: "app", text: L.steps[4], msgs: [ASK, USE, RES] },
    { actor: "model", text: error ? L.steps[5] : L.steps[6], msgs: [ASK, USE, RES, { role: "assistant", body: r.answer }], stop: "end_turn" },
  ];
  const s = steps[step];
  return (
    <Demo title={L.title} note={L.note} lang={lang}>
      <ol className="demo-cols" style={{ listStyle: "none", padding: 0, gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }} aria-label={L.parties}>
        {(["app", "model", "tool"] as Actor[]).map((a) => (
          <li key={a} className={`demo-card${s.actor === a ? " on" : ""}`} style={{ textAlign: "center", fontWeight: 700 }} aria-current={s.actor === a ? "step" : undefined}>{L.actors[a]}</li>
        ))}
      </ol>
      <p role="status" className="demo-status"><strong>{L.phase} {step + 1}/{steps.length}:</strong> {s.text}{s.stop && <> <span className="demo-tag" style={{ color: "var(--gold)" }}>stop_reason: {s.stop}</span></>}</p>
      <p className="demo-note" style={{ marginTop: 10 }}>{L.msgs}</p>
      <ol style={{ listStyle: "none", padding: 0, margin: "6px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
        {s.msgs.map((m, i) => (
          <li key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span className="demo-tag" style={{ color: m.role === "user" ? "var(--holo)" : "var(--violet)", flex: "none", marginTop: 6 }}>{m.role}</span>
            <pre className="demo-pre" style={{ flex: 1, minWidth: 0 }} tabIndex={0} role="region" aria-label={lang === "en" ? `${m.role} ${L.msg} ${i + 1}` : `${m.role}-${L.msg} ${i + 1}`}>{m.body}</pre>
          </li>
        ))}
      </ol>
      <div className="chip-row" style={{ marginTop: 14 }}>
        <button type="button" className="btn" disabled={step === 0} onClick={() => setStep(step - 1)}>{L.prev}</button>
        <button type="button" className="btn btn-primary" disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>{L.next}</button>
        <button type="button" className="btn demo-toggle" aria-pressed={error} onClick={() => setError(!error)}>{L.fails}</button>
        <button type="button" className="btn" style={{ borderColor: "transparent" }} onClick={() => { setStep(0); setError(false); }}>{L.reset}</button>
      </div>
    </Demo>
  );
}
