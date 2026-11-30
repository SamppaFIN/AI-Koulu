import { useState } from "react";
import { Demo, LineChart, Range, fmt, type Lang } from "./kit";
import { botLoop } from "../../lib/demos";

// Luku 16.3: kuinka monta viestiä yksi ihmisen viesti synnyttää, kun botit vastaavat toisilleen.
// Pahin tapaus: jokainen botti vastaa jokaiseen toisen viestiin, ja jokainen vastaus mainitsee seuraavan botin.
const ROUNDS = 8, HOPS = 3;

export default function BotLoopSimulator({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi } = fmt(lang);
  const [bots, setBots] = useState(3), [owner, setOwner] = useState(false), [mentionOnly, setMentionOnly] = useState(false), [hops, setHops] = useState(false);
  const run = botLoop({ bots, rounds: ROUNDS, owner, mentionOnly, hopLimit: hops ? HOPS : null });
  let sum = 0; const cum = run.perRound.map((c) => (sum += c));
  const yMax = Math.max(4, cum[cum.length - 1]);
  const stopped = run.perRound.findIndex((c) => c === 0) + 1;
  const t = en
    ? { title: "Bot loop", note: "Worst case: every reply mentions the next bot", bots: "Bots in the group", owner: "One owner replies to the human", mention: "Bots reply to a bot only when mentioned", hop: `Hop limit ${HOPS}`, group: "Loop breakers", x: "round", series: "Bot messages in total",
        last: `Messages in the last round, ${run.last.length}`, human: "replies to the human", thanks: (m: number) => `says thanks and mentions Bot ${m}`, bot: "Bot", hopW: "hop", more: (k: number) => `… and ${fi(k, 0)} more in the same round`,
        sum: `${fi(run.total, 0)} bot messages in ${ROUNDS} rounds.`, rest: stopped ? `The chain stopped in round ${stopped}; every message was one paid wake-up.` : `The chain keeps going: ${fi(run.perRound[ROUNDS - 1], 0)} messages in the last round, and each is a paid wake-up.` }
    : { title: "Bottisilmukka", note: "Pahin tapaus: jokainen vastaus mainitsee seuraavan botin", bots: "Botteja ryhmässä", owner: "Yksi omistaja vastaa ihmiselle", mention: "Botille vastataan vain maininnasta", hop: `Hyppyraja ${HOPS}`, group: "Silmukan katkaisijat", x: "kierros", series: "Bottien viestejä yhteensä",
        last: `Viimeisen kierroksen viestit, ${run.last.length} kpl`, human: "vastaa ihmiselle", thanks: (m: number) => `kiittää ja mainitsee Botin ${m}`, bot: "Botti", hopW: "hyppy", more: (k: number) => `… ja ${fi(k, 0)} muuta samalla kierroksella`,
        sum: `${ROUNDS} kierroksessa ${fi(run.total, 0)} bottien viestiä.`, rest: stopped ? `Ketju pysähtyi kierroksella ${stopped}; jokainen viesti oli yksi maksullinen herätys.` : `Ketju jatkuu yhä: viimeisellä kierroksella ${fi(run.perRound[ROUNDS - 1], 0)} viestiä, ja jokainen on maksullinen herätys.` };
  const toggles: [string, boolean, (v: boolean) => void][] = [[t.owner, owner, setOwner], [t.mention, mentionOnly, setMentionOnly], [t.hop, hops, setHops]];
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Range label={t.bots} value={bots} min={2} max={6} onChange={setBots} />
      </div>
      <div className="demo-choice" role="group" aria-label={t.group} style={{ marginTop: 10 }}>
        {toggles.map(([label, on, set]) => <button key={label} type="button" className="btn demo-toggle" aria-pressed={on} onClick={() => set(!on)}>{label}</button>)}
      </div>
      <LineChart xMin={1} xMax={ROUNDS} xLabel={t.x} yMax={yMax} yTicks={[0, Math.round(yMax / 2), yMax]} yFmt={(v) => fi(v, 0)}
        series={[{ name: t.series, color: stopped ? "var(--success)" : "var(--danger)", points: cum.map((v, i) => [i + 1, v]) }]} />
      <ol className="demo-legend" aria-label={t.last} style={{ flexDirection: "column", gap: 2 }}>
        {run.last.slice(0, 4).map((m, i) => <li key={i}>{t.bot} {m.from + 1} → {m.hops === 1 ? t.human : t.thanks(m.mention + 1)} ({t.hopW} {m.hops})</li>)}
        {run.last.length > 4 && <li>{t.more(run.last.length - 4)}</li>}
      </ol>
      <p role="status" className="demo-status">
        <strong>{t.sum}</strong>{" "}{t.rest}
      </p>
    </Demo>
  );
}
