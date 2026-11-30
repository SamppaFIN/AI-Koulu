import { useState } from "react";
import { Choice, Demo, LineChart, Range, fmt, type Lang } from "./kit";
import { chain } from "../../lib/demos";

// Luku 15.6: P = pⁿ. Jos tarkistaja havaitsee jokaisen virheen ja askeleen saa yrittää r kertaa uudelleen,
// askel onnistuu todennäköisyydellä 1 − (1 − p)^(r + 1). Yksinkertaistus: virheet riippumattomia, tarkistaja täydellinen.
const N = Array.from({ length: 41 }, (_, i) => Math.max(1, i * 5));

export default function ChainReliability({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { pct } = fmt(lang);
  const [p, setP] = useState(0.95), [n, setN] = useState(50), [r, setR] = useState(1);
  const t = en
    ? { title: "Compounding errors in a long run", note: "Errors are assumed independent", p: "Step success p", n: "Steps n", r: "Retries after a check", x: "steps n", no: "No check: pⁿ", yes: `Check and ${r} ${r === 1 ? "retry" : "retries"}`,
        sum: `${n} steps: ${pct(chain(p, n), 1)} without a check, ${pct(chain(p, n, r), 1)} with a check.`, rest: "Try it: how high must p be for the red curve to reach the green level without a check?" }
    : { title: "Virheiden kertautuminen pitkässä ajossa", note: "Virheet oletetaan riippumattomiksi", p: "Askeleen onnistuminen p", n: "Askelia n", r: "Uusintoja tarkistuksen jälkeen", x: "askelia n", no: "Ilman tarkistusta: pⁿ", yes: `Tarkistus ja ${r} ${r === 1 ? "uusinta" : "uusintaa"}`,
        sum: `${n} askelta: ilman tarkistusta ${pct(chain(p, n), 1)}, tarkistuksen kanssa ${pct(chain(p, n, r), 1)}.`, rest: "Kokeile: kuinka korkeaksi p pitää nostaa, jotta punainen käyrä yltää ilman tarkistusta vihreän tasolle?" };
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Range label={t.p} value={p} min={0.8} max={0.995} step={0.005} onChange={setP} show={pct(p, 1)} />
        <Range label={t.n} value={n} min={5} max={200} step={5} onChange={setN} />
        <Choice label={t.r} value={r} onChange={setR} options={[{ value: 1, label: "1" }, { value: 2, label: "2" }]} />
      </div>
      <LineChart xMin={1} xMax={200} xLabel={t.x} marker={n} series={[
        { name: t.no, color: "var(--danger)", points: N.map((x) => [x, chain(p, x)]) },
        { name: t.yes, color: "var(--success)", points: N.map((x) => [x, chain(p, x, r)]), dash: true },
      ]} />
      <p role="status" className="demo-status">
        <strong>{t.sum}</strong>{" "}{t.rest}
      </p>
    </Demo>
  );
}
