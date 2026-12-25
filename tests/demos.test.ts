import { describe, it, expect } from "vitest";
import { ATTACKS, CONTROLS, attackStop, botLoop, canary, canarySeen, cost, lora, integrations, passAtK, passHatK, stdErr, kvBytes, responseTime, backoff, retryTimes, histogram, chain, discovered, susScore, hslToRgb, toHex } from "../src/lib/demos";

// Demojen kaavat tuottavat samat luvut kuin lukujen tekstin esimerkit.
describe("demojen laskenta lukujen esimerkeillä", () => {
  it("luku 2.4: 110 $ päivässä ja välimuistilla 62,5 $", () => {
    expect(cost({ calls: 10_000, nIn: 3000, nOut: 500, nCached: 0, pIn: 2, pOut: 10, pCached: 0.1 }).total).toBeCloseTo(110);
    expect(cost({ calls: 10_000, nIn: 3000, nOut: 500, nCached: 2500, pIn: 2, pOut: 10, pCached: 0.1 }).total).toBeCloseTo(62.5);
  });
  it("luku 6.2: LoRA pienentää koulutettavia parametreja kertoimeen r(d + k) / dk", () => {
    expect(lora(4096, 4096, 8)).toEqual({ full: 16_777_216, lora: 65_536, ratio: 65_536 / 16_777_216 });
  });
  it("luku 9.1: M · N ja M + N", () => expect(integrations(4, 6)).toEqual({ pairs: 24, protocol: 10 }));
  it("luku 11.4–11.5: 0,75³ ≈ 0,42 ja SE ≈ 0,057", () => {
    expect(passHatK(0.75, 3)).toBeCloseTo(0.42, 2);
    expect(passAtK(0.75, 1)).toBeCloseTo(0.75);
    expect(stdErr(0.8, 50)).toBeCloseTo(0.057, 3);
  });
  it("luku 12: 262 144 tavua tokenia kohden, 100 000 tokenia noin 26 Gt; 500 tokenia 20 ms:n TPOT:lla noin 10 s", () => {
    const one = kvBytes({ layers: 64, kvHeads: 8, headDim: 128, bytes: 2, tokens: 1 });
    expect(one).toBe(262_144);
    expect(kvBytes({ layers: 64, kvHeads: 8, headDim: 128, bytes: 2, tokens: 100_000 }) / 1e9).toBeCloseTo(26.2, 1);
    expect(responseTime(0, 0.02, 500)).toBeCloseTo(9.98);
  });
  it("luku 13.6: viive kasvaa kaksinkertaiseksi ylärajaan asti; jitter levittää kutsut", () => {
    expect([0, 1, 2, 3, 10].map((i) => backoff(i, 100, 1000))).toEqual([100, 200, 400, 800, 1000]);
    const opts = { clients: 100, retries: 4, base: 100, cap: 10_000, seed: 1 };
    const peak = (jitter: boolean) => Math.max(...histogram(retryTimes({ ...opts, jitter }), 100, 3000).slice(1));
    expect(peak(false)).toBe(100); // ilman jitteriä kaikki uudelleenyritykset osuvat samaan jaksoon
    expect(peak(true)).toBeLessThan(peak(false));
    expect(retryTimes({ ...opts, jitter: true }).length).toBe(500); // sama määrä kutsuja, vain eri ajoitus
    // Demon mittari: vain uudelleenyritykset, 20 ms:n jaksot
    const peak20 = (jitter: boolean) => Math.max(...histogram(retryTimes({ ...opts, jitter }).filter((t) => t > 0), 20, 3200));
    expect(peak20(false)).toBe(100);
    expect(peak20(true)).toBeLessThan(50);
    expect(retryTimes({ ...opts, jitter: true })).toEqual(retryTimes({ ...opts, jitter: true })); // toistettava
  });
  it("luku 15.6: 0,95⁵⁰ ≈ 0,077 ja yhdellä uusinnalla ≈ 0,88", () => {
    expect(chain(0.95, 50)).toBeCloseTo(0.077, 3);
    expect(chain(0.95, 50, 1)).toBeCloseTo(0.882, 3);
  });
  it("luku 16.3: n · (n − 1)^(k − 1) ilman suojia; suojat rajaavat ketjun", () => {
    const free = (bots: number) => botLoop({ bots, rounds: 4, owner: false, mentionOnly: false, hopLimit: null }).perRound;
    expect(free(2)).toEqual([2, 2, 2, 2]);
    expect(free(3)).toEqual([3, 6, 12, 24]);
    expect(botLoop({ bots: 3, rounds: 6, owner: true, mentionOnly: true, hopLimit: 3 })).toMatchObject({ perRound: [1, 1, 1, 0, 0, 0], total: 3 });
    expect(botLoop({ bots: 3, rounds: 5, owner: false, mentionOnly: false, hopLimit: 3 }).perRound).toEqual([3, 6, 12, 0, 0]);
  });
  it("luku 17.3: kehotteen kielto ei katkaise mitään, jokaisella hyökkäyksellä on rakenteellinen suoja", () => {
    const ids = Object.keys(ATTACKS) as (keyof typeof ATTACKS)[];
    expect(ids.filter((id) => attackStop(id, ["prompt"]))).toEqual([]);
    expect(ids.filter((id) => !attackStop(id, CONTROLS))).toEqual([]);
    expect(attackStop("mail", ["approve"])).toEqual({ step: 3, by: "approve" });
    expect(attackStop("mail", ["approve", "rights"])).toEqual({ step: 2, by: "rights" }); // aiempi vaihe katkaisee ensin
    expect(CONTROLS.filter((c) => c !== "prompt" && !ids.some((id) => attackStop(id, [c])))).toEqual([]); // jokaisella muulla suojalla on tehtävä
  });
  it("luku 18.6: 5 %:n kanari paljastaa 1 %:n virheen kolmessa päivässä ja 15 väärän vastauksen jälkeen, kaikille kerralla 100", () => {
    const o = { calls: 10000, share: 0.05, graded: 0.2, fail: 0.01 };
    expect(canary(o).days).toBe(3);
    expect(canary(o).bad).toBeCloseTo(15, 6);
    expect(canary({ ...o, share: 1 })).toMatchObject({ days: 1, bad: 100 });
    expect(canarySeen(o, 2)).toBeLessThan(0.95);
    expect(canarySeen(o, 3)).toBeGreaterThanOrEqual(0.95);
    expect(canary({ ...o, share: 0.01 })).toMatchObject({ days: 15 }); // pienempi kanari: viisi kertaa hitaampi, vääriä vastauksia yhtä paljon
    expect(canary({ ...o, share: 0.01 }).bad).toBeCloseTo(15, 6);
  });
  it("luku 18.4: 299 vastausta riittää 1 %:n virheosuuden havaitsemiseen 95 %:n varmuudella, 298 ei", () => {
    const seen = (n: number) => canarySeen({ calls: n, share: 1, graded: 1, fail: 0.01 }, 1);
    expect(seen(299)).toBeGreaterThanOrEqual(0.95);
    expect(seen(298)).toBeLessThan(0.95);
  });
  it("UI/UX 1.4: viisi käyttäjää löytää noin 84 % ongelmista, kun L = 31 %", () => expect(discovered(0.31, 5)).toBeCloseTo(0.84, 2));
  it("UI/UX 8.2: SUS 0–100, neutraalit vastaukset 50", () => {
    expect(susScore(Array(10).fill(3))).toBe(50);
    expect(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1])).toBe(100);
    expect(susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5])).toBe(0);
  });
  it("HSL → heksa", () => {
    expect(toHex(hslToRgb(0, 1, 0.5))).toBe("#ff0000");
    expect(toHex(hslToRgb(240, 1, 0.5))).toBe("#0000ff");
    expect(toHex(hslToRgb(0, 0, 1))).toBe("#ffffff");
  });
});
