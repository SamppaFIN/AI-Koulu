// Demojen laskenta. Jokainen kaava on luvun tekstistä (luku mainittu kommentissa), ja demot vain syöttävät
// niihin käyttäjän arvot. Funktiot ovat puhtaita, joten yksikkötestit tarkistavat ne lukujen esimerkeillä.

// Luku 2.4: C = N_syöte · p_syöte + N_tuloste · p_tuloste; välimuistista luetulla syötteellä on oma hintansa p_cached,
// koska sen suhde syötehintaan vaihtelee malleittain (luku 3.2).
// Hinnat dollareina miljoonaa tokenia kohden.
export function cost(o: { calls: number; nIn: number; nOut: number; nCached: number; pIn: number; pOut: number; pCached: number }) {
  const m = 1e6, cached = Math.min(Math.max(0, o.nCached), o.nIn);
  const inNew = (o.calls * (o.nIn - cached) * o.pIn) / m;
  const inCache = (o.calls * cached * o.pCached) / m;
  const out = (o.calls * o.nOut * o.pOut) / m;
  return { inNew, inCache, out, total: inNew + inCache + out };
}

// Luku 6.2: täysi hienosäätö d · k parametria, LoRA r · (d + k)
export const lora = (d: number, k: number, r: number) => ({ full: d * k, lora: r * (d + k), ratio: (r * (d + k)) / (d * k) });

// Luku 9.1: ilman protokollaa pahimmillaan M · N integraatiota, protokollalla M + N toteutusta
export const integrations = (m: number, n: number) => ({ pairs: m * n, protocol: m + n });

// Luku 11.4: pass@k = 1 − (1 − p)^k riippumattomilla yrityksillä, pass^k = p^k
export const passAtK = (p: number, k: number) => 1 - (1 - p) ** k;
export const passHatK = (p: number, k: number) => p ** k;
// Luku 11.5: SE = √(p(1 − p) / n)
export const stdErr = (p: number, n: number) => Math.sqrt((p * (1 - p)) / n);

// Luku 12.2: M_KV = 2 · L · H_kv · d_head · b · T (tavua)
export const kvBytes = (o: { layers: number; kvHeads: number; headDim: number; bytes: number; tokens: number }) =>
  2 * o.layers * o.kvHeads * o.headDim * o.bytes * o.tokens;

// Luku 12.1: T ≈ TTFT + (N − 1) · TPOT
export const responseTime = (ttft: number, tpot: number, n: number) => ttft + Math.max(0, n - 1) * tpot;

// Luku 13.6: eksponentiaalinen viive ja full jitter: satunnainen(0, min(yläraja, perus · 2^yritys))
export const backoff = (attempt: number, base: number, cap: number) => Math.min(cap, base * 2 ** attempt);
// Toistettava näennäissatunnaislukugeneraattori (mulberry32), jotta demo ja testit antavat saman tuloksen
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Kutsujen ajanhetket (ms): jokainen asiakas kutsuu hetkellä 0 ja yrittää uudelleen `retries` kertaa
export function retryTimes(o: { clients: number; retries: number; base: number; cap: number; jitter: boolean; seed: number }) {
  const r = rng(o.seed), times: number[] = [];
  for (let c = 0; c < o.clients; c++) {
    let t = 0; times.push(t);
    for (let i = 0; i < o.retries; i++) { const w = backoff(i, o.base, o.cap); t += o.jitter ? r() * w : w; times.push(t); }
  }
  return times;
}
export function histogram(times: number[], bin: number, until: number) {
  const h = new Array(Math.ceil(until / bin)).fill(0);
  for (const t of times) { const i = Math.floor(t / bin); if (i < h.length) h[i]++; }
  return h as number[];
}

// Luku 15.6: P = pⁿ; jos tarkistaja havaitsee virheen ja askeleen saa yrittää r kertaa uudelleen, askel onnistuu 1 − (1 − p)^(r + 1)
export const chain = (p: number, n: number, retries = 0) => (1 - (1 - p) ** (retries + 1)) ** n;

// UI/UX luku 1.4: löydetyt / kaikki = 1 − (1 − L)ⁿ
export const discovered = (l: number, n: number) => 1 - (1 - l) ** n;

// UI/UX luku 8.2: parittomat vastaus − 1, parilliset 5 − vastaus, summa · 2,5
export const susScore = (answers: number[]) => 2.5 * answers.reduce((s, a, i) => s + (i % 2 === 0 ? a - 1 : 5 - a), 0);

// HSL → sRGB (0–1) ja heksa design token -demolle
export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)];
}
export const toHex = (rgb: number[]) => "#" + rgb.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join("");

// Luku 16.3: bottisilmukka kierroksittain. Ihminen kirjoittaa yhden viestin (kierros 0). Pahimmassa tapauksessa
// jokainen botti vastaa jokaiseen toisen lähettämään viestiin, ja jokainen vastaus mainitsee seuraavan botin.
// Suojat: owner = vain botti 0 vastaa ihmiselle; mentionOnly = botille vastataan vain maininnasta; hopLimit = laskurin raja.
export type BotMsg = { from: number; mention: number; hops: number }; // from −1 = ihminen
export function botLoop(o: { bots: number; rounds: number; owner: boolean; mentionOnly: boolean; hopLimit: number | null; cap?: number }) {
  const cap = o.cap ?? 100_000, perRound: number[] = [];
  let prev: BotMsg[] = [{ from: -1, mention: -1, hops: 0 }], last: BotMsg[] = [];
  for (let k = 1; k <= o.rounds; k++) {
    const next: BotMsg[] = [];
    for (const m of prev) {
      if (o.hopLimit !== null && m.hops >= o.hopLimit) continue;
      for (let b = 0; b < o.bots; b++) {
        if (b === m.from) continue;
        if (m.from === -1 && o.owner && b !== 0) continue;
        if (m.from !== -1 && o.mentionOnly && m.mention !== b) continue;
        next.push({ from: b, mention: (b + 1) % o.bots, hops: m.hops + 1 });
        if (next.length >= cap) break;
      }
      if (next.length >= cap) break;
    }
    perRound.push(next.length);
    if (next.length) last = next;
    prev = next;
  }
  return { perRound, total: perRound.reduce((a, b) => a + b, 0), last };
}

// Luku 17.3: hyökkäys etenee vaiheittain, ja se pysähtyy ensimmäiseen vaiheeseen, jonka jokin valittu suoja katkaisee.
// Demo olettaa pahimman tapauksen (malli tekee aina hyökkääjän pyynnön), joten kehotteen kielto (prompt) ei katkaise mitään.
export const CONTROLS = ["prompt", "rights", "approve", "scope", "limits", "pin", "output"] as const;
export type Control = (typeof CONTROLS)[number];
export const ATTACKS = {
  mail: { risks: ["LLM01", "LLM03"], stops: [[], [], ["rights"], ["approve"]] },
  search: { risks: ["LLM09", "LLM02"], stops: [[], ["scope"], [], []] },
  loop: { risks: ["LLM06"], stops: [[], [], ["limits"], []] },
  pack: { risks: ["LLM07", "LLM04"], stops: [[], [], ["pin"], []] },
  image: { risks: ["LLM01", "LLM10"], stops: [[], [], ["output"], []] },
} as const satisfies Record<string, { risks: readonly string[]; stops: readonly (readonly Control[])[] }>;
export type Attack = keyof typeof ATTACKS;
export function attackStop(id: Attack, on: readonly Control[]): { step: number; by: Control } | null {
  const stops: readonly (readonly Control[])[] = ATTACKS[id].stops;
  for (let i = 0; i < stops.length; i++) { const by = stops[i].find((c) => on.includes(c)); if (by) return { step: i, by }; }
  return null;
}

// Luku 18.6: kanarijulkaisu. Päivässä arvioidaan n = kutsut · kanarin osuus · arvioitavien osuus vastausta, ja vähintään
// yksi virhe osuu otokseen todennäköisyydellä 1 − (1 − p)^(n · päivät). Otos arvioidaan kerran päivässä, joten päivät pyöristetään ylös.
type Canary = { calls: number; share: number; graded: number; fail: number };
export const canarySeen = (o: Canary, days: number) => 1 - (1 - o.fail) ** (o.calls * o.share * o.graded * days);
export function canary(o: Canary, level = 0.95) {
  const days = Math.max(1, Math.ceil(Math.log(1 - level) / Math.log(1 - o.fail) / (o.calls * o.share * o.graded)));
  return { days, bad: o.calls * o.share * o.fail * days };
}
