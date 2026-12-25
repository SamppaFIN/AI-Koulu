import { useState } from "react";
import { Choice, Demo, LineChart, Range, fmt, type Lang } from "./kit";
import { canary, canarySeen } from "../../lib/demos";

// Luku 18.6: kuinka nopeasti otos paljastaa uuden virhetyypin, ja montako väärää vastausta ehtii käyttäjille.
// Yksinkertaistus: arvioija tunnistaa jokaisen virheen, ja otos arvioidaan kerran päivässä.
const DAYS = Array.from({ length: 15 }, (_, i) => i);
const SHARES = [0.01, 0.05, 0.25];

export default function CanaryRelease({ lang = "fi" }: { lang?: Lang }) {
  const { n, pct } = fmt(lang);
  const [share, setShare] = useState(0.05), [graded, setGraded] = useState(0.2), [fail, setFail] = useState(0.01), [calls, setCalls] = useState(10000);
  const part = canary({ calls, share, graded, fail }), all = canary({ calls, share: 1, graded, fail });
  const t = lang === "en"
    ? { title: "Canary release", note: "The curve is the probability that the sample has revealed the error. The grader recognises every error, and the sample is graded once a day.", share: "Canary's share of traffic", graded: "Share of answers graded", fail: "Share of errors in the new version", calls: "Calls per day",
        x: "days since release", canary: `Canary ${pct(share)}`, all: "Everyone at once",
        sum: `Canary ${pct(share)}: the error is found with 95% confidence in ${n(part.days)} ${part.days === 1 ? "day" : "days"}, and by then about ${n(part.bad, 0)} answers are wrong.`,
        rest: `Everyone at once: ${n(all.days)} ${all.days === 1 ? "day" : "days"} and about ${n(all.bad, 0)} wrong answers.` }
    : { title: "Kanarijulkaisu", note: "Käyrä on todennäköisyys, että otos on paljastanut virheen. Arvioija tunnistaa jokaisen virheen, ja otos arvioidaan kerran päivässä.", share: "Kanarin osuus liikenteestä", graded: "Arvioitavien vastausten osuus", fail: "Virheiden osuus uudessa versiossa", calls: "Kutsuja päivässä",
        x: "päiviä julkaisusta", canary: `Kanari ${pct(share)}`, all: "Kaikille kerralla",
        sum: `Kanari ${pct(share)}: virhe löytyy 95 %:n varmuudella ${n(part.days)} päivässä, ja siihen mennessä noin ${n(part.bad, 0)} vastausta on virheellisiä.`,
        rest: `Kaikille kerralla: ${n(all.days)} ${all.days === 1 ? "päivä" : "päivää"} ja noin ${n(all.bad, 0)} virheellistä vastausta.` };
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Choice label={t.share} value={share} onChange={setShare} options={SHARES.map((s) => ({ value: s, label: pct(s) }))} />
        <Range label={t.graded} value={graded} min={0.05} max={1} step={0.05} onChange={setGraded} show={pct(graded)} />
        <Range label={t.fail} value={fail} min={0.005} max={0.1} step={0.005} onChange={setFail} show={pct(fail, 1)} />
        <Range label={t.calls} value={calls} min={1000} max={50000} step={1000} onChange={setCalls} />
      </div>
      <LineChart xMax={14} xLabel={t.x} marker={part.days <= 14 ? part.days : undefined} series={[
        { name: t.canary, color: "var(--success)", points: DAYS.map((d) => [d, canarySeen({ calls, share, graded, fail }, d)]) },
        { name: t.all, color: "var(--danger)", points: DAYS.map((d) => [d, canarySeen({ calls, share: 1, graded, fail }, d)]), dash: true },
      ]} />
      <p role="status" className="demo-status"><strong>{t.sum}</strong>{" "}{t.rest}</p>
    </Demo>
  );
}
