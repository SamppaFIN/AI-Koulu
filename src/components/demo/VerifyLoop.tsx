import { useState } from "react";
import { Choice, Demo } from "./kit";

// Luku 10.6: tarkistus, joka palauttaa tuloksen läpi tai hylätty, antaa agentin sulkea silmukan itse.
// Käsikirjoitettu esimerkki: sama tehtävä ilman tarkistusta ja tarkistuksen kanssa. Ei kutsu mallia.
type Step = { who: "Agentti" | "Testit"; text: string; tests?: [number, number] };

const BASE: Step[] = [
  { who: "Agentti", text: "Lukee tehtävän: summa() pyöristää väärin, ja yksi testi on hylätty." },
  { who: "Agentti", text: "Muokkaa summa()-funktiota: pyöristys kahteen desimaaliin." },
];
const NO_CHECK: Step[] = [...BASE, { who: "Agentti", text: "Raportoi: ”Korjattu, kaiken pitäisi toimia.”" }];
const CHECK: Step[] = [...BASE,
  { who: "Testit", text: "npm test: negatiivisten lukujen testi hajosi muutoksessa.", tests: [2, 3] },
  { who: "Agentti", text: "Lukee virheilmoituksen ja korjaa pyöristyksen negatiivisille luvuille." },
  { who: "Testit", text: "npm test: kaikki testit läpi.", tests: [3, 3] },
  { who: "Agentti", text: "Raportoi valmiiksi ja liittää ajetun komennon ja sen tulosteen." },
];

export default function VerifyLoop() {
  const [mode, setMode] = useState<"no" | "yes">("no"), [i, setI] = useState(0);
  const steps = mode === "no" ? NO_CHECK : CHECK, done = i === steps.length - 1;
  const status = !done ? `Askel ${i + 1}/${steps.length}.`
    : mode === "no" ? "Agentti sanoi valmis, mutta todellisuudessa 2/3 testiä on läpi: korjaus rikkoi negatiiviset luvut. Kukaan ei ajanut testejä, joten virhe löytyy vasta tuotannosta."
    : "Valmis on nyt todennettu: 3/3 testiä läpi. Agentti löysi itse rikkomansa testin, koska tarkistus kertoi sen.";
  return (
    <Demo title="Tarkistussilmukka" note="Käsikirjoitettu esimerkki">
      <div className="demo-controls">
        <Choice label="Agentin ympäristö" value={mode} onChange={(v) => { setMode(v); setI(0); }} options={[{ value: "no", label: "Ilman tarkistusta" }, { value: "yes", label: "Testit käytössä" }]} />
      </div>
      <ol style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
        {steps.slice(0, i + 1).map((s, j) => (
          <li key={j} className={`demo-card${j === i ? " on" : ""}`} style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
            <span className="demo-tag" style={{ color: s.who === "Testit" ? "var(--holo)" : "var(--violet)" }}>{s.who}</span>
            <span style={{ flex: 1, minWidth: 180 }}>{s.text}</span>
            {s.tests && <span className={`demo-tag ${s.tests[0] === s.tests[1] ? "demo-ok" : "demo-bad"}`}>{s.tests[0]}/{s.tests[1]} läpi</span>}
          </li>
        ))}
      </ol>
      <p role="status" className="demo-status">
        {done && <span className={`demo-tag ${mode === "yes" ? "demo-ok" : "demo-bad"}`} style={{ marginRight: 8 }}>{mode === "yes" ? "todennettu" : "ei todennettu"}</span>}
        {status}
      </p>
      <div className="chip-row" style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-primary" disabled={done} onClick={() => setI(i + 1)}>Seuraava askel</button>
        <button type="button" className="btn" style={{ borderColor: "transparent" }} onClick={() => setI(0)}>Alusta</button>
      </div>
    </Demo>
  );
}
