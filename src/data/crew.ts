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
    k('Osoita lukua tai demoa, niin kerromme siitä. Klikkaa meitä, niin saat kommentteja, ja Kysy-painikkeesta voit kysyä suoraan.'),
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
    y('Tiivistys on häviöllistä. Mitä tiivistelmästä puuttuu, sitä malli ei voi enää käyttää. Testaa samoilla tehtävillä ennen ja jälkeen.', 'Heron'),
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

  // Demot: vinkit, jotka lisäävät jotain luvun tekstiin ja demon tilariviin
  'demo:CostCalculator': [
    k('Unohdettu kuluerä on päättely. Päättelytokenit laskutetaan tulosteena, joten lisää ne tulostetokeneihin, jos malli päättelee.'),
    h('Hae todelliset tokenimäärät vastauksen usage-kentästä ja syötä ne laskuriin. Merkkimäärä ei ole sama kuin tokenimäärä (luku 1).', 'Ktesibios'),
    y('Laskuri olettaa jokaisen kutsun samankokoiseksi. Mittaa jakauma: harvat pitkät kutsut voivat maksaa enemmän kuin kaikki lyhyet yhteensä.', 'Heron'),
  ],
  'demo:ToolCallStepper': [
    h('Tarkista ennen suoritusta, että argumentit vastaavat skeemaa ja käyttäjän oikeuksia. Malli voi ehdottaa tilausnumeroa, jota käyttäjä ei omista.'),
    k('Jos jätät epäonnistuneen työkalun tuloksen pois, malli voi luulla kutsun onnistuneen. Palauta virhe aina tuloksena.', 'Heron'),
    y('Rajaa silmukan kierrokset. Malli, joka pyytää samaa työkalua yhä uudelleen, ei välttämättä lopeta itse.', 'Ktesibios'),
  ],
  'demo:LoraCalculator': [
    h('Aste r on hyperparametri. Aloita pienellä arvolla ja nosta vain, jos eval paranee; parametrit kasvavat suoraan r:n mukana.'),
    k('LoRA pienentää koulutettavia parametreja, mutta perusmallin painot pitää silti ladata muistiin. Siihen QLoRA tuo 4-bittisyyden.', 'Heron'),
    y('Pieni parametrimäärä ei takaa pientä vaikutusta. Tarkista hienosäädön jälkeen myös tehtävät, joita et kouluttanut.', 'Ktesibios'),
  ],
  'demo:IntegrationGraph': [
    k('Yhteinen protokolla ei poista työtä vaan siirtää sitä. Jokaisen palvelimen tietoturva ja päivitykset ovat yhä jonkun vastuulla.'),
    h('Laskelma on pahin tapaus. Jos sovellus tarvitsee vain osan järjestelmistä, integraatioita on vähemmän kuin M · N, ja protokollan etu pienenee.', 'Ktesibios'),
  ],
  'demo:VerifyLoop': [
    h('Jos koko testijoukko kestää kauan, anna agentille myös nopea komento, joka ajaa muutokseen liittyvät testit. Koko joukko ajetaan lopuksi.'),
    k('Ilman testejä agentin raportti on vain hyvin kirjoitettu toive.', 'Heron'),
    y('Testit kattavat vain sen, mitä joku muisti testata. Läpäisty joukko kertoo, ettei mikään tunnettu hajonnut.', 'Ktesibios'),
  ],
  'demo:PassKChart': [
    y('Valitse tunnusluku ennen kuin katsot tuloksia. Jälkikäteen valittu mittari näyttää helposti siltä, että muutos auttoi.'),
    h('Kaavat olettavat yritykset riippumattomiksi. Jos agentti epäonnistuu samassa tehtävässä aina samasta syystä, pass@k kasvaa hitaammin kuin käyrä näyttää.', 'Hypatia'),
    k('pass@k näyttää hyvältä esityksessä, pass^k asiakaspalautteessa.', 'Heron'),
  ],
  'demo:KvCacheCalculator': [
    h('Vaihda päiden määrä 64:stä 8:aan, niin välimuisti pienenee kahdeksasosaan. Tämä on GQA:n hyöty dekoodauksessa.'),
    k('Välimuisti varaa muistia koko keskustelun ajan. Pitkä konteksti vähentää samanaikaisia käyttäjiä niin kauan kuin keskustelu on auki.', 'Heron'),
    y('Laskuri ei sisällä mallin painoja eikä aktivaatioita. Todellinen tila välimuistille on aina pienempi kuin koko muisti.', 'Ktesibios'),
  ],
  'demo:BackoffSimulator': [
    k('Jitter ei vähennä kutsuja, se vain hajauttaa ne. Jos palvelu ei toivu, rajaa yritysten määrä ja käytä piirikatkaisijaa.'),
    h('Jos palvelin kertoo retry-after-otsakkeessa odotusajan, käytä sitä oman laskelmasi sijaan (luku 4).', 'Ktesibios'),
    y('Ilman jitteriä kuorma voi näyttää jaksolliselta palvelun viasta, vaikka rytmi tulee asiakkaista. Katso uudelleenyritysten ajoitus ennen johtopäätöstä.', 'Heron'),
  ],
  'demo:ArchitecturePicker': [
    y('Kun lisäät ominaisuuden, kysy myös, voiko sen poistaa. Jokainen poistettu työkalu on yksi riski vähemmän.'),
    h('Kirjaa valinnan perustelut. Kun malli vaihtuu, osa perusteista voi vanhentua, ja työnkulusta voi tulla yksi kutsu.', 'Hypatia'),
    k('Tappavasta kolmikosta helpoin poistettava on usein ulospäin viestintä: estä mielivaltaiset verkko-osoitteet.', 'Heron'),
  ],
  'demo:ChainReliability': [
    h('Sijoita tarkistus sinne, missä virhe on halpa korjata: heti askeleen jälkeen, ei vasta koko ajon lopussa.'),
    k('Tarkistaja, joka hyväksyy kaiken, piirtää vihreän käyrän mutta tuottaa punaisen tuloksen.', 'Heron'),
    y('Todellisuudessa sama väärinkäsitys toistuu askeleesta toiseen, joten virheet eivät ole riippumattomia. Mittaa oma ketjusi.', 'Ktesibios'),
  ],
  'demo:ProblemDiscovery': [
    k('Kirjaa jokaisesta ongelmasta, moniko käyttäjä törmäsi siihen. Yhden käyttäjän ongelma voi olla sattumaa, usean jo kuvio.'),
    h('Liu\'uta L:ää alaspäin: kun yksi käyttäjä löytää harvemmin ongelmia, viisi käyttäjää ei enää riitä samaan kattavuuteen.', 'Ktesibios'),
    y('Käyrä laskee löydettyjä ongelmia, ei niiden vakavuutta. Yksi estävä ongelma painaa enemmän kuin kymmenen kosmeettista.', 'Heron'),
  ],
  'demo:ContainerQueryDemo': [
    h('Ilman container-type-määritystä @container-sääntö ei osu mihinkään, eikä selain varoita siitä. Tarkista säiliö ensimmäisenä.'),
    k('Testaa komponentti kapeassa sivupalkissa ja leveällä alueella, ei vain eri näyttökooilla.', 'Heron'),
  ],
  'demo:StreamingDemo': [
    k('Pysäytä vastaus kesken. Jos pysäytys katkaisee myös pyynnön palvelimelle, säästät tokeneita, ei pelkkää käyttäjän aikaa.'),
    h('Tämä demo ilmoittaa ruudunlukijalle vain alun ja lopun, ei jokaista sanaa. Sama ratkaisu toimii oikeassa chatissa.', 'Ktesibios'),
    y('Suoratoisto parantaa koettua odotusta, mutta ei kokonaisaikaa. Väärän vastauksen käyttäjä vain huomaa nopeammin.', 'Heron'),
  ],
  'demo:SusCalculator': [
    h('Vastaa kaikkiin viitosella: tulos on 50, ei 100, koska parilliset väittämät ovat kielteisiä. Siksi pisteytys kääntää ne.'),
    k('Älä muuta väittämien järjestystä tai sävyä omassa kyselyssäsi. Muuten tulos ei ole vertailukelpoinen keskiarvoon.', 'Heron'),
    y('SUS kertoo, miltä käyttö tuntui, ei mitä käyttäjä sai aikaan. Mittaa tehtävien onnistuminen erikseen.', 'Ktesibios'),
  ],
  'demo:TokenPipeline': [
    k('Vaihda sävyä keltaisesta siniseen: sama vaaleus antaa eri kontrastin, koska kaava painottaa vihreää eniten ja sinistä vähiten.'),
    h('Viittaus {color.accent} sitoo painikkeen merkitykseen eikä arvoon. Kun korostusväri vaihtuu, painike seuraa ilman muutoksia komponenttiin.', 'Ktesibios'),
    y('Kontrastitesti tarkistaa vain parit, jotka joku listasi. Lisää testiin uusi pari aina, kun lisäät uuden käyttötarkoituksen.', 'Heron'),
  ],

  // Luku 16: botit, bottisilmukat ja graafit
  'ch:ai-architecture/16-botit-ja-graafit': [
    k('Tavallinen ensimmäinen bugi: botti vastaa omaan viestiinsä, koska se ei tarkista lähettäjää. Tarkista lähettäjä ennen kuin teet mitään muuta.'),
    h('Piirrä botista ensin kaksi listaa: mikä sen herättää ja mikä sen pysäyttää. Jos jälkimmäinen lista on lyhyempi, aloita siitä.', 'Ktesibios'),
    y('Botti, joka ottaa työtä oma-aloitteisesti, tarvitsee selvät rajat sille, mitä se saa tehdä kysymättä. Muuten aloite on vain uusi herätyslähde.', 'Heron'),
  ],
  'demo:BotLoopSimulator': [
    k('Kytke pelkkä hyppyraja päälle kuudella botilla. Ketju pysähtyy kolmannella kierroksella, mutta sitä ennen syntyy 186 viestiä.'),
    h('Haarautuminen ratkaisee kasvun. Kun botille vastataan vain maininnasta, jokainen viesti herättää enintään yhden vastauksen, ja kasvu muuttuu lineaariseksi.', 'Ktesibios'),
    y('Malli olettaa pahimman tapauksen. Todelliset botit vastaavat harvemmin, mutta suunnittele suojat pahimman mukaan: yksi poikkeava botti riittää käynnistämään ketjun.', 'Heron'),
  ],
  'fig:BotGraphDiagram': [
    h('Kirjoita testi Suodata-solmun kaarelle: botin viesti ilman mainintaa ja täysi hyppylaskuri vievät molemmat loppuun.'),
    k('Askelraja on varaverkko. Jos graafisi törmää siihen tuotannossa, loppuehto puuttuu.', 'Heron'),
  ],
  'vinkki:grok-bot': [
    k('Jos tarvitset kaksi bottia, joiden ei pidä nähdä toistensa tiedostoja, ne tarvitsevat eri ympäristön. Eri nimi ei riitä.'),
    h('Käytä Vaultia tai salattua lomaketta tunnuksille. Salasana tai API-avain tavallisessa chatissa päätyy keskusteluhistoriaan.', 'Ktesibios'),
    y('Automaattinen arvio on itsekin malli. Pidä peruuttamattomat toimet hyväksynnän takana, vaikka arvio vaikuttaisi luotettavalta.', 'Heron'),
  ],
  'vinkki:bottisilmukka': [
    h('Hyppylaskuri kulkee viestin mukana, ei botin muistissa. Muuten kaksi bottia laskevat omia laskureitaan eivätkä koskaan saavuta rajaa.'),
    k('Kiitos on tyypillinen silmukan polttoaine. Kerro botille, ettei kuittausta tarvitse kuitata.', 'Heron'),
    y('Jokainen keino rajaa eri ulottuvuutta. Yksi keino yksin jättää aina jonkin suunnan auki.', 'Ktesibios'),
  ],
  'vinkki:botin-kayttoonotto': [
    k('Aloita botti lukutehtävillä ja luonnoksilla. Kun luonnokset ovat pitkään olleet oikein ilman korjauksia, voit harkita lähettämistä.'),
    h('Laske ennen ajastusta: herätykset vuorokaudessa kertaa syötetokenit herätystä kohden. Luku kertoo, kannattaako rutiini.', 'Ktesibios'),
    y('Kirjaa jokaiselle botille omistaja. Botti, jota kukaan ei omista, jää ajamaan, kun kaikki ovat unohtaneet sen.', 'Heron'),
  ],

  // Luku 17: OWASP Top 10
  'ch:ai-architecture/17-owasp-top-10': [
    k('Tavallinen virhe: lista täytetään kerran ennen julkaisua ja unohdetaan. Seuraava lisätty työkalu muuttaa jo vastaukset.'),
    h('Aloita kysymällä, mitä järjestelmäsi voi tehdä pahimmillaan. Jos vastaus on "kirjoittaa väärän lauseen", moni riski jää pieneksi.', 'Ktesibios'),
    y('Järjestysluku kertoo riskin merkityksestä keskimäärin, ei sinun sovelluksessasi. Sisäiselle hakukoneelle LLM09 voi painaa enemmän kuin LLM01.', 'Heron'),
  ],
  'demo:DefenseLab': [
    k('Aloitustilassa päällä on vain kielto kehotteessa, ja jokainen hyökkäys menee läpi. Jos oma järjestelmäsi nojaa samaan, tiedät nyt, mistä aloittaa.'),
    h('Valitse sähköpostihyökkäys ja kokeile kahta suojaa vuorotellen. Vähimmät oikeudet katkaisevat ketjun aiemmin kuin hyväksyntä, joten rekisteriä ei edes lueta.', 'Ktesibios'),
    y('Demossa suoja joko pitää tai puuttuu. Todellisuudessa hyväksyjä väsyy ja oikeuksiin jää aukkoja, joten samaan ketjuun kannattaa laittaa kaksi katkaisijaa.', 'Heron'),
  ],

  // Luku 18: tuotantovalvonta
  'ch:ai-architecture/18-tuotantovalvonta': [
    k('Tavallinen virhe: valvonta lisätään sen jälkeen, kun asiakas on soittanut. Silloin lokista puuttuu juuri se kenttä, jota tarvitset.'),
    h('Aloita jäljestä. Kun jokaisella vastauksella on tunniste ja versiot, otoksen, arvosanat ja hälytykset voi lisätä myöhemmin samaan dataan.', 'Ktesibios'),
    y('Valvonta kertoo, että jokin muuttui. Sen, onko muutos huono, päättää ihminen, joka tietää, mitä käyttäjä yritti saada aikaan.', 'Heron'),
  ],
  'demo:CanaryRelease': [
    k('Vaihda kanari viidestä prosentista yhteen. Odotat viisi kertaa kauemmin, mutta väärien vastausten määrä ei juuri laske.'),
    h('Se johtuu kaavasta: ennen havaintoa vääriä vastauksia tulee noin 3 / s. Kanarin osuus supistuu pois, joten nosta mieluummin arvioitavien osuutta.', 'Ktesibios'),
    y('Demossa arvioija ei erehdy koskaan. Jos oikea arvioija huomaa vain puolet virheistä, havaintoon menee kaksi kertaa niin kauan.', 'Heron'),
  ],
};
