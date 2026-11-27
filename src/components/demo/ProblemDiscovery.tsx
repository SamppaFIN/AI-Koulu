import { useState } from "react";
import { Demo, LineChart, Range, fi, pct } from "./kit";
import { discovered } from "../../lib/demos";

// UI/UX luku 1.4: löydetyt / kaikki = 1 − (1 − L)ⁿ. Oletuksena Nielsenin keskiarvo L = 31 %.
const N = Array.from({ length: 20 }, (_, i) => i + 1);

export default function ProblemDiscovery() {
  const [l, setL] = useState(0.31), [n, setN] = useState(5);
  const now = discovered(l, n), next = discovered(l, n + 1) - now;
  return (
    <Demo title="Kuinka monta testikäyttäjää?" note="Malli olettaa käyttäjät samanlaisiksi">
      <div className="demo-controls">
        <Range label="Yhden käyttäjän löytämä osuus L" value={l} min={0.05} max={0.6} step={0.01} onChange={setL} show={pct(l)} />
        <Range label="Testikäyttäjiä n" value={n} min={1} max={20} onChange={setN} />
      </div>
      <LineChart xMin={1} xMax={20} xLabel="testikäyttäjiä n" marker={n} series={[{ name: "Löydetyt ongelmat", color: "var(--gold)", points: N.map((x) => [x, discovered(l, x)]) }]} />
      <p role="status" className="demo-status">
        <strong>{n} {n === 1 ? "käyttäjä löytää" : "käyttäjää löytää"} {pct(now)} ongelmista.</strong>{" "}
        Seuraava käyttäjä lisää enää {fi(next * 100, 1)} prosenttiyksikköä. Korjaa löydetyt ja testaa uusi versio, niin seuraava kierros löytää uusia ongelmia.
      </p>
    </Demo>
  );
}
