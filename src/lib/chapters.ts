// Lukujen haku ja demojen tunnistus sisältökokoelmista
import { getCollection, type CollectionEntry } from "astro:content";

export type Coll = "ai-architecture" | "ui-ux";
export type Chapter = CollectionEntry<"ai-architecture"> | CollectionEntry<"ui-ux"> | CollectionEntry<"ai-architecture-en"> | CollectionEntry<"ui-ux-en">;

// Demon nimi luvun lähdetekstistä: wrapper-komponentin nimi → näkyvä nimi
const DEMOS: Record<string, string> = {
  TokenizerDemo: "Tokenisointi", ContextDemo: "Kontekstidemo", RAGPlayground: "RAG-leikkikenttä", AgentSimulation: "Agenttisimulaatio",
  MultimodalComparison: "Multimodaalivertailu", HicksLawGame: "Hickin laki", ContrastTool: "Kontrastityökalu", CLSDemo: "CLS",
  AccessibilityLab: "Saavutettavuuslabra", SkeletonStudio: "Skeleton-näkymät",
  CostCalculator: "Kustannuslaskuri",
  ToolCallStepper: "Työkalukutsu",
  LoraCalculator: "LoRA-laskuri",
  IntegrationGraph: "Integraatiot",
  VerifyLoop: "Tarkistussilmukka",
  PassKChart: "pass@k ja pass^k",
  KvCacheCalculator: "KV-välimuisti",
  BackoffSimulator: "Uudelleenyritykset",
  ArchitecturePicker: "Rakenteen valinta",
  ChainReliability: "Virheiden kertautuminen",
  ProblemDiscovery: "Testikäyttäjät",
  ContainerQueryDemo: "Container query",
  StreamingDemo: "Suoratoisto",
  SusCalculator: "SUS-laskuri",
  TokenPipeline: "Token-putki",
  BotLoopSimulator: "Bottisilmukka",
  DefenseLab: "Hyökkäys ja suojat",
  CanaryRelease: "Kanarijulkaisu",
};
// Demojen nimet englanniksi
const DEMOS_EN: Record<string, string> = {
  TokenizerDemo: "Tokenization", ContextDemo: "Context demo", RAGPlayground: "RAG playground", AgentSimulation: "Agent simulation",
  MultimodalComparison: "Multimodal comparison", HicksLawGame: "Hick's law", ContrastTool: "Contrast tool", CLSDemo: "CLS",
  AccessibilityLab: "Accessibility lab", SkeletonStudio: "Skeleton screens", CostCalculator: "Cost calculator", ToolCallStepper: "Tool call",
  LoraCalculator: "LoRA calculator", IntegrationGraph: "Integrations", VerifyLoop: "Verification loop", PassKChart: "pass@k and pass^k",
  KvCacheCalculator: "KV cache", BackoffSimulator: "Retries", ArchitecturePicker: "Choosing a structure", ChainReliability: "Compounding errors",
  ProblemDiscovery: "Test users", ContainerQueryDemo: "Container query", StreamingDemo: "Streaming", SusCalculator: "SUS calculator",
  TokenPipeline: "Token pipeline", BotLoopSimulator: "Bot loop", DefenseLab: "Attack and defences", CanaryRelease: "Canary release",
};
// Koodilohkot ohitetaan: UI/UX-luvun 6 esimerkkikoodi ei ole demo
const prose = (c: Chapter) => (c.body ?? "").replace(/```[\s\S]*?```/g, "");
export const demosOf = (c: Chapter) => Object.keys(DEMOS).filter((k) => new RegExp(`<${k}[\\s/>]`).test(prose(c))).map((k) => ({ fi: DEMOS[k], en: DEMOS_EN[k] ?? DEMOS[k] }));
export const refsOf = (c: Chapter) => [...new Set([...(c.body ?? "").matchAll(/<Reference id="([^"]+)"/g)].map((m) => m[1]))];

export async function chapters(coll: Coll, { drafts = false } = {}) {
  const all = await getCollection(coll, (e) => drafts || e.data.published);
  return all.sort((a, b) => a.data.order - b.data.order);
}
export const PARTS = ["Perusteet", "Rakennusmallit", "Agentit", "Tuotanto"];

// Englanninkieliset vastineet tunnisteen mukaan. Puuttuva käännös näkyy suomenkielisenä.
export async function english(coll: Coll) {
  const all = await getCollection(`${coll}-en` as "ai-architecture-en" | "ui-ux-en");
  return new Map(all.map((e) => [e.id, e]));
}
