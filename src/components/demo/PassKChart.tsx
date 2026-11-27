import { useState } from "react";
import { Demo, LineChart, Range, fi, pct } from "./kit";
import { passAtK, passHatK, stdErr } from "../../lib/demos";

// Luku 11.4–11.5: pass@k = 1 − (1 − p)^k ja pass^k = p^k riippumattomilla yrityksillä; SE = √(p(1 − p) / n).
const K = Array.from({ length: 10 }, (_, i) => i + 1);

export default function PassKChart() {
  const [p, setP] = useState(0.75), [k, setK] = useState(3), [n, setN] = useState(50);
  const se = stdErr(p, n), ci = 1.96 * se;
  return (
    <Demo title="pass@k ja pass^k" note="Yritykset oletetaan riippumattomiksi">
      <div className="demo-controls">
        <Range label="Yhden yrityksen onnistuminen p" value={p} min={0.05} max={0.99} step={0.01} onChange={setP} show={pct(p)} />
        <Range label="Yrityksiä k" value={k} min={1} max={10} onChange={setK} />
      </div>
      <LineChart xMin={1} xMax={10} xLabel="yrityksiä k" marker={k} series={[
        { name: "pass@k: ainakin yksi onnistuu", color: "var(--holo)", points: K.map((x) => [x, passAtK(p, x)]) },
        { name: "pass^k: kaikki onnistuvat", color: "var(--gold)", points: K.map((x) => [x, passHatK(p, x)]), dash: true },
      ]} />
      <p role="status" className="demo-status">
        <strong>p = {pct(p)}, k = {k}: pass@k = {pct(passAtK(p, k), 1)}, pass^k = {pct(passHatK(p, k), 1)}.</strong>{" "}
        Sama agentti näyttää erinomaiselta tai heikolta sen mukaan, kumpi luku vastaa käyttötapaa.
      </p>
      <details style={{ marginTop: 12 }}>
        <summary>Kuinka tarkka mittaus on? (otoskoko)</summary>
        <div className="demo-controls">
          <Range label="Tehtäviä n" value={n} min={10} max={500} step={10} onChange={setN} />
        </div>
        <div aria-hidden="true" style={{ position: "relative", height: 28, marginTop: 12, borderRadius: 8, background: "var(--bg-deep)", border: "1px solid var(--line)" }}>
          <span style={{ position: "absolute", top: 4, bottom: 4, left: `${Math.max(0, p - ci) * 100}%`, width: `${(Math.min(1, p + ci) - Math.max(0, p - ci)) * 100}%`, background: "oklch(0.84 0.11 200 / 0.35)", borderRadius: 6 }} />
          <span style={{ position: "absolute", top: 0, bottom: 0, left: `calc(${p * 100}% - 1px)`, width: 2, background: "var(--gold)" }} />
        </div>
        <p className="demo-status">Läpäisyosuus {pct(p)} ± {fi(ci * 100, 1)} prosenttiyksikköä (noin 95 %:n väli, SE = {fi(se, 3)}). Tätä pienempää eroa kahden version välillä ei voi erottaa kohinasta.</p>
      </details>
    </Demo>
  );
}
