import { useState } from "react";
import { Choice, Demo, type Lang } from "./kit";

// Luku 10.6: tarkistus, joka palauttaa tuloksen läpi tai hylätty, antaa agentin sulkea silmukan itse.
// Käsikirjoitettu esimerkki: sama tehtävä ilman tarkistusta ja tarkistuksen kanssa. Ei kutsu mallia.
type Step = { who: "agent" | "tests"; text: string; tests?: [number, number] };

const STEPS = {
  fi: {
    base: ["Lukee tehtävän: summa() pyöristää väärin, ja yksi testi on hylätty.", "Muokkaa summa()-funktiota: pyöristys kahteen desimaaliin."],
    report: "Raportoi: ”Korjattu, kaiken pitäisi toimia.”",
    check: ["npm test: negatiivisten lukujen testi hajosi muutoksessa.", "Lukee virheilmoituksen ja korjaa pyöristyksen negatiivisille luvuille.", "npm test: kaikki testit läpi.", "Raportoi valmiiksi ja liittää ajetun komennon ja sen tulosteen."],
  },
  en: {
    base: ["Reads the task: sum() rounds incorrectly, and one test fails.", "Edits the sum() function: rounding to two decimals."],
    report: "Reports: “Fixed, everything should work.”",
    check: ["npm test: the negative-number test broke with the change.", "Reads the error message and fixes rounding for negative numbers.", "npm test: all tests pass.", "Reports done and attaches the command it ran and its output."],
  },
};
const build = (lang: Lang) => {
  const s = STEPS[lang], base: Step[] = s.base.map((text) => ({ who: "agent", text }));
  return {
    no: [...base, { who: "agent", text: s.report }] as Step[],
    yes: [...base, { who: "tests", text: s.check[0], tests: [2, 3] }, { who: "agent", text: s.check[1] }, { who: "tests", text: s.check[2], tests: [3, 3] }, { who: "agent", text: s.check[3] }] as Step[],
  };
};

export default function VerifyLoop({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en";
  const [mode, setMode] = useState<"no" | "yes">("no"), [i, setI] = useState(0);
  const steps = build(lang)[mode], done = i === steps.length - 1;
  const t = en
    ? { step: `Step ${i + 1}/${steps.length}.`, no: "The agent said done, but in reality 2/3 tests pass: the fix broke negative numbers. Nobody ran the tests, so the bug is found only in production.", yes: "Done is now verified: 3/3 tests pass. The agent found the test it broke by itself, because the check told it.",
        title: "Verification loop", note: "Scripted example", env: "Agent's environment", noL: "No checks", yesL: "Tests enabled", who: { agent: "Agent", tests: "Tests" }, pass: "pass", ok: "verified", bad: "not verified", next: "Next step", reset: "Reset" }
    : { step: `Askel ${i + 1}/${steps.length}.`, no: "Agentti sanoi valmis, mutta todellisuudessa 2/3 testiä on läpi: korjaus rikkoi negatiiviset luvut. Kukaan ei ajanut testejä, joten virhe löytyy vasta tuotannosta.", yes: "Valmis on nyt todennettu: 3/3 testiä läpi. Agentti löysi itse rikkomansa testin, koska tarkistus kertoi sen.",
        title: "Tarkistussilmukka", note: "Käsikirjoitettu esimerkki", env: "Agentin ympäristö", noL: "Ilman tarkistusta", yesL: "Testit käytössä", who: { agent: "Agentti", tests: "Testit" }, pass: "läpi", ok: "todennettu", bad: "ei todennettu", next: "Seuraava askel", reset: "Alusta" };
  const status = !done ? t.step : mode === "no" ? t.no : t.yes;
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Choice label={t.env} value={mode} onChange={(v) => { setMode(v); setI(0); }} options={[{ value: "no", label: t.noL }, { value: "yes", label: t.yesL }]} />
      </div>
      <ol style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
        {steps.slice(0, i + 1).map((s, j) => (
          <li key={j} className={`demo-card${j === i ? " on" : ""}`} style={{ display: "flex", gap: 10, alignItems: "baseline", flexWrap: "wrap" }}>
            <span className="demo-tag" style={{ color: s.who === "tests" ? "var(--holo)" : "var(--violet)" }}>{t.who[s.who]}</span>
            <span style={{ flex: 1, minWidth: 180 }}>{s.text}</span>
            {s.tests && <span className={`demo-tag ${s.tests[0] === s.tests[1] ? "demo-ok" : "demo-bad"}`}>{s.tests[0]}/{s.tests[1]} {t.pass}</span>}
          </li>
        ))}
      </ol>
      <p role="status" className="demo-status">
        {done && <span className={`demo-tag ${mode === "yes" ? "demo-ok" : "demo-bad"}`} style={{ marginRight: 8 }}>{mode === "yes" ? t.ok : t.bad}</span>}
        {status}
      </p>
      <div className="chip-row" style={{ marginTop: 12 }}>
        <button type="button" className="btn btn-primary" disabled={done} onClick={() => setI(i + 1)}>{t.next}</button>
        <button type="button" className="btn" style={{ borderColor: "transparent" }} onClick={() => setI(0)}>{t.reset}</button>
      </div>
    </Demo>
  );
}
