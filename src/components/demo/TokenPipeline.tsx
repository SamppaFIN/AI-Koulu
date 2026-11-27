import { useState } from "react";
import { Demo, Range, fi } from "./kit";
import { hslToRgb, toHex } from "../../lib/demos";
import { contrastRatio } from "../../lib/contrast";

// UI/UX luku 9.2: arvot yhdessä paikassa (DTCG 2025.10 -muoto), muunnos CSS-muuttujiksi, komponentti käyttää vain muuttujia,
// ja kontrastitesti tarkistaa käyttötarkoituksen parin (painikkeen teksti taustaansa vasten, WCAG AA 4,5:1).
const DARK = "#1b1f36", LIGHT = "#ffffff";

export default function TokenPipeline() {
  const [hue, setHue] = useState(45), [light, setLight] = useState(0.6), [radius, setRadius] = useState(12), [space, setSpace] = useState(12);
  const rgb = hslToRgb(hue, 0.75, light), accent = toHex(rgb);
  const onDark = contrastRatio(DARK, accent), onLight = contrastRatio(LIGHT, accent);
  const text = onDark >= onLight ? DARK : LIGHT, ratio = Math.max(onDark, onLight), pass = ratio >= 4.5;
  const r3 = (v: number) => Math.round(v * 1000) / 1000;
  const json = JSON.stringify({
    color: { accent: { $type: "color", $value: { colorSpace: "srgb", components: rgb.map(r3), hex: accent } } },
    radius: { control: { $type: "dimension", $value: { value: radius, unit: "px" } } },
    space: { control: { $type: "dimension", $value: { value: space, unit: "px" } } },
    button: { background: { $type: "color", $value: "{color.accent}" } },
  }, null, 2);
  const css = `:root {\n  --color-accent: ${accent};\n  --radius-control: ${radius}px;\n  --space-control: ${space}px;\n  --button-background: var(--color-accent);\n}`;
  return (
    <Demo title="Design tokenien putki" note="Muoto: DTCG 2025.10">
      <div className="demo-controls">
        <Range label="Korostusvärin sävy" value={hue} min={0} max={359} onChange={setHue} show={`${hue}°`} />
        <Range label="Korostusvärin vaaleus" value={light} min={0.2} max={0.85} step={0.01} onChange={setLight} show={`${Math.round(light * 100)} %`} />
        <Range label="Pyöristys" value={radius} min={0} max={24} onChange={setRadius} show={`${radius} px`} />
        <Range label="Sisävälit" value={space} min={4} max={24} step={2} onChange={setSpace} show={`${space} px`} />
      </div>
      <div className="demo-cols">
        <div className="demo-card"><p className="demo-note">1. tokens.json</p><pre className="demo-pre" style={{ maxHeight: 220 }} tabIndex={0} role="region" aria-label="tokens.json">{json}</pre></div>
        <div className="demo-card"><p className="demo-note">2. Muunnos: CSS-muuttujat</p><pre className="demo-pre" tabIndex={0} role="region" aria-label="CSS-muuttujat">{css}</pre></div>
        <div className="demo-card" style={{ ["--color-accent" as string]: accent, ["--radius-control" as string]: `${radius}px`, ["--space-control" as string]: `${space}px` }}>
          <p className="demo-note">3. Komponentti käyttää vain muuttujia</p>
          <span aria-hidden="true" style={{ display: "inline-block", marginTop: 10, padding: "var(--space-control) calc(var(--space-control) * 2)", borderRadius: "var(--radius-control)", background: "var(--color-accent)", color: text, fontWeight: 700 }}>Tallenna</span>
          <p className="demo-note" style={{ marginTop: 10 }}>4. Kontrastitesti</p>
          <p><span className={`demo-tag ${pass ? "demo-ok" : "demo-bad"}`}>{pass ? "AA läpi" : "AA hylätty"}</span> {fi(ratio, 1)}:1</p>
        </div>
      </div>
      <p role="status" className="demo-status">
        <strong>Painikkeen teksti {text} taustalla {accent}: {fi(ratio, 1)}:1.</strong>{" "}
        {pass ? "Normaalikokoinen teksti täyttää AA-tason (4,5:1)." : "Kumpikaan tekstiväri ei saavuta 4,5:1:tä. Testi pysäyttäisi tämän arvon putkessa ennen julkaisua."}
      </p>
    </Demo>
  );
}
