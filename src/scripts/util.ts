// Yhteiset apufunktiot selainskripteille
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// Pienet kirjaimet ja ääkköset ilman pisteitä, jotta "Mitä" ja "mita" täsmäävät
export const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
// Valittu kieli (html[data-lang], ks. src/lib/i18n.ts)
export const lang = (): "fi" | "en" => (document.documentElement.dataset.lang === "en" ? "en" : "fi");
