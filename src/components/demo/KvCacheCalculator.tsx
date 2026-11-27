import { useState } from "react";
import { Choice, Demo, Num, Range, fi } from "./kit";
import { kvBytes } from "../../lib/demos";

// Luku 12.2: M_KV = 2 · L · H_kv · d_head · b · T. Oletuksena luvun esimerkkimalli (L = 64, H_kv = 8, d_head = 128, b = 2).
// Muistiraja on käyttäjän oma arvo, eikä mallin painoja lasketa mukaan.
const TOKENS = [1000, 4000, 8000, 32_000, 100_000, 200_000, 500_000, 1_000_000];

export default function KvCacheCalculator() {
  const [layers, setLayers] = useState(64), [kvHeads, setKvHeads] = useState(8), [bytes, setBytes] = useState(2);
  const [ti, setTi] = useState(4), [users, setUsers] = useState(1), [mem, setMem] = useState(80);
  const tokens = TOKENS[ti], per = kvBytes({ layers, kvHeads, headDim: 128, bytes, tokens: 1 });
  const seq = per * tokens, total = seq * users, gb = total / 1e9, fits = Math.floor((mem * 1e9) / seq);
  return (
    <Demo title="Avain–arvo-välimuistin koko" note="d_head = 128; mallin painot eivät ole mukana">
      <div className="demo-controls">
        <Range label="Kerroksia L" value={layers} min={8} max={128} step={8} onChange={setLayers} />
        <Choice label="Avain–arvo-päitä H_kv" value={kvHeads} onChange={setKvHeads} options={[{ value: 64, label: "64 (monipää)" }, { value: 8, label: "8 (GQA)" }, { value: 1, label: "1 (MQA)" }]} />
        <Choice label="Tavua lukua kohden b" value={bytes} onChange={setBytes} options={[{ value: 2, label: "2 (16 bit)" }, { value: 1, label: "1 (8 bit)" }]} />
        <Range label="Tokeneita T" value={ti} min={0} max={TOKENS.length - 1} onChange={setTi} show={fi(tokens, 0)} />
        <Range label="Samanaikaisia käyttäjiä" value={users} min={1} max={64} onChange={setUsers} />
        <Num label="Muistia välimuistille, Gt (oma arvio)" value={mem} min={1} step={1} onChange={setMem} />
      </div>
      <div aria-hidden="true" style={{ marginTop: 14, height: 28, borderRadius: 8, background: "var(--bg-deep)", border: "1px solid var(--line)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${Math.min(100, (gb / mem) * 100)}%`, background: gb > mem ? "var(--danger)" : "var(--gold)" }} />
      </div>
      <p role="status" className="demo-status">
        <strong>{fi(per / 1024, 1)} kt tokenia kohden, {fi(seq / 1e9, 2)} Gt sekvenssiä kohden, yhteensä {fi(gb, 1)} Gt.</strong>{" "}
        {gb > mem ? `Ei mahdu: ${fi(mem, 0)} Gt:hen mahtuu ${fi(fits, 0)} tämän pituista sekvenssiä.` : `Mahtuu: ${fi(mem, 0)} Gt:hen mahtuisi ${fi(fits, 0)} tämän pituista sekvenssiä.`}
      </p>
    </Demo>
  );
}
