import { useState } from "react";
import { Demo, LineChart, Range, fmt, type Lang } from "./kit";
import { discovered } from "../../lib/demos";

// UI/UX luku 1.4: löydetyt / kaikki = 1 − (1 − L)ⁿ. Oletuksena Nielsenin keskiarvo L = 31 %.
const N = Array.from({ length: 20 }, (_, i) => i + 1);

export default function ProblemDiscovery({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi, pct } = fmt(lang);
  const [l, setL] = useState(0.31), [n, setN] = useState(5);
  const now = discovered(l, n), next = discovered(l, n + 1) - now;
  const t = en
    ? { title: "How many test users?", note: "The model assumes the users are alike", l: "Share found by one user L", n: "Test users n", x: "test users n", found: "Problems found",
        sum: `${n} ${n === 1 ? "user finds" : "users find"} ${pct(now)} of the problems.`, rest: `The next user adds only ${fi(next * 100, 1)} percentage points. Fix what you found and test the new version, and the next round finds new problems.` }
    : { title: "Kuinka monta testikäyttäjää?", note: "Malli olettaa käyttäjät samanlaisiksi", l: "Yhden käyttäjän löytämä osuus L", n: "Testikäyttäjiä n", x: "testikäyttäjiä n", found: "Löydetyt ongelmat",
        sum: `${n} ${n === 1 ? "käyttäjä löytää" : "käyttäjää löytää"} ${pct(now)} ongelmista.`, rest: `Seuraava käyttäjä lisää enää ${fi(next * 100, 1)} prosenttiyksikköä. Korjaa löydetyt ja testaa uusi versio, niin seuraava kierros löytää uusia ongelmia.` };
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Range label={t.l} value={l} min={0.05} max={0.6} step={0.01} onChange={setL} show={pct(l)} />
        <Range label={t.n} value={n} min={1} max={20} onChange={setN} />
      </div>
      <LineChart xMin={1} xMax={20} xLabel={t.x} marker={n} series={[{ name: t.found, color: "var(--gold)", points: N.map((x) => [x, discovered(l, x)]) }]} />
      <p role="status" className="demo-status">
        <strong>{t.sum}</strong>{" "}{t.rest}
      </p>
    </Demo>
  );
}
