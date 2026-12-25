import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";

// Käyttöliittymätestit portfolion mallin mukaan. Testit odottavat sivun tilaa (window.aiKoulu), eivät kiinteitä viiveitä.
type State = Record<string, any>;
const state = (page: Page) => page.evaluate(() => (window as unknown as { aiKoulu: State }).aiKoulu);
const ready = (page: Page) => page.waitForFunction(() => (window as any).aiKoulu?.ready === true);
const isMobile = (page: Page) => page.viewportSize()!.width < 760;
// Verrataan asetettuun leveyteen: mobiiliemulaatiossa innerWidth kasvaa ylittävän sisällön mukana, eikä ylitys näkyisi
const overflow = async (page: Page) => (await page.evaluate(() => document.documentElement.scrollWidth)) - page.viewportSize()!.width;
// React-saareke (client:visible) hydratoituu vasta näkyessään; klikkaus ennen sitä ei tee mitään
// Sivulla ovat molemmat kielet, ja piilotetun kielen elementti on display: none; testit kohdistuvat näkyvään
const hydrated = async (page: Page, sel: string) => {
  await page.locator(`${sel} >> visible=true`).first().scrollIntoViewIfNeeded();
  await page.waitForFunction((s) => { const e = [...document.querySelectorAll(s)].find((x) => x.getClientRects().length); const i = e?.closest("astro-island"); return !!i && !i.hasAttribute("ssr"); }, sel);
};

test.describe("Perusta", () => {
  for (const path of ["", "ai-architecture/03-kontekstin-hallinta/", "ai-architecture/15-autonomiset-agentit/", "ai-architecture/16-botit-ja-graafit/", "ai-architecture/17-owasp-top-10/", "ai-architecture/18-tuotantovalvonta/", "aikakehae/", "sanasto/", "haku/"]) {
    test(`ei konsolivirheitä, ulkoisia pyyntöjä eikä vaakavieritystä: /${path}`, async ({ page }) => {
      const errors: string[] = [], external: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("request", (r) => { const u = r.url(); if (!u.startsWith("http://127.0.0.1:4329/") && !u.startsWith("data:") && !u.startsWith("blob:")) external.push(u); });
      await page.goto(path); await ready(page);
      await page.mouse.wheel(0, 4000);
      expect(errors, errors.join(" | ")).toEqual([]);
      expect(external, external.join(", ")).toEqual([]);
      expect(await overflow(page)).toBeLessThanOrEqual(0);
    });
  }

  // Vika: pitkä yhdyssana otsikossa leikkautui, esim. "Vuorovaikutussuunnittelu" 180 px. 320 px on WCAG 1.4.10:n raja (AA)
  for (const section of ["ai-architecture", "ui-ux"]) {
    test(`jokainen luku mahtuu 390 ja 320 px:n leveyteen molemmilla kielillä: ${section}`, async ({ page }) => {
      test.skip(!isMobile(page), "Mobiilileveydet");
      const wide: string[] = [];
      for (const f of fs.readdirSync(`src/content/${section}`)) {
        await page.goto(`${section}/${f.replace(".mdx", "/")}`); await ready(page);
        for (const width of [390, 320]) {
          await page.setViewportSize({ width, height: 844 });
          for (let i = 0; i < 2; i++) {
            const px = await overflow(page);
            if (px > 0) wide.push(`${f} ${await page.evaluate(() => document.documentElement.dataset.lang)} ${width} px: +${px}`);
            await page.evaluate(() => document.querySelector<HTMLElement>("#lang-btn")!.click());
          }
        }
      }
      expect(wide).toEqual([]);
    });
  }

  // Demon tunnistus luvun lähdetekstistä (src/lib/chapters.ts): merkit näkyvät AI-lukulistassa ja luvun otsikossa
  // Vika: rivin loppuun osuvan termin selitys ulottui näkymän oikean reunan yli, myös piilossa (luku 3 leveydellä 1280 px)
  test("termin selitys pysyy näkymässä eikä aiheuta vaakavieritystä", async ({ page }) => {
    test.skip(isMobile(page), "Työpöytäleveydet; mobiili tarkistetaan Perusta-testissä");
    for (const width of [1280, 1366, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ["ai-architecture/03-kontekstin-hallinta/", "ai-architecture/15-autonomiset-agentit/"]) {
        await page.goto(path); await ready(page);
        expect(await overflow(page), `${width} px /${path}`).toBeLessThanOrEqual(0);
        // Oikeaa reunaa lähimmän termin selitys näkyviin
        const i = await page.$$eval(".term > button", (bs) => bs.map((b, i) => [i, b.getBoundingClientRect().right] as const).sort((a, b) => b[1] - a[1])[0][0]);
        const btn = page.locator(".term > button").nth(i);
        await btn.scrollIntoViewIfNeeded(); await btn.hover();
        const pop = page.locator(".term").nth(i).locator(".term-pop");
        await expect(pop).toBeVisible();
        const r = (await pop.boundingBox())!;
        expect(r.x + r.width, `${width} px /${path}`).toBeLessThanOrEqual(width);
        expect(r.x).toBeGreaterThanOrEqual(0);
      }
    }
  });

  test("demojen merkit näkyvät lukulistassa ja luvun sivulla", async ({ page }) => {
    await page.goto("ai-architecture/");
    await expect(page.getByText("Demo: Tokenisointi")).toBeVisible();
    await page.goto("ui-ux/02-visual-trends/");
    await expect(page.getByText("Demo: Kontrastityökalu")).toBeVisible();
  });

  // Tekijän henkilötiedot eivät saa näkyä. Nimeä ei kirjoiteta tähän julkiseen tiedostoon: se luetaan
  // gitin ulkopuolisesta tiedostosta .private-names tai CI-salaisuudesta AIKOULU_PRIVATE_NAMES (pilkuilla erotettu).
  const privateNames = (process.env.AIKOULU_PRIVATE_NAMES ?? (fs.existsSync(".private-names") ? fs.readFileSync(".private-names", "utf8") : ""))
    .split(/[,\n]/).map((x) => x.trim().toLowerCase()).filter(Boolean);
  const PAGES = ["", "ai-architecture/", "ui-ux/", "aikakehae/", "sanasto/", "ai-architecture/03-kontekstin-hallinta/"];

  test("sivulla ei näy sähköpostiosoitetta eikä puhelinnumeroa", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const text = await page.locator("body").innerText();
      expect(text, `sähköposti sivulla /${path}`).not.toMatch(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+[.][A-Za-z]{2,}/);
      expect(text, `puhelinnumero sivulla /${path}`).not.toMatch(/([+]358|(^|[^0-9])0)[ ]?[0-9]{2}[ -]?[0-9]{3}[ -]?[0-9]{3,4}([^0-9]|$)/);
    }
  });

  test("sivulla ei näy tekijän oikeaa nimeä", async ({ page }) => {
    test.skip(privateNames.length === 0, "Ei ajettu: tarkistettavat nimet puuttuvat (.private-names tai AIKOULU_PRIVATE_NAMES)");
    for (const path of PAGES) {
      await page.goto(path);
      const html = (await page.content()).toLowerCase();
      for (const n of privateNames) expect(html.includes(n), `kielletty nimi sivulla /${path}`).toBe(false);
    }
  });

  test("vanha lukuosoite ohjautuu uuteen", async ({ page }) => {
    await page.goto("ai-architecture/02-2-rag/");
    await page.waitForURL(/\/AI-Koulu\/ai-architecture\/05-rag\/$/);
    await expect.poll(() => page.locator("h1").evaluate((e) => (e as HTMLElement).innerText)).toBe("RAG");
  });
});

test.describe("Hero ja taustat", () => {
  test("hero piirtää näkyvissä ja pysähtyy, kun sitä ei näy; ilman WebGL:ää SVG jää", async ({ page }) => {
    await page.goto(""); await ready(page);
    await expect(page.locator(".hero-art svg")).toBeVisible();
    const s = await state(page);
    if (!s.hero.webgl) return; // varakuva: pelkkä SVG
    await page.waitForFunction(() => (window as any).aiKoulu.hero.frames > 2);
    await page.locator("#uiux").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => (window as any).aiKoulu.hero.running === false);
  });

  test("osioiden taustat pyörivät vain näkyessään", async ({ page }) => {
    await page.goto(""); await ready(page);
    await page.locator("#sanasto").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => (window as any).aiKoulu.scapes.flow.running === true);
    await page.locator(".hero").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => (window as any).aiKoulu.scapes.flow.running === false);
  });

  test("latauksessa piilotettavat osiot eivät häivy pois, vain esiin tulevat osiot animoidaan", async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { fades: string[] };
      w.fades = [];
      document.addEventListener("transitionstart", (e) => {
        const sec = (e.target as Element).parentElement;
        if (e.propertyName === "opacity" && sec?.classList.contains("sec")) w.fades.push(`${sec.id}:${sec.classList.contains("in") ? "esiin" : "pois"}`);
      });
    });
    await page.goto("");
    // Vieritys tuo UI/UX-osion esiin: sen häivytys todistaa, että siirtymät myös havaitaan
    await page.locator("#uiux").scrollIntoViewIfNeeded();
    await expect.poll(() => page.evaluate(() => (window as unknown as { fades: string[] }).fades)).toContain("uiux:esiin");
    expect(await page.evaluate(() => (window as unknown as { fades: string[] }).fades.filter((f) => f.endsWith(":pois")))).toEqual([]);
  });

  test("prefers-reduced-motion: hero ja taustat paikallaan, osiot näkyvät heti", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" }), page = await ctx.newPage();
    await page.goto("http://127.0.0.1:4329/AI-Koulu/"); await ready(page);
    expect(await page.evaluate(() => document.documentElement.classList.contains("rv"))).toBe(false);
    const a = await state(page);
    await page.mouse.wheel(0, 3000);
    await page.waitForFunction(() => document.querySelectorAll(".sec.in").length === document.querySelectorAll(".sec").length);
    const b = await state(page);
    if (a.hero.webgl) expect(b.hero.frames).toBe(a.hero.frames);
    expect(b.scapes.glyphs.running).toBe(false);
    await ctx.close();
  });
});

test.describe("Dialogit ja näppäimistö", () => {
  test("tausta-merkintä avaa tekniikkadialogin, Esc sulkee ja fokus palaa avaajaan", async ({ page }) => {
    await page.goto(""); await ready(page);
    const tag = page.locator('[data-tech="hero"]');
    await tag.focus(); await page.keyboard.press("Enter");
    await expect(page.locator("#tech-dialog")).toBeVisible();
    await expect(page.locator("#tech-title")).toHaveText("Astrolabi-hero");
    await expect(page.locator("#tech-formula")).not.toBeEmpty();
    await page.keyboard.press("Escape");
    await expect(page.locator("#tech-dialog")).toBeHidden();
    await expect(tag).toBeFocused();
  });

  test("kartta listaa luvut, ja Tab kulkee skip-linkistä sisältöön", async ({ page }) => {
    await page.goto(""); await ready(page);
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip-link")).toBeFocused();
    await page.locator("#map-btn").click();
    await expect(page.locator("#map-dialog .map-list a").first()).toBeVisible();
    expect(await page.locator("#map-dialog .map-list a").count()).toBeGreaterThanOrEqual(19);
    await page.keyboard.press("Escape");
    await expect(page.locator("#map-btn")).toBeFocused();
  });

  test("kosketuskohteet ovat vähintään 44 px korkeita", async ({ page }) => {
    await page.goto(""); await ready(page);
    const small = await page.$$eval(".topbar a, .topbar button, .btn, .ask-fab", (els) => els.filter((e) => (e as HTMLElement).offsetParent && e.getBoundingClientRect().height < 43.5).map((e) => e.outerHTML.slice(0, 80)));
    expect(small).toEqual([]);
  });
});

test.describe("Insinöörit ja Kysy", () => {
  test("esittely: jokainen esittäytyy vuorollaan, puhuja nousee", async ({ page }) => {
    await page.goto(""); await ready(page);
    for (const who of ["ktesibios", "heron", "hypatia"]) {
      await page.waitForFunction((w) => { const c = (window as any).aiKoulu.crew; return c.line?.key === "welcome" && c.line.who === w; }, who, { timeout: 20_000 });
      await page.waitForFunction((w) => (window as any).aiKoulu.crew.figs.find((f: any) => f.who === w).lift > 0.8, who);
    }
  });

  test("osoitettu kohde: hahmot siirtyvät sen kehälle ja puhuvat vasta perillä", async ({ page }) => {
    test.skip(isMobile(page), "Mobiilissa kohde valitaan vierityksestä");
    await page.goto("ai-architecture/03-kontekstin-hallinta/"); await ready(page);
    const demo = page.locator('[data-attn="demo:konteksti"] >> visible=true');
    await demo.scrollIntoViewIfNeeded();
    const box = (await demo.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForFunction(() => (window as any).aiKoulu.crew.focus === "demo:konteksti");
    await page.waitForFunction(() => (window as any).aiKoulu.crew.line?.key === "demo:konteksti", null, { timeout: 15_000 });
    const s = await state(page), lead = s.crew.figs[0];
    const r = (await demo.boundingBox())!;
    // Johtaja on kohteen kehällä: enintään 40 px laatikon ulkopuolella
    expect(lead.x).toBeGreaterThan(r.x - 40); expect(lead.x).toBeLessThan(r.x + r.width + 40);
    expect(lead.y).toBeGreaterThan(r.y - 40); expect(lead.y).toBeLessThan(r.y + r.height + 40);
  });

  test("mobiili: näkymän keskellä oleva kohde saa repliikit vierityksen mukana", async ({ page }) => {
    test.skip(!isMobile(page), "Vain mobiili");
    await page.goto("ai-architecture/03-kontekstin-hallinta/"); await ready(page);
    await page.locator('[data-attn="demo:konteksti"] >> visible=true').evaluate((e) => e.scrollIntoView({ block: "center" }));
    await page.waitForFunction(() => (window as any).aiKoulu.crew.line?.key === "demo:konteksti", null, { timeout: 15_000 });
  });

  test("luku 15: lukukohdan vinkki puhutaan, kun kohde on näkymän keskellä", async ({ page }) => {
    await page.goto("ai-architecture/15-autonomiset-agentit/"); await ready(page);
    const tip = page.locator('[data-attn="vinkki:tila"] >> visible=true');
    await tip.evaluate((e) => e.scrollIntoView({ block: "center" }));
    if (!isMobile(page)) { const b = (await tip.boundingBox())!; await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); }
    await page.waitForFunction(() => (window as any).aiKoulu.crew.line?.key === "vinkki:tila", null, { timeout: 20_000 });
  });

  // Hahmon klikkaus: hiirellä osoitin viedään hahmon päälle, mobiilissa napautetaan. Hahmo voi olla liikkeessä, joten osuma yritetään uudelleen.
  type Who = "ktesibios" | "heron" | "hypatia";
  const figPoint = (page: Page, who: Who) => page.evaluate((w) => { const f = (window as any).aiKoulu.crew.figs.find((x: any) => x.who === w); return { x: f.x, y: f.y - (innerWidth <= 760 ? 24 : 31) }; }, who);
  const clickFig = async (page: Page, who: Who, i: number) => {
    await page.waitForFunction(() => (window as any).aiKoulu.crew.figs.length === 3);
    await expect(async () => {
      const p = await figPoint(page, who);
      if (isMobile(page)) await page.touchscreen.tap(p.x, p.y);
      else { await page.mouse.move(p.x, p.y, { steps: 4 }); await expect(page.locator("html")).toHaveClass(/crew-over/, { timeout: 500 }); await page.mouse.click(p.x, p.y); }
      const l = (await state(page)).crew.line;
      expect([l?.key, l?.who, l?.i]).toEqual(["kommentti", who, i]);
    }).toPass({ timeout: 20_000, intervals: [100] });
  };
  const comments = (page: Page): Promise<Record<Who, string[]>> => page.evaluate(() => JSON.parse(document.getElementById("site-data")!.textContent!).comments);

  test("hahmon klikkaus kierrättää sen omat kommentit, ja viimeisen jälkeen tulee ensimmäinen", async ({ page }) => {
    await page.goto("ui-ux/05-performance/"); await ready(page);
    const own = await comments(page);
    for (let k = 0; k <= own.heron.length; k++) {
      const i = k % own.heron.length;
      await clickFig(page, "heron", i);
      await expect(page.locator("#crew-bubble")).toHaveText(`Heron · ${i + 1}/${own.heron.length}${own.heron[i]}`);
    }
    // Toisella hahmolla on oma laskuri
    await clickFig(page, "hypatia", 0);
    await expect(page.locator("#crew-bubble")).toContainText(own.hypatia[0]);
  });

  test("hahmon alla oleva linkki toimii eikä klikkaus anna kommenttia", async ({ page }) => {
    await page.goto("haku/"); await ready(page);
    await page.waitForFunction(() => (window as any).aiKoulu.crew.figs.length === 3);
    await page.evaluate(() => { const a = document.createElement("a"); a.href = "#alla"; a.id = "alla-linkki"; a.style.cssText = "position:fixed;inset:0;z-index:29"; document.body.append(a); });
    const p = await figPoint(page, "heron");
    if (isMobile(page)) await page.touchscreen.tap(p.x, p.y); else await page.mouse.click(p.x, p.y);
    await page.waitForFunction(() => location.hash === "#alla");
    expect((await state(page)).crew.line).toBeNull();
  });

  test("kommentit saa näppäimistöllä Kysy-ikkunasta, myös piilotetuilta hahmoilta", async ({ page }) => {
    await page.goto("ai-architecture/05-rag/"); await ready(page);
    const own = await comments(page);
    await page.locator("#ask-btn").click();
    await page.locator("#crew-toggle").click();
    const b = page.locator("#ask-who button", { hasText: "Ktesibios" });
    await b.focus();
    for (const text of own.ktesibios.slice(0, 2)) { await page.keyboard.press("Enter"); await expect(page.locator("#ask-log li").last()).toContainText(text); }
    await expect(b).toBeFocused();
  });

  test("Kysy antaa vinkit vuorotellen ja linkittää lukuun 15", async ({ page }) => {
    await page.goto(""); await ready(page);
    await page.locator("#ask-btn").click();
    const chip = page.locator("#ask-chips button", { hasText: "vinkki" });
    await chip.click();
    const first = page.locator("#ask-log li").last();
    await expect(first).toContainText("Sama agentti voi olla aamulla konsultti");
    await expect(first.locator("a")).toHaveAttribute("href", /ai-architecture\/15-autonomiset-agentit\/$/);
    await chip.click();
    await expect(page.locator("#ask-log li").last()).toContainText("Toteuta taso lupasääntöinä");
    expect((await state(page)).ask.tips).toBe(2);
  });

  test("Kysy vastaa paikallisesti, tuntematon kysymys saa rehellisen vastauksen, piilotus tallentuu", async ({ page }) => {
    await page.goto(""); await ready(page);
    await page.locator("#ask-btn").click();
    await page.locator("#ask-chips button", { hasText: "tiivistys" }).click();
    await expect(page.locator("#ask-log li").last()).toContainText("Kontekstin hallinta");
    await page.locator("#ask-q").fill("kuinka monta kuuta Jupiterilla on");
    await page.locator("#ask-q").press("Enter");
    await expect(page.locator("#ask-log li").last()).toContainText("En tunnista kysymystä");
    await page.locator("#crew-toggle").click();
    await expect(page.locator("#crew-toggle")).toHaveAttribute("aria-pressed", "true");
    await page.reload(); await ready(page);
    expect((await state(page)).crew.hidden).toBe(true);
    await expect(page.locator("#crew")).toBeHidden();
  });
});

// Jokainen uusi demo hydratoituu ja reagoi: tilarivi muuttuu ensimmäisestä toiminnosta.
const DEMO_PAGES: [string, string, "range" | { click: string } | "radio"][] = [
  ["ai-architecture/02-mallimaisema/", "CostCalculator", "range"],
  ["ai-architecture/04-api-sovellukset/", "ToolCallStepper", { click: "Seuraava vaihe" }],
  ["ai-architecture/06-hienosaato/", "LoraCalculator", "range"],
  ["ai-architecture/09-agentin-tyokalut/", "IntegrationGraph", "range"],
  ["ai-architecture/10-koodausagentit/", "VerifyLoop", { click: "Seuraava askel" }],
  ["ai-architecture/11-evalit/", "PassKChart", "range"],
  ["ai-architecture/12-infrastruktuuri/", "KvCacheCalculator", "range"],
  ["ai-architecture/13-luotettavuus/", "BackoffSimulator", "range"],
  ["ai-architecture/14-viitearkkitehtuurit/", "ArchitecturePicker", { click: "Tehtävä vaatii useita askeleita" }],
  ["ai-architecture/15-autonomiset-agentit/", "ChainReliability", "range"],
  ["ai-architecture/16-botit-ja-graafit/", "BotLoopSimulator", { click: "Yksi omistaja vastaa ihmiselle" }],
  ["ai-architecture/17-owasp-top-10/", "DefenseLab", { click: "Vähimmät oikeudet" }],
  ["ai-architecture/18-tuotantovalvonta/", "CanaryRelease", "range"],
  ["ui-ux/01-hcd/", "ProblemDiscovery", "range"],
  ["ui-ux/06-modern-ui/", "ContainerQueryDemo", "range"],
  ["ui-ux/07-ai-ux/", "StreamingDemo", "range"],
  ["ui-ux/08-ux-research/", "SusCalculator", "radio"],
  ["ui-ux/09-tools/", "TokenPipeline", "range"],
];

test.describe("Uudet demot", () => {
  for (const [path, name, action] of DEMO_PAGES) {
    test(`${name} reagoi: /${path}`, async ({ page }) => {
      await page.goto(path);
      const demo = page.locator(`[data-attn="demo:${name}"] >> visible=true`), status = demo.locator("[role=status]");
      await hydrated(page, `[data-attn="demo:${name}"] .demo`);
      const before = await status.innerText();
      if (action === "range") { const r = demo.locator("input[type=range]").first(); await r.focus(); await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); }
      else if (action === "radio") await demo.locator("fieldset").first().locator("label", { hasText: "5" }).click();
      else await demo.getByRole("button", { name: action.click }).click();
      await expect.poll(() => status.innerText()).not.toBe(before);
      expect(await overflow(page)).toBeLessThanOrEqual(0);
    });
  }

  // Vika: "Aloita alusta" oli englanniksikin suomeksi, ja se vaihtoi ongelmalistan suomenkieliseksi
  test("saavutettavuuslabra pysyy englanninkielisenä, kun sen aloittaa alusta", async ({ page }) => {
    await page.goto("ui-ux/04-accessibility/"); await ready(page);
    await page.locator("#lang-btn").click();
    await hydrated(page, '[data-attn="demo:AccessibilityLab"] form');
    const demo = page.locator('[data-attn="demo:AccessibilityLab"] >> visible=true');
    await demo.getByRole("button", { name: "Missing label" }).click();
    await expect(demo).toContainText("Problems found: 1/");
    await demo.getByRole("button", { name: "Start over" }).click();
    await expect(demo).toContainText("Problems found: 0/");
    await expect(demo.getByRole("button", { name: "Missing label" })).toBeVisible();
  });

  // Vika: myös väärän kohteen painallus kirjattiin mittaukseksi
  test("Hickin peli mittaa vain oikean kohteen painallukset", async ({ page }) => {
    await page.goto("ui-ux/03-interaction-design/");
    await hydrated(page, '[data-attn="demo:HicksLawGame"] button');
    const demo = page.locator('[data-attn="demo:HicksLawGame"] >> visible=true');
    await demo.getByRole("button", { name: "Aloita peli" }).click();
    await demo.getByRole("button", { name: /^\d+$/ }).first().click();
    await expect(demo.getByRole("button", { name: "kohde" })).toBeVisible();
    await expect(demo).not.toContainText("Reaktioajat");
    await demo.getByRole("button", { name: "kohde" }).click();
    await expect(demo).toContainText("Reaktioajat");
  });

  test("demot toistavat lukujen esimerkit: 110 $ (luku 2), 26,2 Gt (luku 12), 84 % (UI/UX 1)", async ({ page }) => {
    for (const [path, name, text] of [["ai-architecture/02-mallimaisema/", "CostCalculator", "110 $ päivässä"], ["ai-architecture/12-infrastruktuuri/", "KvCacheCalculator", "yhteensä 26,2 Gt"], ["ui-ux/01-hcd/", "ProblemDiscovery", "84 % ongelmista"]]) {
      await page.goto(path);
      await hydrated(page, `[data-attn="demo:${name}"] .demo`);
      await expect(page.locator(`[data-attn="demo:${name}"] [role=status] >> visible=true`)).toContainText(text);
    }
  });

  test("koodiesimerkki ei näy demona: UI/UX-luku 6 näyttää vain oikean demon", async ({ page }) => {
    await page.goto("ui-ux/06-modern-ui/");
    await expect(page.locator(".chapter-head")).not.toContainText("Demo: Tokenisointi");
    await expect(page.locator(".chapter-head")).toContainText("Demo: Container query");
  });
});

// Vanhemmat demot: ohjain, näppäimet ja teksti, joka tuloksessa näkyy
const OLD_DEMOS: [string, string, { role: "button" | "textbox"; name: string | RegExp; type?: string; expect: string | RegExp; then?: string }][] = [
  ["ai-architecture/01-kielimalli/", "TokenizerDemo", { role: "textbox", name: "Syötä tekstiä", type: "Tokenisaattori pilkkoo tämän pidemmän lauseen osiin.", expect: "tokenia" }],
  ["ai-architecture/03-kontekstin-hallinta/", "ContextDemo", { role: "button", name: "Tiivistä", expect: /%/ }],
  ["ai-architecture/05-rag/", "RAGPlayground", { role: "textbox", name: "Kysymys", type: "mitä on RAG", expect: "Haetut dokumentit" }],
  ["ai-architecture/07-multimodaalisuus/", "MultimodalComparison", { role: "button", name: /^Analysoi/, expect: "Huomiokartta" }],
  ["ai-architecture/08-agentit/", "AgentSimulation", { role: "button", name: "Mikä on sää Helsingissä?", expect: "Havainto" }],
  ["ui-ux/02-visual-trends/", "ContrastTool", { role: "button", name: "Harmaa & harmaa", expect: /AA/ }],
  ["ui-ux/03-interaction-design/", "HicksLawGame", { role: "button", name: "Aloita peli", then: "kohde", expect: "Reaktioajat" }],
  ["ui-ux/04-accessibility/", "AccessibilityLab", { role: "button", name: "Puuttuva label", expect: "Löydetyt ongelmat: 1/" }],
  ["ui-ux/05-performance/", "CLSDemo", { role: "button", name: "Lisää kuva", expect: "0.25" }],
  ["ui-ux/05-performance/", "SkeletonStudio", { role: "button", name: "Spinner", expect: "Spinner: kertoo" }],
];

test.describe("Jokainen demo näppäimistöllä ja vähennetyllä liikkeellä", () => {
  test("jokainen demo on testilistalla", () => {
    const files = fs.readdirSync("src/components/demo").map((f) => f.replace(".tsx", "")).filter((f) => !["kit", "ChapterQuiz", "TimeDial"].includes(f));
    expect([...DEMO_PAGES, ...OLD_DEMOS].map(([, name]) => name).sort()).toEqual(files.sort());
  });

  for (const [path, name, action] of [...DEMO_PAGES, ...OLD_DEMOS]) {
    test(`${name}: /${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      const sel = `[data-attn="demo:${name === "ContextDemo" ? "konteksti" : name}"]`, demo = page.locator(`${sel} >> visible=true`), live = demo.locator("[role=status], [role=log]");
      await hydrated(page, `${sel} :is(button, input)`);
      // Kohdistus demon alkuun ja siitä eteenpäin vain sarkaimella
      const tabTo = async (target: ReturnType<Page["locator"]>) => {
        await expect(target).toBeVisible();
        await demo.evaluate((e) => { (e as HTMLElement).tabIndex = -1; (e as HTMLElement).focus({ preventScroll: true }); });
        for (let i = 0; i < 40; i++) {
          await page.keyboard.press("Tab");
          if (await target.evaluate((e) => e === document.activeElement)) return;
        }
        throw new Error(`${name}: ohjaimeen ei pääse sarkaimella`);
      };
      const text = async () => (await live.allInnerTexts()).join("\n"), before = await text();
      if (action === "range") { await tabTo(demo.locator("input[type=range]").first()); await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); }
      else if (action === "radio") { await tabTo(demo.locator("input[type=radio]:checked").first()); await page.keyboard.press("ArrowRight"); }
      else if ("click" in action) { await tabTo(demo.getByRole("button", { name: action.click })); await page.keyboard.press("Enter"); }
      else {
        await tabTo(demo.getByRole(action.role, { name: action.name }).first());
        if (action.type) await page.keyboard.type(action.type);
        await page.keyboard.press("Enter");
        if (action.then) { await tabTo(demo.getByRole("button", { name: action.then })); await page.keyboard.press("Enter"); }
        await expect(demo).toContainText(action.expect);
      }
      // Tulos ilmoitetaan myös ruudunlukijalle (WCAG 4.1.3)
      await expect.poll(text).not.toBe(before);
      // Mikään ei jää liikkeeseen: ei toistuvia CSS-animaatioita eikä SVG:n <animate>-elementtejä
      expect(await demo.evaluate((e) => e.querySelectorAll("animate").length + e.getAnimations({ subtree: true }).filter((a) => a.playState === "running" && Number(a.effect?.getComputedTiming().activeDuration) > 100).length)).toBe(0);
      expect(await overflow(page)).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("Aikakehä ja demot", () => {
  test("vuosiliukusäädin sytyttää käsitteet ja seuraava käsite etenee järjestyksessä", async ({ page }) => {
    await page.goto("aikakehae/");
    await hydrated(page, "#kehae-vuosi");
    const slider = page.locator("#kehae-vuosi");
    await slider.fill("2017");
    await expect(page.getByText(/Vuoteen 2017 mennessä \d+ \/ 28 käsitettä/)).toBeVisible();
    await page.getByRole("button", { name: "Seuraava käsite" }).click();
    await expect(page.locator("#kehae-h")).toHaveText("Koodausagentit");
    await expect(page.locator("output[for=kehae-vuosi]")).toHaveText("2025");
  });

  test("lähteet: aikakehän käsite, sanaston termi ja visan perustelu linkittävät references.jsonin lähteeseen", async ({ page }) => {
    await page.goto("aikakehae/");
    await hydrated(page, "#kehae-vuosi");
    await page.locator("#kehae-vuosi").fill("2017");
    await page.getByRole("button", { name: "Seuraava käsite" }).click();
    await expect(page.locator(".kehae-card a.ref >> visible=true")).toHaveText(["Anthropic 2025", "OpenAI 2025"]);

    await page.goto("sanasto/#react"); await ready(page);
    await page.locator("#react summary").click();
    await expect(page.locator("#react a.ref")).toHaveText(["Yao 2022"]);

    await page.goto("ai-architecture/01-kielimalli/"); await ready(page);
    const quiz = "[data-attn='quiz:ChapterQuiz'] >> visible=true";
    await hydrated(page, "[data-attn='quiz:ChapterQuiz'] button");
    await page.locator(quiz).getByRole("button", { name: "Aloita visa" }).click();
    await page.locator(quiz).getByRole("button").first().click();
    await expect(page.locator(quiz).locator("a.ref")).toHaveText(["Petrov 2023"]);
  });

  test("Kontekstidemo: vuoro kasvattaa syötettä, kehotteen muutos nollaa välimuistin", async ({ page }) => {
    await page.goto("ai-architecture/03-kontekstin-hallinta/");
    await hydrated(page, ".demo");
    const status = page.locator(".demo [role=status] >> visible=true");
    await expect(status).toContainText("Syöte 50 % ikkunasta");
    await page.getByRole("button", { name: "Lisää keskusteluvuoro" }).click();
    await expect(status).toContainText("Syöte 58 % ikkunasta");
    await page.getByRole("button", { name: "Muuta järjestelmäkehotetta" }).click();
    await expect(status).toContainText("josta välimuistista 0 %");
    await page.getByRole("button", { name: "Tiivistä historia" }).click();
    await expect(status).toContainText("josta välimuistista 22 %");
  });

  test("luku merkitään luetuksi, ja etusivu tarjoaa jatkamista", async ({ page }) => {
    await page.goto("ai-architecture/03-kontekstin-hallinta/"); await ready(page);
    await page.locator(".pager").scrollIntoViewIfNeeded();
    await page.waitForFunction(() => (window as any).aiKoulu.read === "ai-architecture/03-kontekstin-hallinta/");
    await page.goto(""); await ready(page);
    await expect(page.locator(".continue")).toBeVisible();
    await expect(page.locator(".continue-title")).toHaveText("Luku 3 · Kontekstin hallinta");
    await expect(page.locator('[data-path="ai-architecture/03-kontekstin-hallinta/"] .read')).toBeVisible();
  });
});

// Kielivalinta: sama osoite, kieli vaihtuu selaimessa ja tallentuu. Englanninkielisten otsikoiden id:t alkavat "en-".
test.describe("Kieli", () => {
  const en = (page: Page) => page.addInitScript(() => { try { localStorage.setItem("ai-koulu-lang", "en"); } catch {} });

  test("vaihto englantiin ja takaisin: otsikko, lang-attribuutti ja välilehden nimi; valinta säilyy uudelleenlatauksessa", async ({ page }) => {
    await page.goto("ai-architecture/03-kontekstin-hallinta/"); await ready(page);
    // Otsikossa ovat molemmat kielet; näkyvä teksti luetaan innerTextistä
    const h1 = () => page.locator("h1").evaluate((e) => (e as HTMLElement).innerText);
    await expect.poll(h1).toBe("Kontekstin hallinta");
    await page.locator("#lang-btn").click();
    await expect.poll(h1).toBe("Context engineering");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page).toHaveTitle(/^Context engineering/);
    await expect(page.getByRole("button", { name: /^FI\b.*switch the language to Finnish$/ })).toBeVisible();
    await page.reload(); await ready(page);
    await expect.poll(h1).toBe("Context engineering");
    expect((await state(page)).lang).toBe("en");
    await page.locator("#lang-btn").click();
    await expect.poll(h1).toBe("Kontekstin hallinta");
    await expect(page.locator("html")).toHaveAttribute("lang", "fi");
  });

  test("englanninkielinen sisällysluettelo osoittaa näkyviin otsikoihin, ja suomenkieliset ovat piilossa", async ({ page }) => {
    await en(page);
    await page.goto("ai-architecture/03-kontekstin-hallinta/"); await ready(page);
    if (isMobile(page)) await page.locator(".toc-wrap[data-l=en] summary").click();
    const link = page.locator(".toc-wrap[data-l=en] .toc a").first();
    await expect(link).toHaveAttribute("href", /^#en-/);
    const id = (await link.getAttribute("href"))!.slice(1);
    await expect(page.locator(`[id="${id}"]`)).toBeVisible();
    await expect(page.locator(".mdx[data-l=fi]")).toBeHidden();
    await expect(page.locator(".mdx[data-l=en] h2").first()).toContainText("3.1 The context window");
  });

  test("demo toimii englanniksi ja muotoilee luvut englantilaisittain", async ({ page }) => {
    await en(page);
    await page.goto("ai-architecture/02-mallimaisema/"); await ready(page);
    const demo = page.locator(".mdx[data-l=en] [data-attn='demo:CostCalculator']");
    await hydrated(page, ".mdx[data-l=en] [data-attn='demo:CostCalculator'] .demo");
    await expect(demo.locator("[role=status]")).toContainText("$110 per day");
  });

  test("Kysy vastaa englanniksi ja linkittää englanninkieliseen sanastoon; insinöörien painike vaihtaa kieltä", async ({ page }) => {
    await en(page);
    await page.goto(""); await ready(page);
    await page.locator("#ask-btn").click();
    await page.locator("#ask-chips button", { hasText: "What is compaction?" }).click();
    const last = page.locator("#ask-log li").last();
    await expect(last).toContainText("Context engineering");
    await expect(page.locator("#ask-log a[href*='sanasto/#en-compaction']")).toHaveCount(1);
    await expect(page.locator("#crew-toggle")).toHaveText(/engineers/);
  });

  test("sanaston englanninkielinen ankkuri osuu termiin", async ({ page }) => {
    await en(page);
    await page.goto("sanasto/#en-compaction"); await ready(page);
    await expect(page.locator("#en-compaction h2")).toHaveText("Compaction");
    await expect(page.locator("#en-compaction")).toBeInViewport();
  });
});
