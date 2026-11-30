import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "../dist");

// Hae kaikki HTML-tiedostot dist-kansiosta
function getAllPages(): string[] {
  const pages: string[] = [];
  function walk(dir: string) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        walk(fullPath);
      } else if (file.endsWith(".html")) {
        pages.push(path.relative(distDir, fullPath).replace(/\\/g, "/"));
      }
    }
  }
  walk(distDir);
  return pages;
}

const pages = getAllPages();

// Sama tarkistus kummallakin kielellä: englanti valitaan selaimen tallennuksella ennen sivun latausta
for (const lang of ["fi", "en"]) test.describe(`Accessibility checks (${lang})`, () => {
  for (const pagePath of pages) {
    test(`${pagePath} should have no critical a11y violations`, async ({ page }) => {
      if (lang === "en") await page.addInitScript(() => { try { localStorage.setItem("ai-koulu-lang", "en"); } catch {} });
      // Sivu haetaan preview-palvelimelta, jotta base-polku ja tyylit latautuvat
      await page.goto(pagePath.replace(/index\.html$/, ""), { waitUntil: "networkidle" });

      const results = await new AxeBuilder({ page }).analyze();

      // Vain kriittiset ja vakavat virheet estävät testin
      const criticalViolations = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );

      if (criticalViolations.length > 0) {
        console.log(`\n❌ ${pagePath}: ${criticalViolations.length} kriittistä/vakavaa ongelmaa`);
        for (const v of criticalViolations) {
          console.log(`  - ${v.id}: ${v.help}`);
          console.log(`    Tags: ${v.tags.join(", ")}`);
        }
      }

      expect(criticalViolations.length).toBe(0);
    });
  }
});
