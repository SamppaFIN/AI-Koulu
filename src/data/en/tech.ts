// Technique notes in English: the "background ·" links open these in a dialog. Same keys as src/data/tech.ts.
import type { Note } from "../tech";

export const TECH_EN: Record<string, Note> = {
  hero: {
    title: 'Astrolabe hero',
    technique: "The astrolabe's rings, scale and letters are SVG computed at build time. On top, a single WebGL fragment shader draws a slow beam of light and a star field. The alidade turns towards the pointer angle with a CSS transform. The shader draws only while the hero is visible.",
    formula: 'angle θ = atan2(y − c_y, x − c_x)\nbeam I = max(0, cos(φ − ωt))^24 · (1 − r/R)\nstar: I_s = step(0.9985, hash(floor(uv · 240))) · (0.6 + 0.4 sin(t + 7 · hash))',
    why: 'The drawing works without WebGL and without JavaScript, so the fallback is the same picture without the light. The shader only adds motion, and prefers-reduced-motion leaves it as one static frame.',
  },
  glyphs: {
    title: 'Letters break into tokens',
    technique: 'Canvas 2D: Greek letters fall slowly and turn into squares, tokens, on the way down. The number of particles is constant and they are recycled. The animation runs only while the section is visible (IntersectionObserver).',
    formula: 'y ← y + v · Δt, v ∈ [6, 14] px/s\nshape = letter when y < 0.45 · H, otherwise token\nopacity α = 0.35 · (1 − y/H)',
    why: 'The section introduces the basics of language models, and tokenisation is their first step: text is cut into pieces before the model sees it.',
  },
  colonnade: {
    title: 'Colonnade',
    technique: 'One div and clip-path: polygon(). The columns and the pediment are points of the same polygon, so no image is loaded.',
    formula: 'column i: x ∈ [8 + 20i, 16 + 20i] %, i = 0…4\npediment: (0, 18 %) → (50 %, 0) → (100 %, 18 %)',
    why: 'The lightest possible ornament: no script, no image and no animation. It suits the UI/UX section, where the content is text and lists.',
  },
  sweep: {
    title: 'Alidade sweep',
    technique: 'A registered CSS property @property --sweep (type <angle>) animates the start angle of a conic-gradient. The ring is clipped with a radial-gradient mask.',
    formula: "@property --sweep { syntax: '<angle>' }\nbackground: conic-gradient(from var(--sweep), gold 18 %, transparent 12 %)\n--sweep: 0deg → 360deg / 24 s",
    why: 'Without @property registration the browser cannot interpolate a custom property, and the angle would jump straight to its end value.',
  },
  flow: {
    title: 'Ink flow',
    technique: 'A Canvas 2D flow field: particles follow an angle field that is the sum of three sines and leave a faint trail. The field changes slowly over time.',
    formula: 'θ(x, y, t) = 1.6 sin(0.006x + 0.15t) + 1.6 cos(0.009y − 0.11t) + 1.2 sin(0.004(x + y))\np ← p + 0.6 · (cos θ, sin θ)\ntrail: fill with background colour α = 0.04 every frame',
    why: 'The glossary connects the terms of the chapters. The flow is its image, and it is faint enough not to compete with the text.',
  },
  crew: {
    title: 'Three engineers',
    technique: 'The figures are drawn with Path2D paths on a canvas over the whole view. Every diagram, demo and visual has an attention value that grows when the target is near the centre of the view, the pointer is within 220 px or focus is inside the target. When the value passes a threshold and stays there for a moment, the figures move in a queue onto a rounded rectangle drawn around the target and circle it. Speech appears as a bubble, pinned to the bottom of the view on mobile. Clicking a figure shows its next comment on the chapter, and after the last one it starts again from the first. The figures stop when the pointer approaches them, so that you have time to hit them.',
    formula: 'attention: A ← A + (I − A) · (1 − e^(−Δt/τ)), τ = 0.35 s rising, 1.2 s falling\nswitch: A ≥ 0.35 and A > A_cur + 0.12 for at least 450 ms (1.6 times longer without a pointer)\nring: u ← u + v · Δt / L, v = 16 px/s (6 px/s while speaking), queue spacing 58 px\ndodge: d < 110 px ⇒ move 110 − d away from the pointer\nbubble: duration = max(3.5 s, 55 ms · characters)\nclick: comment i ← (i + 1) mod n, stop at d < 160 px',
    why: 'The threshold and hysteresis keep the figures from jumping between targets. Each has its own point of view, so the lines complement each other and do not repeat the chapter text.',
  },
  kehae: {
    title: 'Scale of the time dial',
    technique: 'The angle of a concept is computed with a piecewise linear function. The dial is SVG, and the selection, year and labels are state of a React island.',
    formula: 'θ(y) = −140° + 70°·(y − 1950)/60, when y ≤ 2010\nθ(y) = −70° + 7°·(y − 2010), when 2010 < y ≤ 2020\nθ(y) = 140°·(y − 2020)/6, when y > 2020',
    why: 'On a linear scale the years 2020–2026 would get 280° · 6/76 ≈ 22° of arc, and 22 of the 28 concepts fall there. The piecewise scale keeps them apart and also shows that the pace accelerated.',
  },
};
