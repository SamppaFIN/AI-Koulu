import { useState } from "react";
import { Choice, Demo, LineChart, Range, pct } from "./kit";
import { chain } from "../../lib/demos";

// Luku 15.6: P = pⁿ. Jos tarkistaja havaitsee jokaisen virheen ja askeleen saa yrittää r kertaa uudelleen,
// askel onnistuu todennäköisyydellä 1 − (1 − p)^(r + 1). Yksinkertaistus: virheet riippumattomia, tarkistaja täydellinen.
const N = Array.from({ length: 41 }, (_, i) => Math.max(1, i * 5));

export default function ChainReliability() {
  const [p, setP] = useState(0.95), [n, setN] = useState(50), [r, setR] = useState(1);
  return (
    <Demo title="Virheiden kertautuminen pitkässä ajossa" note="Virheet oletetaan riippumattomiksi">
      <div className="demo-controls">
        <Range label="Askeleen onnistuminen p" value={p} min={0.8} max={0.995} step={0.005} onChange={setP} show={pct(p, 1)} />
        <Range label="Askelia n" value={n} min={5} max={200} step={5} onChange={setN} />
        <Choice label="Uusintoja tarkistuksen jälkeen" value={r} onChange={setR} options={[{ value: 1, label: "1" }, { value: 2, label: "2" }]} />
      </div>
      <LineChart xMin={1} xMax={200} xLabel="askelia n" marker={n} series={[
        { name: "Ilman tarkistusta: pⁿ", color: "var(--danger)", points: N.map((x) => [x, chain(p, x)]) },
        { name: `Tarkistus ja ${r} ${r === 1 ? "uusinta" : "uusintaa"}`, color: "var(--success)", points: N.map((x) => [x, chain(p, x, r)]), dash: true },
      ]} />
      <p role="status" className="demo-status">
        <strong>{n} askelta: ilman tarkistusta {pct(chain(p, n), 1)}, tarkistuksen kanssa {pct(chain(p, n, r), 1)}.</strong>{" "}
        Kokeile: kuinka korkeaksi p pitää nostaa, jotta punainen käyrä yltää ilman tarkistusta vihreän tasolle?
      </p>
    </Demo>
  );
}
