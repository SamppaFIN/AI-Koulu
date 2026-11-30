// Lähdeviitteen lyhyt muoto [Tekijä vuosi], linkki ja koko viite. Käytetään sekä MDX:n <Reference>-komponentissa
// että datassa (aikakehä, sanasto, visat), jotta sama lähde näyttää joka paikassa samalta.
import refs from "../data/references.json";
import { refIn, type Lang } from "./i18n";

type Ref = { id: string; authors: string; title: string; year: number; venue: string; url: string };
const byId = new Map((refs as Ref[]).map((r) => [r.id, r]));

export type Cite = { id: string; label: string; url: string; title: string };

export function cite(id: string, lang: Lang = "fi"): Cite | undefined {
  const raw = byId.get(id);
  if (!raw) return undefined;
  const r = refIn(raw, lang);
  return { id, label: `${r.authors.split(/[,.]/)[0].trim()} ${r.year}`, url: r.url, title: `${r.authors} (${r.year}). ${r.title}. ${r.venue}.` };
}

// Saarekkeelle välitetään vain tarvittavat viitteet, ei koko references.jsonia
export const cites = (ids: Iterable<string>, lang: Lang): Record<string, Cite> =>
  Object.fromEntries([...new Set(ids)].map((id) => [id, cite(id, lang)]).filter(([, c]) => c));
