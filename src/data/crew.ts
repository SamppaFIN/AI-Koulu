// Kolme insinööriä. Jokainen repliikki on joko sudenkuoppa (Ktesibios), mekanismi (Heron) tai rajaus (Hypatia),
// eikä mikään repliikki toista lukutekstiä. `re` kertoo, kenelle repliikki vastaa.

export type Who = 'ktesibios' | 'heron' | 'hypatia';
export type Line = { who: Who; text: string; re?: string };

export const PERSONAS: Record<Who, { name: string; role: string; color: string }> = {
  ktesibios: { name: 'Ktesibios', role: 'humoristi · käytännön sudenkuopat', color: 'oklch(0.82 0.13 85)' },
  heron: { name: 'Heron', role: 'tekninen · miten mekanismi toimii', color: 'oklch(0.84 0.11 200)' },
  hypatia: { name: 'Hypatia', role: 'filosofi ja kriitikko · rajat ja oletukset', color: 'oklch(0.80 0.10 300)' },
};

const k = (text: string, re?: string): Line => ({ who: 'ktesibios', text, re });
const h = (text: string, re?: string): Line => ({ who: 'heron', text, re });
const y = (text: string, re?: string): Line => ({ who: 'hypatia', text, re });

export const LINES: Record<string, Line[]> = {
  welcome: [
    k('Hei, olen Ktesibios. Kerron, mihin tässä aiheessa yleensä kompastutaan.'),
    h('Minä olen Heron. Selitän, miten mekanismi toimii ja millä ehdoilla.'),
    y('Ja minä olen Hypatia. Kysyn, milloin menetelmä ei päde ja miten sen voi mitata.'),
    k('Osoita lukua, demoa tai kaaviota, niin kerromme siitä. Kysy-painikkeesta voit kysyä suoraan.'),
  ],
  hero: [
    h('Taustan astrolabi on SVG-piirros, ja sen päällä WebGL-shaderi piirtää valon. Ilman WebGL:ää näet pelkän piirroksen.'),
    k('Alidadi eli viivain kääntyy osoittimen suuntaan. Se on ainoa asia, joka tässä liikkuu käskystäsi.', 'Heron'),
  ],
  parts: [
    k('Moni hyppää suoraan agentteihin. Ilman lukuja 1–3 agentin virheitä on vaikea selittää.'),
    h('Osat etenevät kerroksittain: malli, sen ympärille rakennettu sovellus, agentti ja lopuksi tuotanto.', 'Ktesibios'),
    y('Järjestys on yksi mahdollinen. Jos olet jo tehnyt RAG-toteutuksen, aloita siitä ja palaa perusteisiin tarvittaessa.', 'Heron'),
  ],
  uiux: [
    h('UI/UX-luvut ovat erillinen kokonaisuus. Luku 7 sitoo ne tekoälyyn: generatiivinen ja interaktiivinen UI chatissa.'),
    k('Saavutettavuusluku on se, jonka moni ohittaa ja jonka puute löytyy ensimmäisenä auditoinnissa.', 'Heron'),
  ],
  kehae: [
    h('Kehän asteikko ei ole lineaarinen. Vuodet 2020–2026 saavat saman kaaren kuin kaikki sitä edeltänyt.'),
    k('Kreikkalaiset kirjaimet loppuvat vuoteen 2017. Sen jälkeen reunalla on tokeneita.', 'Heron'),
    y('Tähti syttyy julkaisuvuonna. Kehä ei kerro, milloin käsitteestä tuli käytäntöä tai mikä niistä hylättiin.', 'Ktesibios'),
  ],
  sanasto: [
    h('Sanaston termit ovat samat kuin luvuissa. Luvun tekstissä termin lyhyt määritelmä aukeaa osoittimella tai fokuksella, ja siitä pääsee tänne.'),
    y('Määritelmä ei ole ymmärrys. Kokeile selittää termi ääneen ennen kuin luet määritelmän.', 'Heron'),
  ],
  'ch:ai-architecture/03-kontekstin-hallinta': [
    k('Yleinen virhe: aikaleima järjestelmäkehotteen alussa. Etuliite muuttuu joka kutsulla, eikä välimuisti osu koskaan.'),
    h('Siirrä muuttuva tieto viimeiseen viestiin. Välimuisti vertaa etuliitettä, joten kaikki ennen ensimmäistä eroa voidaan lukea välimuistista.', 'Ktesibios'),
    y('Kompaktointi on häviöllistä. Mitä tiivistelmästä puuttuu, sitä malli ei voi enää käyttää. Testaa samoilla tehtävillä ennen ja jälkeen.', 'Heron'),
  ],
  'demo:konteksti': [
    k('Lisää vuoroja, kunnes ikkuna täyttyy. Huomaa, että kehote kasvaa joka vuorolla, vaikka kysymys olisi lyhyt.'),
    h('Paina sitten Muuta järjestelmäkehotetta. Etuliite muuttuu, ja välimuistista luettava osuus putoaa nollaan.', 'Ktesibios'),
    y('Demo laskee osuuksia, ei millisekunteja tai euroja. Todelliset luvut riippuvat mallista ja palvelusta, ja ne ovat luvussa 2.', 'Heron'),
  ],

  // Agenttiluvut 8–13: käytännön vinkit, jotka johtavat kohti lukua 15
  'ch:ai-architecture/08-agentit': [
    k('Rakenna ensimmäinen agenttisi ilman kehystä. Kun silmukka on omaa koodiasi, näet, mitä jokainen askel maksaa ja missä se jumittuu.'),
    h('Tarkista pysäytysehdot ennen jokaista mallikutsua, älä vasta silmukan lopussa. Muuten viimeinen kutsu ylittää budjetin.', 'Ktesibios'),
    y('Kun agentin pitäisi tehdä töitä tunteja yksin, pelkkä silmukka ei riitä. Luku 15 kertoo, mitä sen ympärille tarvitaan.', 'Heron'),
  ],
  'fig:AgentWorkflowDiagram': [
    h('Havainto jää kontekstiin, ja jokainen seuraava kutsu lähettää sen uudelleen. Pitkässä silmukassa jokainen havainto kasvattaa kaikkien myöhempien kutsujen hintaa.'),
    k('Lyhennä työkalun tuloste ennen kuin palautat sen mallille. Tuhannen rivin loki auttaa harvoin enemmän kuin kymmenen olennaista riviä.', 'Heron'),
  ],
  'demo:AgentSimulation': [
    k('Simulaation tulokset on kirjoitettu valmiiksi. Oikea haku voi palauttaa tyhjää tai väärää, ja silmukan pitää kestää sekin.'),
    h('Kirjaa jokainen askel samassa muodossa: päätös, työkalukutsu ja tulos. Samasta lokista tulee myöhemmin evalin aineisto.', 'Ktesibios'),
  ],
  'ch:ai-architecture/09-agentin-tyokalut': [
    h('Työkalun kuvaus on osa kehotetta. Kirjoita siihen yhtä tarkasti, milloin työkalua ei pidä käyttää, kuin milloin pitää.'),
    k('Jokainen lisätty MCP-palvelin kasvattaa kontekstia ja hyökkäyspintaa. Ota käyttöön vain ne, joita tehtävä oikeasti tarvitsee.', 'Heron'),
    y('Eilen hyväksytty etätyökalu voi toimia tänään toisin. Tarkista kuvaus ja oikeudet uudelleen, kun palvelin päivittyy.', 'Ktesibios'),
  ],
  'ch:ai-architecture/10-koodausagentit': [
    k('Jos agentti ajaa komentoja kysymättä, aja se kontissa. Silloin pahinkin komento rikkoo vain kontin.'),
    h('Muotoile tarkistusten tuloste mallille: lyhyt yhteenveto ruudulle, yksityiskohdat tiedostoon ja jokainen virhe omalle rivilleen.', 'Ktesibios'),
    y('Koodaus on helpoin paikka harjoitella autonomiaa, koska testit ovat valmis tarkistaja. Muilla aloilla tarkistaja pitää rakentaa itse.', 'Heron'),
  ],
  'ch:ai-architecture/11-evalit': [
    y('Pitkän ajon evalissa yksi onnistumisluku ei riitä. Mittaa myös kesto, kustannus ja se, kuinka monta kertaa ihminen joutui puuttumaan.'),
    h('Pisteytä lopputila, älä polkua. Agentti voi löytää eri reitin kuin odotit ja päätyä silti oikeaan tulokseen.', 'Hypatia'),
    k('Kun tulos paranee yllättäen paljon, tarkista ensin, huijasiko agentti. Hyvä uutinen on usein mittausvirhe.', 'Heron'),
  ],
  'ch:ai-architecture/13-luotettavuus': [
    k('Lupakysely, joka hyväksytään aina, on pelkkä hidaste. Siirrä raja hiekkalaatikkoon.'),
    h('Agentti ei tarvitse tunnuksia itse. Välityspalvelin voi lisätä ne pyyntöön ajoympäristön ulkopuolella.', 'Ktesibios'),
    y('Tarkista tappava kolmikko jokaisesta agentista erikseen, myös aliagenteista. Kolmikko voi syntyä vasta, kun agentit välittävät dataa toisilleen.', 'Heron'),
  ],

  // Luku 15: autonomiset agenttijärjestelmät. vinkki:-avaimet ovat luvun MDX:ssä, ja Kysy käyttää niitä vinkkeinä.
  'ch:ai-architecture/15-autonomiset-agentit': [
    k('Tavallisin ensimmäinen kokemus: agentti raportoi kolmen tunnin jälkeen kaiken valmiiksi, eikä mikään käynnisty. Päätä ensin, kuka toteaa työn valmiiksi.'),
    h('Valjaiden runko on lyhyt: silmukka, tilatiedostot ja tarkistus. Vaikein niistä on tarkistus, koska sen pitää toimia ilman ihmistä.', 'Ktesibios'),
    y('Kysy ennen rakentamista, kuinka kauan virhe saa elää ennen kuin joku huomaa sen. Vastaus kertoo, mille autonomian tasolle järjestelmä kuuluu.', 'Heron'),
  ],
  'fig:AutonomousHarnessDiagram': [
    h('Kaaviossa ei ole muistia mallin sisällä. Kaikki, mitä seuraava istunto tietää, se lukee tiedostoista.'),
    k('Jos istunto kaatuu kesken, jatkat viimeisestä commitista. Commitoi pieninä paloina, niin menetät vähemmän.', 'Heron'),
    y('Ajo päättyy joko valmiiseen listaan tai rajaan. Kirjaa aina, kumpi sen pysäytti, koska ne tarkoittavat eri asiaa.', 'Ktesibios'),
  ],
  'vinkki:autonomiataso': [
    k('Sama agentti voi olla aamulla konsultti ja illalla tarkkailija. Autonomian taso kuuluu tehtävälle, ei agentille.'),
    h('Toteuta taso lupasääntöinä: mitkä työkalut ajetaan kysymättä, mitkä vaativat hyväksynnän ja mitkä on estetty kokonaan.', 'Ktesibios'),
    y('Tarkkailijatasolla käyttäjän ainoa keino on pysäyttää. Kokeile pysäytystä oikeasti ennen kuin luotat siihen.', 'Heron'),
  ],
  'vinkki:tila': [
    k('Edistymisloki on hyödytön, jos kukaan ei lue sitä. Laita lokin lukeminen istunnon ensimmäiseksi askeleeksi.'),
    h('Ominaisuuslistan voi suojata koodissa: hook tai CI-tarkistus hylkää muutoksen, joka koskee muuta kuin läpäisykenttää.', 'Ktesibios'),
    y('Ominaisuuslista kertoo, mitä pyydettiin, ei sitä, mitä tarvitaan. Lue se itse ennen ensimmäistä ajoa, koska listan virhe toistuu joka istunnossa.', 'Heron'),
  ],
  'vinkki:muisti': [
    h('Erota muistissa havainto ja tulkinta. Kirjaa, mitä tapahtui, ja linkki transkriptiin, ei pelkkää johtopäätöstä.'),
    k('Muistikansio kasvaa helposti satoihin tiedostoihin. Avaa se välillä itse: jos et löydä sieltä mitään, tuskin agenttikaan löytää.', 'Heron'),
    y('Muisti tekee virheestä pysyvän. Päätä etukäteen, kuka saa poistaa muistiinpanon ja millä perusteella.', 'Ktesibios'),
  ],
  'vinkki:arvioija': [
    k('Älä anna arvioijalle samaa kehotetta kuin tekijälle. Muuten maksat kahdesta kehujasta.'),
    h('Kalibroi arvioija esimerkeillä: anna sille hyvä ja huono tulos pisteineen ja tarkista, että se pisteyttää uudet tulokset samoin kuin ihminen.', 'Ktesibios'),
    y('Mittaa arvioijan hyöty: aja sama tehtäväjoukko arvioijan kanssa ja ilman. Jos ero on kohinaa, arvioija on pelkkä kustannus.', 'Heron'),
  ],
  'vinkki:monta-agenttia': [
    h('Tiedostolukko gitissä on halpa tapa varata tehtävä, koska synkronointi paljastaa päällekkäisen varauksen. Erillistä koordinointipalvelua ei tarvita.'),
    k('Rinnakkaiset agentit samassa virheessä maksavat saman laskun moneen kertaan. Jaa ongelma ensin osiin, jotka voivat epäonnistua erikseen.', 'Heron'),
    y('Ilman orkestroijaa kukaan ei omista kokonaisuutta. Jonkun, ihmisen tai agentin, tehtävä on varmistaa, että osat toimivat yhdessä.', 'Ktesibios'),
  ],
  'vinkki:eristys': [
    k('Testaa hiekkalaatikko kuin hyökkääjä: pyydä agenttia lukemaan tiedosto työhakemiston ulkopuolelta ja lähettämään se ulos. Molempien pitää epäonnistua.'),
    h('Tarkista symboliset linkit ennen polun hyväksymistä. Polku voi näyttää olevan sallitussa kansiossa, vaikka linkki osoittaa sen ulkopuolelle.', 'Ktesibios'),
    y('Eristys rajaa vahingon, mutta ei kerro, tekikö agentti oikein. Siihen tarvitset yhä tarkistajan.', 'Heron'),
  ],
  'vinkki:rakennusjarjestys': [
    h('Kirjoita jokaiselle rakennusvaiheelle testi ennen toteutusta. Eristys on esimerkiksi valmis, kun agentin yritys ottaa yhteys kiellettyyn osoitteeseen epäonnistuu.'),
    k('Yleisin oikopolku on käynnistää monta agenttia ennen kuin valmiin määritelmä on kirjoitettu. Tuloksena on vain enemmän keskeneräistä.', 'Heron'),
    y('Rakennusjärjestys ei kerro, riittääkö se. Arvioi lopuksi, kenelle virhe aiheuttaa haittaa ja kuka sen huomaa.', 'Ktesibios'),
  ],
};
