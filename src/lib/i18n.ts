// Kielivalinta selaimessa: molemmat kielet ovat samalla sivulla, ja <html data-lang> piilottaa toisen (site.css).
// Tekstit: <T fi="…" en="…" /> tai elementit, joilla on data-l="fi" / data-l="en".
// Attribuutit (aria-label, placeholder, title): i18n("aria-label", fi, en) antaa molemmat, ja site.ts vaihtaa ne.
export type Lang = "fi" | "en";
export const LANG_KEY = "ai-koulu-lang";

export function i18n(name: string, fi: string, en: string) {
  return { [name]: fi, [`data-fi-${name}`]: fi, [`data-en-${name}`]: en, "data-i18n": "" } as Record<string, string>;
}
// Usean attribuutin yhdistäminen samaan elementtiin
export const i18nAll = (...parts: Record<string, string>[]) => Object.assign({}, ...parts) as Record<string, string>;

// Osien nimet molemmilla kielillä (PARTS on suomeksi, koska luvun frontmatter käyttää suomenkielistä nimeä)
export const PART_EN: Record<string, string> = { Perusteet: "Foundations", Rakennusmallit: "Building blocks", Agentit: "Agents", Tuotanto: "Production", "UI/UX": "UI/UX" };

// Lähdeviitteet englanniksi: suomenkieliset julkaisupaikat ja EU-säädösten nimet. Muut kentät ovat jo alkukielellä.
type Ref = { id: string; authors: string; title: string; year: number; venue: string; url: string };
const REF_EN: Record<string, { authors: string; title: string }> = {
  "eu-ai-act": { authors: "European Parliament and Council", title: "Regulation (EU) 2024/1689 (Artificial Intelligence Act)" },
  "eu-wad": { authors: "European Parliament and Council", title: "Directive (EU) 2016/2102 on the accessibility of the websites and mobile applications of public sector bodies" },
  "eu-eaa-text": { authors: "European Parliament and Council", title: "Directive (EU) 2019/882 on the accessibility requirements for products and services" },
};
const VENUE_EN: [RegExp, string][] = [
  [/ ?-?dokumentaatio/g, " documentation"], [/tilanne 11\/2026/g, "as of 11/2026"], [/toisen käden lähde/g, "secondary source"],
  [/Euroopan unionin virallinen lehti/g, "Official Journal of the European Union"], [/\(4 artikla ja 31 artikla\)/g, "(Articles 4 and 31)"],
  [/lehdistötiedote/g, "press release"], [/\(ote kirjasta Usability Engineering\)/g, "(excerpt from the book Usability Engineering)"],
  [/päivitetty/g, "updated"], [/sivu estää automaattisen haun; sisältö tarkistettu hakukoneen otteista ja swebench\.comista/g, "the page blocks automated fetching; content checked from search engine excerpts and swebench.com"],
  [/sivu estää automaattisen haun; sisältö tarkistettu hakukoneen otteista/g, "the page blocks automated fetching; content checked from search engine excerpts"],
  [/työluonnos 10\.9\.2026/g, "working draft 2026-09-10"], [/asetustekstin toisinto/g, "copy of the regulation text"], [/\(tila: /g, "(status: "],
  [/\(marraskuu 2026\)/g, "(November 2026)"], [/\(syyskuu 2026\)/g, "(September 2026)"], [/\(11\.8\.2026\)/g, "(2026-08-11)"], [/\(20\.11\.2026\)/g, "(2026-11-20)"],
];
export function refIn<T extends Ref>(r: T, lang: Lang): T {
  if (lang === "fi") return r;
  const venue = VENUE_EN.reduce((v, [re, s]) => v.replace(re, s), r.venue).replace(/^ /, "");
  return { ...r, ...REF_EN[r.id], venue };
}
