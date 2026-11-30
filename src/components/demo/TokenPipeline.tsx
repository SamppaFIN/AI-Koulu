import { useState } from "react";
import { Demo, Range, fmt, type Lang } from "./kit";
import { hslToRgb, toHex } from "../../lib/demos";
import { contrastRatio } from "../../lib/contrast";

// UI/UX luku 9.2: arvot yhdessä paikassa (DTCG 2025.10 -muoto), muunnos CSS-muuttujiksi, komponentti käyttää vain muuttujia,
// ja kontrastitesti tarkistaa käyttötarkoituksen parin (painikkeen teksti taustaansa vasten, WCAG AA 4,5:1).
const DARK = "#1b1f36", LIGHT = "#ffffff";

export default function TokenPipeline({ lang = "fi" }: { lang?: Lang }) {
  const en = lang === "en", { n: fi } = fmt(lang);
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
  const L = en
    ? { title: "Design token pipeline", note: "Format: DTCG 2025.10", hue: "Accent hue", light: "Accent lightness", radius: "Corner radius", space: "Padding", conv: "2. Transform: CSS variables", cssL: "CSS variables", comp: "3. The component uses only variables", save: "Save", test: "4. Contrast test", ok: "AA pass", bad: "AA fail",
        sum: `Button text ${text} on background ${accent}: ${fi(ratio, 1)}:1.`, rest: pass ? "Normal-size text meets level AA (4.5:1)." : "Neither text colour reaches 4.5:1. The test would stop this value in the pipeline before release." }
    : { title: "Design tokenien putki", note: "Muoto: DTCG 2025.10", hue: "Korostusvärin sävy", light: "Korostusvärin vaaleus", radius: "Pyöristys", space: "Sisävälit", conv: "2. Muunnos: CSS-muuttujat", cssL: "CSS-muuttujat", comp: "3. Komponentti käyttää vain muuttujia", save: "Tallenna", test: "4. Kontrastitesti", ok: "AA läpi", bad: "AA hylätty",
        sum: `Painikkeen teksti ${text} taustalla ${accent}: ${fi(ratio, 1)}:1.`, rest: pass ? "Normaalikokoinen teksti täyttää AA-tason (4,5:1)." : "Kumpikaan tekstiväri ei saavuta 4,5:1:tä. Testi pysäyttäisi tämän arvon putkessa ennen julkaisua." };
  const css = `:root {\n  --color-accent: ${accent};\n  --radius-control: ${radius}px;\n  --space-control: ${space}px;\n  --button-background: var(--color-accent);\n}`;
  return (
    <Demo title={L.title} note={L.note} lang={lang}>
      <div className="demo-controls">
        <Range label={L.hue} value={hue} min={0} max={359} onChange={setHue} show={`${hue}°`} />
        <Range label={L.light} value={light} min={0.2} max={0.85} step={0.01} onChange={setLight} show={en ? `${Math.round(light * 100)}%` : `${Math.round(light * 100)} %`} />
        <Range label={L.radius} value={radius} min={0} max={24} onChange={setRadius} show={`${radius} px`} />
        <Range label={L.space} value={space} min={4} max={24} step={2} onChange={setSpace} show={`${space} px`} />
      </div>
      <div className="demo-cols">
        <div className="demo-card"><p className="demo-note">1. tokens.json</p><pre className="demo-pre" style={{ maxHeight: 220 }} tabIndex={0} role="region" aria-label="tokens.json">{json}</pre></div>
        <div className="demo-card"><p className="demo-note">{L.conv}</p><pre className="demo-pre" tabIndex={0} role="region" aria-label={L.cssL}>{css}</pre></div>
        <div className="demo-card" style={{ ["--color-accent" as string]: accent, ["--radius-control" as string]: `${radius}px`, ["--space-control" as string]: `${space}px` }}>
          <p className="demo-note">{L.comp}</p>
          <span aria-hidden="true" style={{ display: "inline-block", marginTop: 10, padding: "var(--space-control) calc(var(--space-control) * 2)", borderRadius: "var(--radius-control)", background: "var(--color-accent)", color: text, fontWeight: 700 }}>{L.save}</span>
          <p className="demo-note" style={{ marginTop: 10 }}>{L.test}</p>
          <p><span className={`demo-tag ${pass ? "demo-ok" : "demo-bad"}`}>{pass ? L.ok : L.bad}</span> {fi(ratio, 1)}:1</p>
        </div>
      </div>
      <p role="status" className="demo-status">
        <strong>{L.sum}</strong>{" "}{L.rest}
      </p>
    </Demo>
  );
}
