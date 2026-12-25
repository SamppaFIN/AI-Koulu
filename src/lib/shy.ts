// Tavutusvihje (U+00AD) yhdyssanan saumaan: pitkä otsikkosana ei mahdu 390 px:n näytölle, eivätkä kaikki selaimet osaa tavuttaa suomea.
const SEAMS = /(?<=\p{L}{4})(?=suunnittelu|mallit|arkkitehtuuri|järjestelm|modaali|agentit|vaikutus|liittym|struktuuri|structure|tehtuur|tavuus)/giu;
export const shy = (title: string) => title.replace(SEAMS, "\u00AD");
