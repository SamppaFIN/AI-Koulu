import { useId, useState } from "react";

// Kontekstidemo: yhden mallikutsun syöte palasina. Näyttää, miten historia kasvattaa syötettä,
// mitä kompaktointi tekee ja mikä osa etuliitteestä voidaan lukea välimuistista.
// Osuudet ovat havainnollistus, eivät mittaus.

const SYS = 10, TOOLS = 12, TURN = 8, SUM = 6, MSG = 4;
const GOLD = "oklch(0.82 0.13 85)", GOLD2 = "oklch(0.88 0.08 85)", MUTED = "oklch(0.80 0.035 85)", VIOLET = "oklch(0.80 0.10 300)", HOLO = "oklch(0.84 0.11 200)";

type Seg = { key: string; label: string; short: string; w: number; c: string; cached: boolean };

const TEXT = {
  fi: { sys: ["Järjestelmäkehote", "Ohje"], tools: ["Työkalujen kuvaukset", "Työkalut"], sum: ["Tiivistelmä vanhasta historiasta", "Tiiv."], turn: "Vuoro", msg: "Uusi viesti",
    full: "Ikkuna on täynnä. Kompaktoi historia tai aloita uusi keskustelu.", prefix: "Järjestelmäkehote muuttui, joten etuliite eroaa heti alusta. Välimuisti ei osu mihinkään.",
    compacted: "Historia korvattiin tiivistelmällä. Vain järjestelmäkehote ja työkalut ovat ennallaan ja osuvat välimuistiin.", off: "Välimuisti on pois, joten koko syöte käsitellään joka kutsulla.",
    filling: "Ikkuna täyttyy. Kompaktointi kannattaa pian.", hit: "Edellisen kutsun etuliite luetaan välimuistista. Vain uusin vuoro ja uusi viesti käsitellään.",
    title: "Kontekstidemo", note: "Osuudet ovat havainnollistus, eivät mittaus", limit: "ikkunan raja 100 %", zero: "0 %", p: (x: number) => `${x} %`,
    used: (u: number, c: number) => `Syöte ${u} % ikkunasta, josta välimuistista ${c} %.`, hist: (n: number) => `Keskusteluhistoria, ${n} ${n === 1 ? "vuoro" : "vuoroa"}`, fromCache: " · välimuistista",
    add: "Lisää keskusteluvuoro", compact: "Kompaktoi historia", change: "Muuta järjestelmäkehotetta", cache: (on: boolean) => `Välimuisti: ${on ? "päällä" : "pois"}`, reset: "Aloita alusta" },
  en: { sys: ["System prompt", "Prompt"], tools: ["Tool descriptions", "Tools"], sum: ["Summary of the old history", "Sum."], turn: "Turn", msg: "New message",
    full: "The window is full. Compact the history or start a new conversation.", prefix: "The system prompt changed, so the prefix differs from the very start. The cache hits nothing.",
    compacted: "The history was replaced with a summary. Only the system prompt and the tools are unchanged and hit the cache.", off: "The cache is off, so the whole input is processed on every call.",
    filling: "The window is filling up. Compaction will soon be worth it.", hit: "The previous call's prefix is read from the cache. Only the latest turn and the new message are processed.",
    title: "Context demo", note: "The shares are an illustration, not a measurement", limit: "window limit 100%", zero: "0%", p: (x: number) => `${x}%`,
    used: (u: number, c: number) => `Input ${u}% of the window, of which ${c}% from the cache.`, hist: (n: number) => `Conversation history, ${n} ${n === 1 ? "turn" : "turns"}`, fromCache: " · from cache",
    add: "Add a conversation turn", compact: "Compact the history", change: "Change system prompt", cache: (on: boolean) => `Cache: ${on ? "on" : "off"}`, reset: "Start over" },
};

export default function ContextDemo({ lang = "fi" }: { lang?: "fi" | "en" }) {
  const L = TEXT[lang], hid = useId();
  const [turns, setTurns] = useState(3);
  const [summary, setSummary] = useState(false);
  const [cache, setCache] = useState(true);
  const [event, setEvent] = useState<"none" | "compacted" | "prefix">("none");

  const used = SYS + TOOLS + (summary ? SUM : 0) + turns * TURN + MSG;
  const full = used + TURN > 100;
  // Välimuistiin osuu se etuliite, joka on sama kuin edellisessä kutsussa
  const hit = (i: number) => {
    if (!cache || event === "prefix") return false;
    if (event === "compacted") return i < 2;
    return i < 2 + (summary ? 1 : 0) + Math.max(0, turns - 1);
  };
  const raw: Omit<Seg, "cached">[] = [
    { key: "sys", label: L.sys[0], short: L.sys[1], w: SYS, c: GOLD },
    { key: "tools", label: L.tools[0], short: L.tools[1], w: TOOLS, c: GOLD2 },
    ...(summary ? [{ key: "sum", label: L.sum[0], short: L.sum[1], w: SUM, c: VIOLET }] : []),
    ...Array.from({ length: turns }, (_, i) => ({ key: `t${i}`, label: `${L.turn} ${i + 1}`, short: String(i + 1), w: TURN, c: MUTED })),
    { key: "msg", label: L.msg, short: "", w: MSG, c: HOLO },
  ];
  const segs: Seg[] = raw.map((s, i) => ({ ...s, cached: hit(i) }));
  const cached = segs.filter((s) => s.cached).reduce((a, s) => a + s.w, 0);

  const status = full ? L.full : event === "prefix" ? L.prefix : event === "compacted" ? L.compacted : !cache ? L.off : used > 80 ? L.filling : L.hit;

  const btn = { minHeight: 44 } as const;
  return (
    <div className="demo" aria-labelledby={hid} lang={lang}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
        <h3 id={hid}>{L.title}</h3>
        <p className="demo-note">{L.note}</p>
      </div>
      <div aria-hidden="true" style={{ marginTop: 12, height: 64, borderRadius: 10, border: "2px solid var(--text)", background: "var(--bg-deep)", display: "flex", gap: 2, padding: 4, overflow: "hidden" }}>
        {segs.map((s) => (
          <div key={s.key} style={{ flex: `0 0 ${s.w}%`, borderRadius: 6, background: s.c, outline: s.cached ? "2px dashed var(--on-gold)" : "none", outlineOffset: -5,
            color: "var(--on-gold)", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>{s.short}</div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted)", marginTop: 4 }}><span>{L.zero}</span><span>{L.limit}</span></div>
      <p role="status" style={{ marginTop: 12 }}><strong>{L.used(used, cached)}</strong> {status}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 4, fontSize: 15 }}>
        {[...segs.filter((s) => !s.key.startsWith("t")), ...(turns ? [{ key: "hist", label: L.hist(turns), w: turns * TURN, c: MUTED, cached: segs.some((s) => s.key.startsWith("t") && s.cached), short: "" }] : [])].map((s) => (
          <li key={s.key} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span aria-hidden="true" style={{ flex: "none", width: 16, height: 16, borderRadius: 4, background: s.c, outline: s.cached ? "2px dashed var(--text)" : "none", outlineOffset: 2 }} />
            <span>{s.label} · {L.p(s.w)}{s.cached ? L.fromCache : ""}</span>
          </li>
        ))}
      </ul>
      <div className="chip-row" style={{ marginTop: 14 }}>
        <button type="button" className="btn btn-primary" style={btn} aria-disabled={full} onClick={() => { if (!full) { setTurns(turns + 1); setEvent("none"); } }}>{L.add}</button>
        <button type="button" className="btn" style={btn} onClick={() => { if (turns > 1) { setSummary(true); setTurns(1); setEvent("compacted"); } }}>{L.compact}</button>
        <button type="button" className="btn" style={btn} onClick={() => setEvent("prefix")}>{L.change}</button>
        <button type="button" className="btn" style={btn} aria-pressed={cache} onClick={() => setCache(!cache)}>{L.cache(cache)}</button>
        <button type="button" className="btn" style={{ ...btn, borderColor: "transparent" }} onClick={() => { setTurns(3); setSummary(false); setCache(true); setEvent("none"); }}>{L.reset}</button>
      </div>
    </div>
  );
}
