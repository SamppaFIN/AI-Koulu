import { useState } from "react";
import { Choice, Demo, Range, fmt, type Lang } from "./kit";
import { histogram, retryTimes } from "../../lib/demos";

// Luku 13.6: asiakkaat kutsuvat samaan aikaan, palvelu on ylikuormittunut ja jokainen kutsu epäonnistuu.
// Ilman jitteriä uudelleenyritykset osuvat samoihin hetkiin; full jitter arpoo odotuksen väliltä 0 – min(yläraja, perus · 2^yritys).
const BIN = 20, UNTIL = 3200, RETRIES = 4, CAP = 10_000;
// Ensimmäiset kutsut (kaikki hetkellä 0) jätetään pois: ne ovat samat molemmissa tavoissa.
const retriesOnly = (t: number[]) => t.filter((x) => x > 0);

export default function BackoffSimulator({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi } = fmt(lang);
  const [jitter, setJitter] = useState(false), [clients, setClients] = useState(100), [base, setBase] = useState(100), [seed, setSeed] = useState(1);
  const opts = { clients, retries: RETRIES, base, cap: CAP, seed };
  const h = histogram(retriesOnly(retryTimes({ ...opts, jitter })), BIN, UNTIL);
  const peak = (j: boolean) => Math.max(...histogram(retriesOnly(retryTimes({ ...opts, jitter: j })), BIN, UNTIL));
  const max = Math.max(...h, 1), W = 320, H = 150, bw = (W - 20) / h.length;
  const t = en
    ? { title: "Retries and jitter", note: `${RETRIES} retries, ${BIN} ms bins`, wait: "Wait", exp: "Exponential", clients: "Clients", base: "Base delay", reroll: "Draw again",
        sum: `Peak load: ${peak(jitter)} retries in the same ${BIN} ms bin.`, rest: jitter ? `Without jitter the same number would be ${peak(false)}. The number of calls does not change, only their timing.` : "Every wave hits the service at the same moment, just as it is trying to recover.", first: "The first calls at time 0 are not in the chart." }
    : { title: "Uudelleenyritykset ja jitter", note: `${RETRIES} uudelleenyritystä, ${BIN} ms:n jaksot`, wait: "Odotus", exp: "Eksponentiaalinen", clients: "Asiakkaita", base: "Perusviive", reroll: "Arvo uudelleen",
        sum: `Suurin kuorma: ${peak(jitter)} uudelleenyritystä samassa ${BIN} ms:n jaksossa.`, rest: jitter ? `Ilman jitteriä sama luku olisi ${peak(false)}. Kutsujen määrä ei muutu, vain niiden ajoitus.` : "Jokainen aalto osuu palveluun samalla hetkellä, juuri kun se yrittää toipua.", first: "Ensimmäiset kutsut hetkellä 0 eivät ole kaaviossa." };
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Choice label={t.wait} value={jitter ? "j" : "e"} onChange={(v) => setJitter(v === "j")} options={[{ value: "e", label: t.exp }, { value: "j", label: "Full jitter" }]} />
        <Range label={t.clients} value={clients} min={10} max={200} step={10} onChange={setClients} />
        <Range label={t.base} value={base} min={50} max={300} step={50} onChange={setBase} show={`${base} ms`} />
      </div>
      <svg className="demo-chart" viewBox={`0 0 ${W} ${H + 20}`} aria-hidden="true">
        {h.map((c, i) => <rect key={i} x={10 + i * bw} y={10 + H - (c / max) * H} width={Math.max(1, bw - 0.3)} height={(c / max) * H} fill={jitter ? "var(--success)" : "var(--danger)"} />)}
        <line x1="10" x2={W - 10} y1={H + 10} y2={H + 10} stroke="var(--line)" />
        <text x="10" y={H + 20} fontSize="10" fill="var(--muted)">0 ms</text>
        <text x={W - 10} y={H + 20} fontSize="10" fill="var(--muted)" textAnchor="end">{fi(UNTIL, 0)} ms</text>
      </svg>
      <p role="status" className="demo-status">
        <strong>{t.sum}</strong>{" "}{t.rest} {t.first}
      </p>
      {jitter && <div className="chip-row" style={{ marginTop: 10 }}><button type="button" className="btn" onClick={() => setSeed(seed + 1)}>{t.reroll}</button></div>}
    </Demo>
  );
}
