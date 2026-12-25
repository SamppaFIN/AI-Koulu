import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import refs from "../src/data/references.json";
import quizzes from "../src/data/quizzes.json";
import glossary from "../src/data/glossary.json";
import { CONCEPTS, LINKS, RING_R } from "../src/data/aikakehae";
import { LINES, PERSONAS } from "../src/data/crew";
import { TECH } from "../src/data/tech";
import glossaryEn from "../src/data/en/glossary.json";
import quizzesEn from "../src/data/en/quizzes.json";
import { LINES_EN, PERSONAS_EN } from "../src/data/en/crew";
import { COMMENTS } from "../src/data/comments";
import { COMMENTS_EN } from "../src/data/en/comments";
import { TECH_EN } from "../src/data/en/tech";
import { CONCEPTS_EN } from "../src/data/en/aikakehae";
import backlog from "../backlog.json";

// Datan eheys: jokainen viite, visa, termi ja repliikki osoittaa johonkin olemassa olevaan.
const CONTENT = "src/content";
const mdx = fs.readdirSync(CONTENT).filter((dir) => dir !== "en").flatMap((dir) =>
  fs.readdirSync(path.join(CONTENT, dir)).filter((f) => f.endsWith(".mdx")).map((f) => {
    const text = fs.readFileSync(path.join(CONTENT, dir, f), "utf8");
    return { dir, slug: f.replace(/\.mdx$/, ""), text, published: !/^published:\s*false/m.test(text) };
  }));
const ids = (re: RegExp, s: string) => [...s.matchAll(re)].map((m) => m[1]);

describe("lähdeviitteet", () => {
  const known = new Set(refs.map((r) => r.id));
  it("jokainen <Reference id> löytyy references.jsonista", () => {
    const missing = mdx.flatMap((m) => ids(/<Reference id="([^"]+)"/g, m.text).filter((id) => !known.has(id)).map((id) => `${m.slug}: ${id}`));
    expect(missing).toEqual([]);
  });
  it("viitteiden tunnisteet ovat uniikkeja ja niillä on URL", () => {
    expect(new Set(refs.map((r) => r.id)).size).toBe(refs.length);
    expect(refs.filter((r) => !/^https:\/\//.test(r.url)).map((r) => r.id)).toEqual([]);
  });  // Issue #1: data viittaa references.jsoniin tunnisteella, ja jokainen lähde on käytössä jossakin
  const dataRefs: [string, string[] | undefined][] = [
    ...glossary.map((g): [string, string[] | undefined] => [`sanasto ${g.id}`, (g as { refs?: string[] }).refs]),
    ...quizzes.map((q): [string, string[] | undefined] => [`visa ${q.id}`, (q as { refs?: string[] }).refs]),
    ...CONCEPTS.map((c): [string, string[] | undefined] => [`aikakehä ${c.id}`, c.refs]),
  ];
  it("sanaston, visojen ja aikakehän lähteet löytyvät references.jsonista", () => {
    expect(dataRefs.flatMap(([k, rs]) => (rs ?? []).filter((id) => !known.has(id)).map((id) => `${k}: ${id}`))).toEqual([]);
  });
  it("jokaisella aikakehän käsitteellä on lähde", () => {
    expect(CONCEPTS.filter((c) => c.refs.length === 0).map((c) => c.id)).toEqual([]);
  });
  it("sanaston ja visojen tekstissä ei ole viittausta muodossa (Tekijä ym. vuosi), vaan lähde on refs-kentässä", () => {
    const inline = /\((?:[A-ZÅÄÖ][\w-]+ (?:ym\.|et al\.) \d{4})\)/;
    const texts = [...glossary, ...glossaryEn].map((g) => [g.id, g.fullDef]).concat([...quizzes, ...quizzesEn].map((q) => [q.id, q.explanation]));
    expect(texts.filter(([, t]) => inline.test(t)).map(([id]) => id)).toEqual([]);
  });
  it("jokaiseen references.jsonin lähteeseen viitataan luvuissa tai datassa", () => {
    const used = new Set([...mdx.flatMap((m) => ids(/<Reference id="([^"]+)"/g, m.text)), ...dataRefs.flatMap(([, rs]) => rs ?? [])]);
    expect(refs.map((r) => r.id).filter((id) => !used.has(id))).toEqual([]);
  });
});

describe("visat", () => {
  const slugs = new Set(mdx.map((m) => m.slug));
  it("oikea vastaus osoittaa olemassa olevaan vaihtoehtoon", () => {
    expect(quizzes.filter((q) => !Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length).map((q) => q.id)).toEqual([]);
  });
  it("jokainen visa kuuluu olemassa olevaan lukuun, ja tunnisteet ovat uniikkeja", () => {
    expect(quizzes.filter((q) => !slugs.has(q.chapterSlug)).map((q) => `${q.id} → ${q.chapterSlug}`)).toEqual([]);
    expect(new Set(quizzes.map((q) => q.id)).size).toBe(quizzes.length);
  });
  it("jokaisella luvulla on vähintään kolme kysymystä", () => {
    expect(mdx.filter((m) => quizzes.filter((q) => q.chapterSlug === m.slug).length < 3).map((m) => m.slug)).toEqual([]);
  });
  it("jokaisen luvun <ChapterQuiz> osoittaa luvun omaan tunnisteeseen", () => {
    const wrong = mdx.flatMap((m) => ids(/<ChapterQuiz chapterSlug="([^"]+)"/g, m.text).filter((s) => s !== m.slug).map((s) => `${m.slug}: ${s}`));
    expect(wrong).toEqual([]);
  });
});

describe("sanasto", () => {
  it("termien tunnisteet ja nimet ovat uniikkeja", () => {
    expect(new Set(glossary.map((g) => g.id)).size).toBe(glossary.length);
    expect(new Set(glossary.map((g) => g.term.toLowerCase())).size).toBe(glossary.length);
  });
  it("jokainen <TermTooltip term> löytyy sanastosta", () => {
    const known = new Set(glossary.flatMap((g) => [g.id, g.term.toLowerCase()]));
    const missing = mdx.filter((m) => m.published).flatMap((m) => ids(/<TermTooltip term="([^"]+)"/g, m.text).filter((t) => !known.has(t) && !known.has(t.toLowerCase())).map((t) => `${m.slug}: ${t}`));
    expect(missing).toEqual([]);
  });
  it("jokaisella luvulla on vähintään yksi oma termi", () => {
    const own = new Set(glossary.map((g) => g.chapter));
    expect(mdx.filter((m) => !own.has(`${m.dir}/${m.slug}`)).map((m) => m.slug)).toEqual([]);
  });
  // Sanasto ohjaa termistä lukuun, joten termin pitää löytyä sieltä: TermTooltipina tai nimellä. Pitkästä nimestä verrataan alkua, jotta taivutus ei haittaa.
  const names = (term: string) => [term.replace(/\(.*?\)/g, ""), ...ids(/\(([^)]+)\)/g, term)].flatMap((s) => s.split(" / ")).map((s) => s.trim().toLowerCase()).filter(Boolean).map((s) => (s.length > 6 ? s.slice(0, -3) : s));
  const absent = (list: { id: string; term: string; chapter: string }[], root: string) => list.filter((g) => {
    const text = fs.readFileSync(path.join(root, `${g.chapter}.mdx`), "utf8").replace(/^---[\s\S]*?\n---/, "").replace(/```[\s\S]*?```/g, "");
    const plain = text.replace(/<[^>]+>/g, " ").toLowerCase();
    return !text.includes(`<TermTooltip term="${g.id}"`) && !names(g.term).some((n) => plain.includes(n));
  }).map((g) => `${g.id} → ${g.chapter}`);
  it("jokainen termi esiintyy luvussa, johon sanasto ohjaa", () => {
    expect(absent(glossary, CONTENT)).toEqual([]);
    expect(absent(glossaryEn, path.join(CONTENT, "en"))).toEqual([]);
  });
});

describe("aikakehä", () => {
  it("käsitteet ovat uniikkeja, renkaat olemassa ja vuodet välillä 1950–2026", () => {
    expect(new Set(CONCEPTS.map((c) => c.id)).size).toBe(CONCEPTS.length);
    for (const c of CONCEPTS) { expect(RING_R[c.ring]).toBeDefined(); expect(c.y).toBeGreaterThanOrEqual(1950); expect(c.y).toBeLessThan(2027); }
  });
  it("jokainen käsite viittaa olemassa olevaan lukuun ja yhteydet olemassa oleviin käsitteisiin", () => {
    const chapters = new Set(mdx.map((m) => `${m.dir}/${m.slug}`));
    expect(CONCEPTS.filter((c) => !chapters.has(c.chapter)).map((c) => `${c.id} → ${c.chapter}`)).toEqual([]);
    const known = new Set(CONCEPTS.map((c) => c.id));
    expect(LINKS.filter(([a, b]) => !known.has(a) || !known.has(b))).toEqual([]);
  });
});

describe("insinöörit", () => {
  it("jokaisella repliikillä on tunnettu puhuja, ja vastaus viittaa toiseen hahmoon", () => {
    const names = new Set(Object.values(PERSONAS).map((p) => p.name));
    for (const [key, lines] of Object.entries(LINES)) for (const l of lines) {
      expect(PERSONAS[l.who], `${key}`).toBeDefined();
      if (l.re) { expect(names.has(l.re), `${key}: ${l.re}`).toBe(true); expect(l.re).not.toBe(PERSONAS[l.who].name); }
    }
  });
  it("jokaisessa keskustelussa (paitsi esittely) vähintään yksi repliikki vastaa toiselle", () => {
    const silent = Object.entries(LINES).filter(([k, ls]) => k !== "welcome" && !ls.some((l) => l.re)).map(([k]) => k);
    expect(silent).toEqual([]);
  });
  it("repliikki ei toista luvun tekstiä (8 sanan pätkä)", () => {
    const words = (s: string) => s.toLowerCase().replace(/[^a-zåäö0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
    const grams = (s: string) => { const w = words(s); return new Set(w.slice(0, Math.max(0, w.length - 7)).map((_, i) => w.slice(i, i + 8).join(" "))); };
    const corpus = mdx.map((m) => [...grams(m.text)]).flat();
    const all = new Set(corpus);
    const hits = Object.values(LINES).flat().filter((l) => [...grams(l.text)].some((g) => all.has(g))).map((l) => l.text.slice(0, 60));
    expect(hits).toEqual([]);
  });
  it("jokainen kirjoitettu keskustelu kuuluu kohteeseen, joka on sivuilla tai on olemassa oleva luku", () => {
    const src = fs.readdirSync("src", { recursive: true }).filter((f) => /\.(astro|tsx)$/.test(String(f))).map((f) => fs.readFileSync(path.join("src", String(f)), "utf8")).join("\n");
    // Kohteita on myös luvuissa (MDX), esimerkiksi luvun 15 vinkki:-kohteet
    const targets = new Set([...ids(/data-attn="([^"{]+)"/g, src + "\n" + mdx.map((m) => m.text).join("\n")), ...mdx.map((m) => `ch:${m.dir}/${m.slug}`)]);
    expect(Object.keys(LINES).filter((k) => k !== "welcome" && !targets.has(k))).toEqual([]);
  });
  it("jokaisella luvun sisäisellä kohteella on keskustelu", () => {
    const inMdx = mdx.flatMap((m) => ids(/data-attn="([^"{]+)"/g, m.text).map((k) => ({ slug: m.slug, k })));
    expect(inMdx.length).toBeGreaterThan(0);
    expect(inMdx.filter(({ k }) => !LINES[k]).map(({ slug, k }) => `${slug}: ${k}`)).toEqual([]);
  });
});

// Hahmon klikkaus kierrättää näitä: jokaisella neuvonantajalla on jokaiseen lukuun omat kommenttinsa
describe("neuvonantajien kommentit", () => {
  const all = (c: typeof COMMENTS) => Object.entries(c).flatMap(([key, by]) => Object.entries(by).flatMap(([who, ls]) => ls.map((text) => ({ key, who, text }))));
  const words = (s: string) => s.toLowerCase().replace(/[^a-zåäö0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
  const grams = (s: string) => { const w = words(s); return w.slice(0, Math.max(0, w.length - 7)).map((_, i) => w.slice(i, i + 8).join(" ")); };
  const enChapters = mdx.map((m) => fs.readFileSync(path.join(CONTENT, "en", m.dir, `${m.slug}.mdx`), "utf8"));
  const VERSIONS = [["suomi", COMMENTS, LINES, mdx.map((m) => m.text)], ["englanti", COMMENTS_EN, LINES_EN, enChapters]] as const;

  it("jokaisella luvulla ja muilla sivuilla on kommentit kolmelta neuvonantajalta, kullakin 3–5", () => {
    expect(Object.keys(COMMENTS).sort()).toEqual(["yleinen", ...mdx.map((m) => `${m.dir}/${m.slug}`)].sort());
    for (const [key, by] of Object.entries(COMMENTS)) {
      expect(Object.keys(by).sort(), key).toEqual(Object.keys(PERSONAS).sort());
      for (const [who, ls] of Object.entries(by)) { expect(ls.length, `${key} ${who}`).toBeGreaterThanOrEqual(3); expect(ls.length, `${key} ${who}`).toBeLessThanOrEqual(5); }
    }
  });
  it("englanniksi on samat luvut ja yhtä monta kommenttia", () => {
    const counts = (c: typeof COMMENTS) => Object.fromEntries(Object.entries(c).map(([k, by]) => [k, Object.fromEntries(Object.entries(by).map(([w, ls]) => [w, ls.length]))]));
    expect(counts(COMMENTS_EN)).toEqual(counts(COMMENTS));
  });
  for (const [name, comments, lines, texts] of VERSIONS) {
    it(`${name}: jokainen kommentti on eri, mahtuu kuplaan eikä toista keskusteluja tai lukutekstiä (8 sanan pätkä)`, () => {
      const list = all(comments), seen = new Set([...texts, ...Object.values(lines).flat().map((l) => l.text)].flatMap(grams));
      expect(new Set(list.map((c) => c.text)).size).toBe(list.length);
      expect(list.filter((c) => c.text.length > 180).map((c) => `${c.key} ${c.who}: ${c.text.length}`)).toEqual([]);
      expect(list.filter((c) => grams(c.text).some((g) => seen.has(g))).map((c) => `${c.key} ${c.who}: ${c.text}`)).toEqual([]);
    });
  }
});

describe("tekniikkamuistiinpanot", () => {
  it("jokainen tausta-merkintä osoittaa olemassa olevaan muistiinpanoon", () => {
    const src = fs.readdirSync("src", { recursive: true }).filter((f) => /\.astro$/.test(String(f))).map((f) => fs.readFileSync(path.join("src", String(f)), "utf8")).join("\n");
    const used = ids(/<TechTag id="([^"]+)"/g, src);
    expect(used.filter((id) => !TECH[id])).toEqual([]);
  });
});

// Englanninkielinen versio: sama rakenne kuin suomenkielisessä, jotta kielen vaihto ei muuta sivun sisältöä eikä insinöörien kohteita
describe("englanti", () => {
  const enText = (m: { dir: string; slug: string }) => {
    const f = path.join(CONTENT, "en", m.dir, `${m.slug}.mdx`);
    return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null;
  };
  // Koodilohkojen sisältö on esimerkkiä, ei komponentteja
  const prose = (s: string) => s.replace(/```[\s\S]*?```/g, "");
  const shape = (s: string) => {
    const t = prose(s);
    return {
      refs: ids(/<Reference id="([^"]+)"/g, t), terms: ids(/<TermTooltip term="([^"]+)"/g, t), attn: ids(/data-attn="([^"]+)"/g, t),
      components: ids(/<([A-Z]\w+)/g, t), headings: (t.match(/^#{2,3} /gm) ?? []).length,
      front: ids(/^((?:order|section|part|published): .*)$/gm, t),
    };
  };
  it("jokaisella luvulla on englanninkielinen vastine, jolla on samat lähteet, termit, kohteet, komponentit ja otsikkomäärä", () => {
    for (const m of mdx) {
      const en = enText(m);
      expect(en, `${m.dir}/${m.slug}`).not.toBeNull();
      expect(shape(en!), `${m.dir}/${m.slug}`).toEqual(shape(m.text));
    }
  });
  it("englanninkielisen luvun komponentit saavat lang=\"en\"", () => {
    const missing = mdx.flatMap((m) => [...prose(enText(m) ?? "").matchAll(/<([A-Z]\w+)([^>]*)>/g)].filter(([, , attrs]) => !/lang="en"/.test(attrs)).map(([, name]) => `${m.slug}: ${name}`));
    expect(missing).toEqual([]);
  });
  it("sanastossa on samat termit, yhteydet ja luvut", () => {
    const key = (g: { id: string; relatedTerms: string[]; chapter: unknown; difficulty: unknown; refs?: string[] }) => JSON.stringify([g.id, g.relatedTerms, g.chapter, g.difficulty, g.refs]);
    expect(glossaryEn.map(key)).toEqual(glossary.map(key));
    expect(new Set(glossaryEn.map((g) => g.term.toLowerCase())).size).toBe(glossaryEn.length);
  });
  it("visoissa on samat kysymykset, vaihtoehtojen määrät ja oikeat vastaukset", () => {
    const key = (q: { id: string; chapterSlug: string; options: string[]; correctIndex: number; scenario?: string; refs?: string[] }) => JSON.stringify([q.id, q.chapterSlug, q.options.length, q.correctIndex, "scenario" in q, q.refs]);
    expect(quizzesEn.map(key)).toEqual(quizzes.map(key));
  });
  it("insinööreillä on samat keskustelut, puhujat ja vastaukset", () => {
    const names = Object.fromEntries(Object.entries(PERSONAS).map(([w, p]) => [p.name, PERSONAS_EN[w as keyof typeof PERSONAS_EN].name]));
    expect(Object.keys(PERSONAS_EN).sort()).toEqual(Object.keys(PERSONAS).sort());
    expect(Object.keys(LINES_EN).sort()).toEqual(Object.keys(LINES).sort());
    for (const [k, ls] of Object.entries(LINES)) expect(LINES_EN[k].map((l) => [l.who, l.re]), k).toEqual(ls.map((l) => [l.who, l.re && names[l.re]]));
  });
  it("englanninkielinen repliikki ei toista luvun tekstiä (8 sanan pätkä)", () => {
    const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
    const grams = (s: string) => { const w = words(s); return new Set(w.slice(0, Math.max(0, w.length - 7)).map((_, i) => w.slice(i, i + 8).join(" "))); };
    const all = new Set(mdx.flatMap((m) => [...grams(enText(m) ?? "")]));
    expect(Object.values(LINES_EN).flat().filter((l) => [...grams(l.text)].some((g) => all.has(g))).map((l) => l.text.slice(0, 60))).toEqual([]);
  });
  it("tekniikkamuistiinpanot ja aikakehän käsitteet on käännetty", () => {
    expect(Object.keys(TECH_EN).sort()).toEqual(Object.keys(TECH).sort());
    expect(Object.keys(CONCEPTS_EN).sort()).toEqual(CONCEPTS.map((c) => c.id).sort());
  });
});

// Backlogin eheys: viittaukset osoittavat olemassa oleviin tunnisteisiin, ja epicin tila ja progress vastaavat tarinoita
describe("backlog", () => {
  const stories = new Map(backlog.stories.map((s) => [s.id, s]));
  const impl = new Set(backlog.implementation_tickets.map((t) => t.id)), tests = new Set(backlog.testing_tickets.map((t) => t.id)), plans = new Set(backlog.plans.map((p) => p.id));
  it("tunnisteet ovat uniikkeja, ja jokaisella tarinalla on prioriteetti P1–P3 ja koko S/M/L", () => {
    expect(stories.size).toBe(backlog.stories.length);
    expect(backlog.stories.filter((s) => !/^P[123]$/.test(s.priority) || !/^[SML]$/.test(s.effort)).map((s) => s.id)).toEqual([]);
  });
  it("riippuvuudet, epicit, suunnitelmat ja tiketit osoittavat olemassa oleviin tunnisteisiin", () => {
    const epics = new Set(backlog.epics.map((e) => e.id));
    const bad = backlog.stories.flatMap((s) => [
      ...s.depends_on.filter((d) => !stories.has(d)).map((d) => `${s.id} → ${d}`),
      ...(epics.has(s.epic) ? [] : [`${s.id} → ${s.epic}`]),
      ...(s.linked.plan && !plans.has(s.linked.plan) ? [`${s.id} → ${s.linked.plan}`] : []),
      ...(s.linked.implementation && !impl.has(s.linked.implementation) ? [`${s.id} → ${s.linked.implementation}`] : []),
      ...(s.linked.testing && !tests.has(s.linked.testing) ? [`${s.id} → ${s.linked.testing}`] : []),
    ]);
    const tickets = [...backlog.implementation_tickets, ...backlog.testing_tickets].filter((t) => !stories.has(t.story)).map((t) => t.id);
    const planStories = backlog.plans.flatMap((p) => p.stories.filter((s) => !stories.has(s)).map((s) => `${p.id} → ${s}`));
    expect([...bad, ...tickets, ...planStories]).toEqual([]);
  });
  it("jokainen tarina kuuluu täsmälleen yhteen epiciin, ja epicin progress on tarinoiden keskiarvo", () => {
    expect(backlog.epics.flatMap((e) => e.stories).sort()).toEqual([...stories.keys()].sort());
    for (const e of backlog.epics) {
      const ps = e.stories.map((id) => stories.get(id)!.progress);
      expect(e.progress, e.id).toBe(Math.round(ps.reduce((a, b) => a + b, 0) / ps.length));
      for (const id of e.stories) expect(stories.get(id)!.epic, id).toBe(e.id);
    }
  });
});

// Termilista (CLAUDE.md, sääntö 10): kielletyt muodot sisällössä, datassa ja käyttöliittymän teksteissä
describe("termit", () => {
  const files = (dir: string, re: RegExp): string[] => fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => re.test(f)).map((f) => path.join(dir, f));
  const fi = [...files("src/content", /\.mdx$/).filter((f) => !f.includes(`${path.sep}en${path.sep}`)), ...files("src/data", /\.(json|ts)$/).filter((f) => !f.includes(`${path.sep}en${path.sep}`) && !f.endsWith("references.json")), ...files("src/components", /\.(astro|tsx)$/), ...files("src/pages", /\.astro$/), ...files("src/layouts", /\.astro$/)];
  const en = [...files("src/content/en", /\.mdx$/), ...files("src/data/en", /\.(json|ts)$/)];
  const WRONG_FI: [RegExp, string][] = [[/kontekstiikkun/i, "konteksti-ikkuna"], [/kompaktoi/i, "tiivistys"], [/ajoympäristö[^.\n]*\bharness/i, "valjaat"], [/\bprompti(?!ng)/i, "kehote"]];
  const WRONG_EN: [RegExp, string][] = [[/runtime[^.\n]*\bharness/i, "harness"], [/context-window\b(?!")/i, "context window"]];
  const hits = (list: string[], wrong: [RegExp, string][]) => list.flatMap((f) => fs.readFileSync(f, "utf8").split("\n").map((line, i) => ({ f, i, line })))
    .filter(({ line }) => !/^tags:/.test(line))
    .flatMap(({ f, i, line }) => wrong.filter(([re]) => re.test(line)).map(([re, right]) => `${f}:${i + 1} ${re} → ${right}`));
  it("suomenkielisessä sisällössä ei ole kiellettyjä termimuotoja", () => expect(hits(fi, WRONG_FI)).toEqual([]));
  it("englanninkielisessä sisällössä ei ole kiellettyjä termimuotoja", () => expect(hits(en, WRONG_EN)).toEqual([]));
});

// Toistot (issue #5): käsite selitetään yhdessä pääluvussa, ja muut luvut viittaavat siihen "(luku N)".
// Kahdeksan sanan pätkä, joka esiintyy kahdessa luvussa, on lähes aina kopioitu selitys.
describe("toistot", () => {
  const chapters = (root: string) => ["ai-architecture", "ui-ux"].flatMap((dir) =>
    fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith(".mdx")).map((f) => ({ id: `${dir}/${f.slice(0, 2)}`, text: fs.readFileSync(path.join(root, dir, f), "utf8") })));
  const words = (s: string) => s.replace(/^---[\s\S]*?---/, "").replace(/```[\s\S]*?```/g, " ").replace(/<[^>]+>/g, " ")
    .toLowerCase().replace(/[^a-zåäö0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
  const repeats = (root: string) => {
    const seen = new Map<string, string>();
    const out = new Set<string>();
    for (const c of chapters(root)) {
      const w = words(c.text);
      for (let i = 0; i + 8 <= w.length; i++) {
        const g = w.slice(i, i + 8).join(" ");
        const first = seen.get(g);
        if (first === undefined) seen.set(g, c.id);
        else if (first !== c.id) out.add(`${first} + ${c.id}: ${g}`);
      }
    }
    return [...out];
  };
  it("suomenkielisissä luvuissa ei ole samaa 8 sanan pätkää kahdessa luvussa", () => expect(repeats(CONTENT)).toEqual([]));
  it("englanninkielisissä luvuissa ei ole samaa 8 sanan pätkää kahdessa luvussa", () => expect(repeats(path.join(CONTENT, "en"))).toEqual([]));
});
