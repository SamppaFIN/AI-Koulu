import { useState } from "react";
import { Demo, Num, Range, Stack, fi, pct } from "./kit";
import { cost } from "../../lib/demos";

// Luku 2.4: kustannus syöte- ja tulostetokeneista. Oletusarvot ovat luvun esimerkki (Claude Sonnet 5.5, 2 / 10 $).
// Välimuistista luettu syöte maksaa luvun 3 mukaan 0,1-kertaisesti.
export default function CostCalculator() {
  const [calls, setCalls] = useState(10_000), [nIn, setNIn] = useState(3000), [nOut, setNOut] = useState(500);
  const [pIn, setPIn] = useState(2), [pOut, setPOut] = useState(10), [cached, setCached] = useState(0);
  const c = cost({ calls, nIn, nOut, nCached: cached, pIn, pOut });
  const usd = (x: number) => `${fi(x, x < 10 ? 2 : 0)} $`;
  return (
    <Demo title="Kustannuslaskuri" note="Oletuksena luvun esimerkki; hinnat taulukosta">
      <div className="demo-controls">
        <Num label="Kutsuja päivässä" value={calls} min={1} step={100} onChange={setCalls} />
        <Num label="Syötteen hinta, $ / milj. tokenia" value={pIn} step={0.05} onChange={setPIn} />
        <Num label="Tulosteen hinta, $ / milj. tokenia" value={pOut} step={0.05} onChange={setPOut} />
        <Range label="Syötetokenit kutsussa" value={nIn} min={100} max={20_000} step={100} onChange={(v) => { setNIn(v); setCached(Math.min(cached, v)); }} />
        <Range label="Tulostetokenit kutsussa" value={nOut} min={50} max={8000} step={50} onChange={setNOut} />
        <Range label="Syötteestä välimuistista" value={Math.min(cached, nIn)} min={0} max={nIn} step={100} onChange={setCached} show={`${fi(Math.min(cached, nIn), 0)} tokenia`} />
      </div>
      <Stack parts={[
        { label: "Syöte", value: c.inNew, color: "var(--holo)", text: usd(c.inNew) },
        { label: "Syöte välimuistista", value: c.inCache, color: "var(--violet)", text: usd(c.inCache) },
        { label: "Tuloste", value: c.out, color: "var(--gold)", text: usd(c.out) },
      ]} />
      <p role="status" className="demo-status">
        <strong>{usd(c.total)} päivässä, noin {usd(c.total * 30)} 30 päivässä.</strong>{" "}
        Tuloste on {pct(c.total ? c.out / c.total : 0)} kustannuksesta, vaikka se on {pct(nOut / (nIn + nOut))} tokeneista.
      </p>
    </Demo>
  );
}
