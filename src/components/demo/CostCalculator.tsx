import { useState } from "react";
import { Demo, Num, Range, Stack, fmt, type Lang } from "./kit";
import { cost } from "../../lib/demos";

// Luku 2.4: kustannus syöte- ja tulostetokeneista. Oletusarvot ovat luvun esimerkki (Claude Sonnet 5.6: syöte 2 $, tuloste 10 $, luku välimuistista 0,10 $).
export default function CostCalculator({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi, pct } = fmt(lang);
  const [calls, setCalls] = useState(10_000), [nIn, setNIn] = useState(3000), [nOut, setNOut] = useState(500);
  const [pIn, setPIn] = useState(2), [pOut, setPOut] = useState(10), [pCached, setPCached] = useState(0.1), [cached, setCached] = useState(0);
  const c = cost({ calls, nIn, nOut, nCached: cached, pIn, pOut, pCached });
  const usd = (x: number) => (en ? `$${fi(x, x < 100 ? 2 : 0)}` : `${fi(x, x < 100 ? 2 : 0)} $`);
  const t = en
    ? { title: "Cost calculator", note: "Defaults are the chapter's example; prices from the table", calls: "Calls per day", pIn: "Input price, $ / M tokens", pOut: "Output price, $ / M tokens", pCached: "Cache read price, $ / M tokens", nIn: "Input tokens per call", nOut: "Output tokens per call", cached: "Input read from cache", tok: "tokens", inp: "Input", inC: "Input from cache", out: "Output",
        sum: `${usd(c.total)} per day, about ${usd(c.total * 30)} in 30 days.`, share: `Output is ${pct(c.total ? c.out / c.total : 0)} of the cost even though it is ${pct(nOut / (nIn + nOut))} of the tokens.` }
    : { title: "Kustannuslaskuri", note: "Oletuksena luvun esimerkki; hinnat taulukosta", calls: "Kutsuja päivässä", pIn: "Syötteen hinta, $ / milj. tokenia", pOut: "Tulosteen hinta, $ / milj. tokenia", pCached: "Välimuistiluku, $ / milj. tokenia", nIn: "Syötetokenit kutsussa", nOut: "Tulostetokenit kutsussa", cached: "Syötteestä välimuistista", tok: "tokenia", inp: "Syöte", inC: "Syöte välimuistista", out: "Tuloste",
        sum: `${usd(c.total)} päivässä, noin ${usd(c.total * 30)} 30 päivässä.`, share: `Tuloste on ${pct(c.total ? c.out / c.total : 0)} kustannuksesta, vaikka se on ${pct(nOut / (nIn + nOut))} tokeneista.` };
  return (
    <Demo title={t.title} note={t.note} lang={lang}>
      <div className="demo-controls">
        <Num label={t.calls} value={calls} min={1} step={100} onChange={setCalls} />
        <Num label={t.pIn} value={pIn} step={0.05} onChange={setPIn} />
        <Num label={t.pOut} value={pOut} step={0.05} onChange={setPOut} />
        <Num label={t.pCached} value={pCached} step={0.005} onChange={setPCached} />
        <Range label={t.nIn} value={nIn} min={100} max={20_000} step={100} onChange={(v) => { setNIn(v); setCached(Math.min(cached, v)); }} />
        <Range label={t.nOut} value={nOut} min={50} max={8000} step={50} onChange={setNOut} />
        <Range label={t.cached} value={Math.min(cached, nIn)} min={0} max={nIn} step={100} onChange={setCached} show={`${fi(Math.min(cached, nIn), 0)} ${t.tok}`} />
      </div>
      <Stack parts={[
        { label: t.inp, value: c.inNew, color: "var(--holo)", text: usd(c.inNew) },
        { label: t.inC, value: c.inCache, color: "var(--violet)", text: usd(c.inCache) },
        { label: t.out, value: c.out, color: "var(--gold)", text: usd(c.out) },
      ]} />
      <p role="status" className="demo-status">
        <strong>{t.sum}</strong>{" "}{t.share}
      </p>
    </Demo>
  );
}
