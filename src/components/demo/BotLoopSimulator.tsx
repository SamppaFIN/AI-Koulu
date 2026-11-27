import { useState } from "react";
import { Demo, LineChart, Range, fi } from "./kit";
import { botLoop } from "../../lib/demos";

// Luku 16.3: kuinka monta viestiä yksi ihmisen viesti synnyttää, kun botit vastaavat toisilleen.
// Pahin tapaus: jokainen botti vastaa jokaiseen toisen viestiin, ja jokainen vastaus mainitsee seuraavan botin.
const ROUNDS = 8, HOPS = 3;

export default function BotLoopSimulator() {
  const [bots, setBots] = useState(3), [owner, setOwner] = useState(false), [mentionOnly, setMentionOnly] = useState(false), [hops, setHops] = useState(false);
  const run = botLoop({ bots, rounds: ROUNDS, owner, mentionOnly, hopLimit: hops ? HOPS : null });
  let sum = 0; const cum = run.perRound.map((c) => (sum += c));
  const yMax = Math.max(4, cum[cum.length - 1]);
  const stopped = run.perRound.findIndex((c) => c === 0) + 1;
  const toggles: [string, boolean, (v: boolean) => void][] = [["Yksi omistaja vastaa ihmiselle", owner, setOwner], ["Botille vastataan vain maininnasta", mentionOnly, setMentionOnly], [`Hyppyraja ${HOPS}`, hops, setHops]];
  return (
    <Demo title="Bottisilmukka" note="Pahin tapaus: jokainen vastaus mainitsee seuraavan botin">
      <div className="demo-controls">
        <Range label="Botteja ryhmässä" value={bots} min={2} max={6} onChange={setBots} />
      </div>
      <div className="demo-choice" role="group" aria-label="Silmukan katkaisijat" style={{ marginTop: 10 }}>
        {toggles.map(([label, on, set]) => <button key={label} type="button" className="btn demo-toggle" aria-pressed={on} onClick={() => set(!on)}>{label}</button>)}
      </div>
      <LineChart xMin={1} xMax={ROUNDS} xLabel="kierros" yMax={yMax} yTicks={[0, Math.round(yMax / 2), yMax]} yFmt={(v) => fi(v, 0)}
        series={[{ name: "Bottien viestejä yhteensä", color: stopped ? "var(--success)" : "var(--danger)", points: cum.map((v, i) => [i + 1, v]) }]} />
      <ol className="demo-legend" aria-label={`Viimeisen kierroksen viestit, ${run.last.length} kpl`} style={{ flexDirection: "column", gap: 2 }}>
        {run.last.slice(0, 4).map((m, i) => <li key={i}>Botti {m.from + 1} → {m.hops === 1 ? "vastaa ihmiselle" : `kiittää ja mainitsee Botin ${m.mention + 1}`} (hyppy {m.hops})</li>)}
        {run.last.length > 4 && <li>… ja {fi(run.last.length - 4, 0)} muuta samalla kierroksella</li>}
      </ol>
      <p role="status" className="demo-status">
        <strong>{ROUNDS} kierroksessa {fi(run.total, 0)} bottien viestiä.</strong>{" "}
        {stopped ? `Ketju pysähtyi kierroksella ${stopped}; jokainen viesti oli yksi maksullinen herätys.` : `Ketju jatkuu yhä: viimeisellä kierroksella ${fi(run.perRound[ROUNDS - 1], 0)} viestiä, ja jokainen on maksullinen herätys.`}
      </p>
    </Demo>
  );
}
