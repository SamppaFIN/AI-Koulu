// Englanninkieliset luvut renderöidään samalle sivulle suomenkielisten kanssa (kielivalinta selaimessa).
// Otsikoiden id:t saavat etuliitteen "en-", jotta ne eivät törmää suomenkielisiin (esim. "### Anthropic").
// Sätteri-hast-liitännäinen ajetaan ennen Astron omaa heading-ids-vaihetta, joka käyttää valmiin id:n sellaisenaan,
// joten sisällysluettelon ankkurit tulevat samasta lähteestä.
type Ctx = { textContent(node: unknown): string; setProperty(node: unknown, key: string, value: unknown): void };

const slug = (s: string) => s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s/g, "-");

export const enHeadingIds = (f: { fileURL?: URL }) => {
  if (!f.fileURL || !f.fileURL.pathname.includes("/src/content/en/")) return null;
  const seen = new Map<string, number>();
  return {
    name: "en-heading-ids",
    element: {
      filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
      visit(node: unknown, ctx: Ctx) {
        const base = "en-" + slug(ctx.textContent(node));
        const n = seen.get(base) ?? 0;
        seen.set(base, n + 1);
        ctx.setProperty(node, "id", n ? `${base}-${n}` : base);
      },
    },
  };
};
