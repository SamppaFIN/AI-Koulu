import { useState } from "react";
import { Choice, Demo, Num, Range, fmt, type Lang } from "./kit";
import { kvBytes } from "../../lib/demos";

// Luku 12.2: M_KV = 2 · L · H_kv · d_head · b · T. Oletuksena luvun esimerkkimalli (L = 64, H_kv = 8, d_head = 128, b = 2).
// Muistiraja on käyttäjän oma arvo, eikä mallin painoja lasketa mukaan.
const TOKENS = [1000, 4000, 8000, 32_000, 100_000, 200_000, 500_000, 1_000_000];

export default function KvCacheCalculator({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi } = fmt(lang);
  const [layers, setLayers] = useState(64), [kvHeads, setKvHeads] = useState(8), [bytes, setBytes] = useState(2);
  const [ti, setTi] = useState(4), [users, setUsers] = useState(1), [mem, setMem] = useState(80);
  const tokens = TOKENS[ti], per = kvBytes({ layers, kvHeads, headDim: 128, bytes, tokens: 1 });
  const seq = per * tokens, total = seq * users, gb = total / 1e9, fits = Math.floor((mem * 1e9) / seq);
  const t = en
    ? { title: "Size of the key–value cache", note: "d_head = 128; model weights are not included", L: "Layers L", H: "Key–value heads H_kv", mha: "64 (multi-head)", b: "Bytes per number b", T: "Tokens T", users: "Concurrent users", mem: "Memory for the cache, GB (your estimate)",
        sum: `${fi(per / 1024, 1)} KB per token, ${fi(seq / 1e9, 2)} GB per sequence, ${fi(gb, 1)} GB in total.`,
        fit: gb > mem ? `Does not fit: ${fi(mem, 0)} GB holds ${fi(fits, 0)} sequences of this length.` : `Fits: ${fi(mem, 0)} GB would hold ${fi(fits, 0)} sequences of this length.` }
    : { title: "Avain–arvo-välimuistin koko", note: "d_head = 128; mallin painot eivät ole mukana", L: "Kerroksia L", H: "Avain–arvo-päitä H_kv", mha: "64 (monipää)", b: "Tavua lukua kohden b", T: "Tokeneita T", users: "Samanaikaisia käyttäjiä", mem: "Muistia välimuistille, Gt (oma arvio)",
        sum: `${fi(per / 1024, 1)} kt tokenia kohden, ${fi(seq / 1e9, 2)} Gt sekvenssiä kohden, yhteensä ${fi(gb, 1)} Gt.`,
        fit: gb > mem ? `Ei mahdu: ${fi(mem, 0)} Gt:hen mahtuu ${fi(fits, 0)} tämän pituista sekvenssiä.` : `Mahtuu: ${fi(mem, 0)} Gt:hen mahtuisi ${fi(fits, 0)} tämän pituista sekvenssiä.` };
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Range label={t.L} value={layers} min={8} max={128} step={8} onChange={setLayers} />
        <Choice label={t.H} value={kvHeads} onChange={setKvHeads} options={[{ value: 64, label: t.mha }, { value: 8, label: "8 (GQA)" }, { value: 1, label: "1 (MQA)" }]} />
        <Choice label={t.b} value={bytes} onChange={setBytes} options={[{ value: 2, label: "2 (16 bit)" }, { value: 1, label: "1 (8 bit)" }]} />
        <Range label={t.T} value={ti} min={0} max={TOKENS.length - 1} onChange={setTi} show={fi(tokens, 0)} />
        <Range label={t.users} value={users} min={1} max={64} onChange={setUsers} />
        <Num label={t.mem} value={mem} min={1} step={1} onChange={setMem} />
      </div>
      <div aria-hidden="true" style={{ marginTop: 14, height: 28, borderRadius: 8, background: "var(--bg-deep)", border: "1px solid var(--line)", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${Math.min(100, (gb / mem) * 100)}%`, background: gb > mem ? "var(--danger)" : "var(--gold)" }} />
      </div>
      <p role="status" className="demo-status">
        <strong>{t.sum}</strong>{" "}{t.fit}
      </p>
    </Demo>
  );
}
