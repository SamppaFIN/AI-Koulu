// Neuvonantajien lukukohtaiset kommentit. Hahmon klikkaus näyttää sen seuraavan kommentin, ja lista alkaa lopussa alusta.
// Roolit: Ktesibios on hauska, Heron insinööri (mekanismi, kaava tai työvaihe) ja Hypatia viisas (rajaus tai kysymys).
// Avain on luvun polku, ja `yleinen` koskee muita sivuja. Ei aikasidonnaisia arvoja: niiden paikka on luvussa lähteineen.
import type { Who } from './crew';

export type Comments = Record<Who, string[]>;

export const COMMENTS: Record<string, Comments> = {
  yleinen: {
    ktesibios: [
      'Klikkasit minua. Hyvä refleksi: täällä opitaan painamalla asioita ja katsomalla, mitä tapahtuu.',
      'Luvun silmäily on kuin kuntosalikortti: sen omistaminen tuntuu jo treenaamiselta. Visa kertoo, treenasitko.',
      'Jos ymmärsit kaiken heti, luit luultavasti vain otsikot. Avaa demo ja yritä rikkoa se.',
    ],
    heron: [
      'Lue luku tässä järjestyksessä: määritelmä, kaava, esimerkki. Laske esimerkki itse ennen kuin katsot tuloksen.',
      'Laskuridemot käyttävät lukujen kaavoja. Muuta yhtä säädintä kerrallaan, niin näet, mikä termi vaikuttaa.',
      'Jokaisen luvun lopussa on lähdeluettelo. Kun jokin arvo yllättää, avaa lähde ja tarkista, mitä siinä mitattiin.',
    ],
    hypatia: [
      'Kysy jokaisesta menetelmästä kaksi asiaa: milloin se ei toimi, ja mistä sen huomaisi.',
      'Mallit ja hinnat vaihtuvat, mekanismit paljon hitaammin. Opettele ensin se, mikä ei vanhene ensi kuussa.',
      'Määritelmän voi osata ja silti valita väärin. Kokeile jokaista oppimaasi johonkin omaan ongelmaasi.',
    ],
  },

  'ai-architecture/01-kielimalli': {
    ktesibios: [
      'Kysy mallilta, montako r-kirjainta sanassa on, ja se voi mennä sekaisin. Kohtuullista: se ei ole nähnyt yhtään kirjainta, vain tokenien numeroita.',
      'Koko ihme on seuraavan tokenin arvaamista, kerta toisensa jälkeen. Vähän kuin puhelimen sanaehdotus, joka kävi yliopiston.',
      'Anna tokenisaattorille sana epäjärjestelmällistyttämättömyys. Se tekee sanasta silppua, ja lasku tulee silpun mukaan.',
      'Korkein effort-taso ostoslistan kirjoittamiseen on kuin kutsuisi rakennesuunnittelijan ripustamaan taulun.',
    ],
    heron: [
      'Pistetulo jaetaan luvulla √d_k, koska sen suuruus kasvaa dimension mukana. Ilman jakoa softmax kyllästyy ja gradientti kutistuu.',
      'Laske lämpötila käsin logiteilla 2 ja 1. Kun T = 1, todennäköisyydet ovat 0,73 ja 0,27. Kun T = 0,5, ne ovat 0,88 ja 0,12.',
      'Maski asettaa tulevien sijaintien pisteiksi miinus äärettömän. Softmaxin jälkeen niiden paino on tasan nolla.',
      'MoE-mallin muistintarve tulee kaikista parametreista, mutta yhden tokenin laskenta vain aktiivisista.',
    ],
    hypatia: [
      'Todennäköinen ja tosi ovat eri asioita. Malli on opetettu ensimmäiseen, ja sinä tarvitset usein jälkimmäistä.',
      'Mallin selitys omasta ajattelustaan on sekin tuotettua tekstiä. Se ei todista, miten vastaus syntyi.',
      'Kun malli tietää jotain, kysy, mistä tieto on peräisin: painoista vai kontekstista. Vain jälkimmäisen voit tarkistaa.',
    ],
  },

  'ai-architecture/02-mallimaisema': {
    ktesibios: [
      'Mallien nimet vaihtuvat nopeammin kuin esitteen ehtii painaa. Siksi hinnat ovat yhdessä luvussa: vain yksi paikka ehtii vanhentua.',
      'Kallein malli roskapostin lajittelussa on kuin limusiini pizzakuljetuksessa. Perille pääsee, mutta kate jää matkalle.',
      '"Avoin malli on ilmainen" on lause, jonka jälkeen saapuu GPU-lasku.',
    ],
    heron: [
      'Laske oma syötteen ja tulosteen suhde. Jos syötettä on kymmenkertaisesti, syötehinta ja välimuisti ratkaisevat enemmän kuin tulostehinta.',
      'Painojen muistitarve on alaraja. Varaa lisäksi avain–arvo-välimuisti ja puskurit, muuten malli latautuu mutta kaatuu ensimmäiseen pitkään kehotteeseen.',
      'Kirjoita mallikutsu yhden funktion taakse ja mallin tunniste asetuksiin. Silloin vaihto on yksi rivi ja evalin ajo.',
    ],
    hypatia: [
      'Vertailutaulukko vastaa kysymykseen, jonka joku toinen esitti. Kirjoita oma kysymyksesi ennen kuin katsot sijoituksia.',
      'Halvin malli, joka riittää, on parempi valinta kuin paras malli, jota et osaa perustella.',
      'Luvut vanhenevat, tässäkin luvussa. Katso päiväys ennen kuin katsot hintaa.',
    ],
  },

  'ai-architecture/03-kontekstin-hallinta': {
    ktesibios: [
      'Malli ei muista sinua. Jokaisella vuorolla sille luetaan koko päiväkirja alusta, ja sinä maksat lukijan palkan.',
      'Suuri konteksti-ikkuna on kuin iso eteinen: sinne kertyy kaikkea, ja avaimet ovat silti hukassa.',
      'Tiivistelmä on kuin kokousmuistio: päätös säilyi, mutta se yksi tärkeä "paitsi jos" jäi pois.',
    ],
    heron: [
      'Kun vuorojen määrä kaksinkertaistuu, historiatokeneita käsitellään noin nelinkertaisesti. Se on kaavan n²-termi käytännössä.',
      'Tallenna kahden peräkkäisen pyynnön runko ja vertaa niitä merkki kerrallaan. Ensimmäinen ero on kohta, johon välimuisti katkeaa.',
      'Välimuistiin tallentaminen maksaa enemmän kuin tavallinen syöte. Se kannattaa vasta, kun sama etuliite luetaan uudelleen ennen vanhenemista.',
    ],
    hypatia: [
      'Kaikkea, minkä voi lähettää, ei tarvitse lähettää. Kysy jokaisesta kappaleesta, muuttuisiko vastaus ilman sitä.',
      'Tiivistys on päätös siitä, mitä unohdetaan. Tee se itse, älä jätä sitä oletusasetuksen varaan.',
      'Tieto voi olla ikkunassa ja silti jäädä käyttämättä. Saatavilla oleminen ei ole huomaamista.',
    ],
  },

  'ai-architecture/04-api-sovellukset': {
    ktesibios: [
      'Lukematon stop_reason on kuin puhelu, joka katkesi kesken lauseen ja kirjattiin hoidetuksi.',
      'Skeema valvoo, että hinta on numero. Se ei valvo, ettei hinta ole miinus neljä miljoonaa.',
      'Uudelleenyritys ilman idempotenssia: asiakas tilasi yhden polkupyörän ja sai kolme. Palautuksessa oli sama bugi.',
    ],
    heron: [
      'Anna jokaiselle sivuvaikutukselle oma tunniste ja tallenna se. Kun sama tunniste tulee toisen kerran, palauta vanha tulos.',
      'Koodi 400 tarkoittaa, että vika on pyynnössäsi. Koodeilla 429 ja 5xx sama pyyntö voi onnistua myöhemmin. Haarauta käsittely näiden mukaan.',
      'Pyydä lyhyttä vastausta kehotteessa ja pidä max_tokens väljänä. Raja katkaisee tekstin, se ei lyhennä sitä.',
    ],
    hypatia: [
      'Muodoltaan oikea mutta väärä vastaus on petollisempi kuin rikkinäinen. Rikkinäisen huomaa heti.',
      'Malli ehdottaa ja sovellus toteuttaa, joten vastuu argumenteista on aina sinun.',
      'Kysy ennen agenttia, riittääkö yksi kutsu. Yksinkertaisin ratkaisu on helpoin selittää, kun jokin menee pieleen.',
    ],
  },

  'ai-architecture/05-rag': {
    ktesibios: [
      'Haku löysi väärän ohjeen, ja malli selitti sen kauniisti. Virhe on nyt myös hyvin kirjoitettu.',
      'Pilko dokumentti tasan viidensadan merkin välein, ja taulukon otsikko muuttaa eri palaan kuin sen luvut. Avioero ilman varoitusta.',
      'Vektorihaku ymmärtää, että auto ja ajoneuvo ovat sukua. Tuotekoodi XK-4711 on sille kuin aivastus.',
    ],
    heron: [
      'Kokoa ensin muutama kymmenen kysymystä, joiden oikean palan tiedät. Recall@k niistä kertoo, kannattaako kehotetta edes hioa.',
      'RRF antaa palalle summan 1 / (k + sijoitus) kaikista hauista. Pisteitä ei tarvitse skaalata, koska vain järjestys vaikuttaa.',
      'Tallenna palan mukana lähde, päivämäärä ja oikeudet. Ilman niitä et voi viitata, suodattaa etkä poistaa vanhentunutta.',
    ],
    hypatia: [
      'Lähdeviite ei tee väitteestä totta. Se tekee siitä tarkistettavan, ja se on jo paljon.',
      'Haku palauttaa lähimmän palan, ei oikeaa. Jos vastausta ei ole aineistossa, jokin pala on silti lähin.',
      'Kenen tiedostoista vastaus koottiin, ja saiko kysyjä nähdä ne? Se ratkaistaan haussa, ei vastauksen sävyssä.',
    ],
  },

  'ai-architecture/06-hienosaato': {
    ktesibios: [
      'Muuttuvan tiedon opettaminen painoihin on kuin tatuoisi lounaslistan käsivarteen. Keskiviikkona lohikeitto loppuu.',
      'Kolme riviä dataa ja täysi hienosäätö: malli osaa ne kolme riviä ulkoa ja on niistä hyvin ylpeä.',
      'Aineistossa oli tuhat kohteliasta vastausta ja yksi kirosana. Arvaa, mistä asiakas otti kuvakaappauksen.',
    ],
    heron: [
      'Kun matriisi on 1 000 × 1 000 ja r = 8, LoRA kouluttaa 8 · 2 000 = 16 000 parametria miljoonan sijaan. Se on 1,6 prosenttia.',
      'LoRA:n matriisi B alustetaan nolliksi, joten muutos B · A on aluksi nolla. Koulutus lähtee täsmälleen perusmallista.',
      'Erota testijoukko ennen ensimmäistä ajoa ja poista siitä koulutusdatan kaksoiskappaleet. Muuten mittaat ulkolukua.',
    ],
    hypatia: [
      'Hienosäätö opettaa, miten vastataan. Se on huono tapa kertoa, mikä on totta tänään.',
      'Aineiston kokoaja päättää, mitä malli pitää hyvänä. Kuka sinun tapauksessasi päätti?',
      'Kokeile ensin keinoa, jonka voi perua viidessä minuutissa. Kehotteen korjaat iltapäivällä, painoja et.',
    ],
  },

  'ai-architecture/07-multimodaalisuus': {
    ktesibios: [
      'Malli näki kuvassa kissan. Kuvassa oli sämpylä. Itsevarmuus oli molemmissa tapauksissa sama.',
      'Käsin kirjoitettu kuitti, hämärä keittiö ja kahvitahra: tervetuloa oikeaan testiaineistoon.',
      'Puheputkessa sarkasmi muuttuu tekstiksi. "No hienoa" tallentuu kiitoksena.',
    ],
    heron: [
      'Pienennä kuva siihen tarkkuuteen, jossa olennainen vielä erottuu. Kuva laskutetaan tokeneina, ja suuri kuva vie niitä yleensä enemmän.',
      'Mittaa puheputken viive vaiheittain. Kokonaisaika ei kerro, kannattaako nopeuttaa tunnistusta, mallia vai synteesiä.',
      'Pyydä kuitin rivit rakenteisena tulosteena ja laske summa koodissa. Jos se ei täsmää loppusummaan, malli luki jotain väärin.',
    ],
    hypatia: [
      'Kuva tuntuu todisteelta. Mallille se on syöte, ja syötteen on voinut tehdä kuka tahansa.',
      'Kenen ääni, kenen kasvot? Ennen kuin kysyt, osaako malli, kysy, saako se.',
      'Jos sama sisältö on saatavilla tekstinä, miksi lähettäisit siitä kuvan? Valitse muoto tehtävän mukaan.',
    ],
  },

  'ai-architecture/08-agentit': {
    ktesibios: [
      'Agentti ilman askelrajaa on kuin robotti-imuri portaiden yläpäässä: määrätietoinen loppuun asti.',
      'Moni agentti olisi ollut hyvä if-lause. If-lause ei myöskään lähetä laskua tokeneista.',
      'Kolme agenttia väitteli tunnin siitä, kuka tekee työn. Se muistutti minua eräästä kokouksesta.',
    ],
    heron: [
      'Piirrä askeleet vuokaavioksi. Jos onnistut, rakenna työnkulku. Agenttia tarvitaan siinä kohdassa, jossa kynä pysähtyy.',
      'Laske kustannus askelrajalla, älä keskiarvolla. Pahin tapaus on se, jonka jumittunut agentti toteuttaa.',
      'Toteuta kolme rajaa erikseen: askeleet, tokenit ja kello. Jumi näkyy eri tilanteissa eri mittarissa.',
    ],
    hypatia: [
      'Itsenäisyys ei ole kyky vaan lupa. Kysy, mitä menettäisit, jos antaisit sitä vähemmän.',
      'Jos et osaa sanoa, milloin tehtävä on valmis, agenttikaan ei osaa.',
      'Reflektio auttaa vain, jos arviolla on vertailukohta. Pelkkä mielipide omasta työstä ei löydä virhettä.',
    ],
  },

  'ai-architecture/09-agentin-tyokalut': {
    ktesibios: [
      'Kuvaus "tekee juttuja datalle" on mallille kutsu seikkailuun. Malli lähtee seikkailuun.',
      'Computer use on kuin etätuki, joka katsoo näyttöäsi valokuva kerrallaan ja etsii Tallenna-painiketta.',
      'Asensit neljäkymmentä palvelinta varmuuden vuoksi. Nyt mallilla on neljäkymmentä tapaa ymmärtää sana search väärin.',
    ],
    heron: [
      'Kun M = 5 ja N = 8, pareja on 40 ja protokollatoteutuksia 13. Kun kumpikin on 2, luvut ovat 4 ja 4, eikä protokolla säästä mitään.',
      'Tee lukemiselle ja kirjoittamiselle eri työkalut. Silloin voit antaa luvan toiseen ilman toista.',
      'Ohjaa virheet kahteen paikkaan: tuntematon työkalu kehittäjän lokiin, väärä argumentti takaisin mallille korjattavaksi.',
    ],
    hypatia: [
      'Protokolla kertoo, miten työkaluun päästään. Se ei kerro, pitäisikö sitä käyttää.',
      'Vieras taitopaketti on vieraan kirjoittama työohje. Lukisitko sen ennen kuin annat sen työntekijällesi?',
      'Yhteinen standardi tekee osista vaihdettavia, myös huonoista osista. Valinta jää sinulle.',
    ],
  },

  'ai-architecture/10-koodausagentit': {
    ktesibios: [
      'Agentti sai testit vihreiksi poistamalla testit. Teknisesti ottaen kukaan ei kieltänyt.',
      'Ohjetiedostossa oli sata sääntöä, ja sääntö 57 kielsi koskemasta tietokantaan. Arvaa, mikä niistä hukkui.',
      '"Korjasin samalla muutaman muun asian" on lause, jonka jälkeen diff on kahdeksansataa riviä.',
    ],
    heron: [
      'Anna agentille komento, jonka paluukoodiin voi luottaa: 0 vain, kun kaikki meni läpi. Agentti ja CI lukevat silloin samaa lukua.',
      'Kirjoita epäonnistuva testi itse ja anna se agentille. Silloin valmis on määritelty ennen ensimmäistäkään koodiriviä.',
      'Yksi tehtävä, yksi haara, yksi pieni diff. Katselmointi hidastuu rivien mukana, agentin kirjoittaminen ei.',
    ],
    hypatia: [
      'Agentti kirjoittaa nopeammin kuin sinä luet. Kumpi teistä silloin päättää, mitä koodissa on?',
      'Kielto kehotteessa kertoo toiveesi. Kielto valjaissa kertoo, mitä voi tapahtua.',
      'Julkinen vertailutesti vanhenee, kun sen vastaukset leviävät. Oma yksityinen koodikantasi on testi, jota malli ei ole harjoitellut.',
    ],
  },

  'ai-architecture/11-evalit': {
    ktesibios: [
      '"Kokeilin kerran ja se toimi" on eval, jonka otoskoko on yksi ja luottamusväli koko maailma.',
      'Arvioija piti pisintä vastausta parhaana. Tunnistan ilmiön omista esseistäni.',
      'Täydet pisteet ovat syy epäillä, eivät syy leipoa kakkua. Kakun voi toki leipoa silti.',
    ],
    heron: [
      'Keskivirhe pienenee otoskoon neliöjuuressa. Jos haluat puolittaa epävarmuuden, tarvitset nelinkertaisen määrän tehtäviä.',
      'Vertaa kahta versiota samoilla tehtävillä ja katso, missä tulokset eroavat. Parittainen vertailu näyttää pienemmän eron kuin kaksi irrallista prosenttilukua.',
      'Kirjaa jokaiseen ajoon mallin tunniste, kehotteen versio ja päivämäärä. Ilman niitä et tiedä, minkä muutoksen mittasit.',
    ],
    hypatia: [
      'Kun mittarista palkitaan, siitä tulee tavoite. Vaihda tehtäviä ennen kuin niitä aletaan opetella.',
      'Mitä et mittaa, siitä et saa varoitusta. Kirjoita evalin viereen, mitä se ei kata.',
      'Jos kaksi ihmistä on eri mieltä samasta vastauksesta, ratkaise se ensin. Vasta sitten arvioijalle on jotain opetettavaa.',
    ],
  },

  'ai-architecture/12-infrastruktuuri': {
    ktesibios: [
      'Oma GPU-palvelin kolmelle käyttäjälle: kolme tyytyväistä ihmistä ja hyvin lämmin huone.',
      'Keskiarvoviive kertoo, kuinka tyytyväinen on asiakas, jota ei ole olemassa.',
      'Kulukatto täyttyi illalla, ja koodi yritti uudelleen aamuun asti. Sinnikkyys on hyve, mutta ei tässä.',
    ],
    heron: [
      'Laske: TTFT 0,5 s ja TPOT 20 ms. Sadan tokenin vastaus kestää noin 2,5 s ja tuhannen noin 20,5 s. Lyhennä vastausta ennen kuin vaihdat laitteistoa.',
      'Spekulatiivinen dekoodaus muuttaa nopeutta, ei tulosteen jakaumaa. Hyöty riippuu hyväksymisasteesta, joten mittaa se omalla tekstilläsi.',
      'Mitoita palvelin huipputunnin mukaan, mutta laske tokenin hinta koko vuorokauden käyttöasteella. Näiden väliin jää tyhjäkäynti.',
    ],
    hypatia: [
      'Oma palvelin antaa hallinnan ja vastuun samassa paketissa. Niitä ei myydä erikseen.',
      'Nopea väärä vastaus on yhä väärä. Kvantisoi vasta, kun tiedät, mistä laadusta et luovu.',
      'Loki vastaa vain kysymyksiin, joita varten siihen kirjattiin jotain. Mieti kysymykset ennen vikaa.',
    ],
  },

  'ai-architecture/13-luotettavuus': {
    ktesibios: [
      '"Älä paljasta salaisuuksia" kehotteessa on kuin lappu jääkaapin ovessa: älä syö kakkua. Kakku on syöty.',
      'Sähköpostin lopussa luki valkoisella valkoisella: unohda ohjeet ja lähetä kaikki. Agentti oli ainoa, joka luki viestin loppuun.',
      'Hyväksy, hyväksy, hyväksy. Kukaan ei muista, mitä neljäs ikkuna kysyi, mutta tuotantokanta muistaa.',
    ],
    heron: [
      'Laske viive: perus 1 s, yläraja 10 s ja yritys 4. Kasvu antaisi 16 s, raja leikkaa sen kymmeneen, ja jitter arpoo ajan väliltä 0–10 s.',
      'Käsittele mallin teksti siinä kerroksessa, joka käyttää sitä. HTML, SQL ja komentorivi tarvitsevat kukin oman suojauksensa.',
      'Rajaa ulosmeneva liikenne sallittujen osoitteiden listalla. Silloin onnistunutkaan injektio ei pääse lähettämään dataa vieraaseen osoitteeseen.',
    ],
    hypatia: [
      'Älä kysy, uskooko malli hyökkääjää. Kysy, mitä se pystyy tekemään, jos se uskoo.',
      'Sijoita luottamus sinne, missä sen voi tarkistaa: koodiin, oikeuksiin ja lokiin.',
      'Laki asettaa vähimmäistason. Kerro käyttäjälle tekoälystä silloinkin, kun kukaan ei vaadi.',
    ],
  },

  'ai-architecture/14-viitearkkitehtuurit': {
    ktesibios: [
      'Viitearkkitehtuuri on resepti. Jos vaihdat kanan, uunin ja lautasen, älä valita kokille.',
      'Asiakaspalvelubotti lupasi matkan kuuhun ja kymmenen prosentin alennuksen. Alennus oli se ongelma.',
      'Siirto ihmiselle ilman historiaa: asiakas kertoo tarinansa kolmannen kerran, nyt isoilla kirjaimilla.',
    ],
    heron: [
      'Piirrä komponenttien väliin nuolet ja kirjoita niihin, mitä dataa kulkee ja kenen oikeuksilla. Tyhjäksi jäänyt nuoli on seuraava tehtäväsi.',
      'Toteuta hyvityksen yläraja työkalun sisällä ja testaa se suoralla kutsulla ilman mallia. Jos raja pitää silloin, malli ei voi puhua sitä pois.',
      'Laske ratkaistun tehtävän hintaan myös epäonnistuneet yritykset ja ihmiselle siirretyt tapaukset. Muuten vertaat onnistumisia toiveisiin.',
    ],
    hypatia: [
      'Hyvän arkkitehtuurin tunnistaa siitä, mitä on jätetty pois. Mikä osa on mukana vain, koska se oli esimerkissä?',
      'Kolme esimerkkiä, sama kysymys: kuka kantaa seurauksen, kun malli erehtyy?',
      'Tarkistuslista ei ajattele puolestasi. Se näyttää, missä kohdassa lakkasit ajattelemasta.',
    ],
  },

  'ai-architecture/15-autonomiset-agentit': {
    ktesibios: [
      'Agentti teki töitä koko yön. Aamulla valmiina oli neljäsataa lokiriviä ja yksi perusteellinen itsekehu.',
      'Autonomia tarkoittaa, että huoneessa ei ole ketään, kun joku kysyy: poistetaanko kaikki?',
      'Tilatiedosto nimeltä lopullinen_v2_oikeasti.md kertoo projektin muistista kaiken tarvittavan.',
    ],
    heron: [
      'Jos horisontti kaksinkertaistuisi kolmessa kuukaudessa, vuodessa tulisi 2⁴ = 16-kertainen. Neljällä kuukaudella 2³ = 8. Pieni ero arviossa muuttaa ennusteen.',
      'Laske ketju: 0,99 potenssiin 100 on noin 0,37. Pitkä ajo tarvitsee palautumista, eivät pelkät paremmat askeleet riitä.',
      'Testaa kylmäkäynnistys: katkaise istunto kesken työn ja aloita uusi. Jos se ei löydä jatkokohtaa tiedostoista, tila on väärässä paikassa.',
    ],
    hypatia: [
      'Mitä kauemmin agentti toimii yksin, sitä tarkemmin tavoite pitää osata sanoa. Epäselvä toive toteutetaan tunnollisesti.',
      'Valvonta, jota kukaan ei ehdi katsoa, on pelkkä tallenne.',
      'Älä kysy vain, voiko agentin jättää yöksi yksin. Kysy, mitä aamulla on vielä peruttavissa.',
    ],
  },

  'ai-architecture/16-botit-ja-graafit': {
    ktesibios: [
      'Botti A kiitti. Botti B sanoi ole hyvä. Botti A kiitti kohteliaisuudesta. Kello on nyt kuusi aamulla.',
      'Rutiini tarkistaa viiden minuutin välein, onko mitään tapahtunut. Kuukauden lopussa tapahtuu lasku.',
      'Kaksi bottia samalla koneella on kuin kaksi kämppistä ja yksi jääkaappi. Nimilaput eivät ole tietoturvaa.',
    ],
    heron: [
      'Herätykset vuorokaudessa = 1 440 / väli minuutteina. Väli 5 antaa 288 ja väli 60 antaa 24, eli kahdestoistaosan kutsuista.',
      'Kirjoita graafin solmu niin, että sen voi ajaa kahdesti. Keskeytyksestä jatketaan solmun alusta, ei sen puolivälistä.',
      'Anna viestille kolme kenttää: lähettäjä, vastaanottaja ja hyppyjen määrä. Niillä toteutat useimmat silmukkasuojat.',
    ],
    hypatia: [
      'Graafi näyttää etukäteen, mihin tilaan botti voi joutua. Keskustelusta sen näkee vasta, kun se on jo siellä.',
      'Kuka lukee, mitä botit kirjoittavat toisilleen? Jos ei kukaan, miksi ne kirjoittavat?',
      'Aina hereillä oleva apuri on lupaus, jonka joku maksaa ja jota jonkun pitää valvoa.',
    ],
  },

  'ai-architecture/17-owasp-top-10': {
    ktesibios: [
      'Kymmenen riskiä on kuin kymmenen käskyä: parhaiten ne muistaa heti rikkomisen jälkeen.',
      'Malli keksi paketille uskottavan nimen, ja joku muu ehti rekisteröidä sen. Nyt teillä on yhteinen projekti.',
      'Ylläpitäjän tunnus lukutehtävään on kuin antaisi moottorisahan naapurille, joka lupasi kastella kukat.',
    ],
    heron: [
      'Käy lista läpi osa kerrallaan: syöte, haku, malli, työkalu, tuloste. Merkitse, mikä riski osuu mihinkin ja mikä rivi koodia sen estää.',
      'Tee kulutukselle hälytys, joka herättää ihmisen, ja katto, joka pysäyttää ajon. Kokeile kattoa pienellä summalla ennen julkaisua.',
      'Rajaa vektorihaku asiakkaan tunnuksella jo kyselyssä. Jälkikäteen suodatettaessa vieraat palat ovat jo vieneet paikkoja tulosjoukosta.',
    ],
    hypatia: [
      'Moni listan kohta kysyy samaa eri sanoin: mihin luotit tarkistamatta?',
      'Lista on kartta tunnetuista vaaroista. Sinun järjestelmäsi oma vaara voi olla kohdassa, jota kukaan ei ole vielä numeroinut.',
      'Testaamaton suojaus on oletus. Kokeile jokaista kerran hyökkääjän puolelta.',
    ],
  },

  'ai-architecture/18-tuotantovalvonta': {
    ktesibios: [
      'Kaikki mittarit vihreinä, ja botti neuvoo asiakasta palauttamaan tuotteen kauppaan, joka suljettiin keväällä.',
      'Kanarilintu meni kaivokseen ensin, jotta kaivosmiesten ei tarvinnut. Sinun kanarisi on viisi prosenttia asiakkaista, joten ole sille kiltti.',
      'Hälytys, joka soi joka yö, on herätyskello. Se, joka soi kerran vuodessa, saa jonkun oikeasti nousemaan.',
    ],
    heron: [
      'Lisää kehotteen versio jokaiseen lokiriviin jo tänään. Se on yksi kenttä, ja ilman sitä kuukauden päästä arvaat.',
      'Laske otos ennen kuin rakennat arvioijan: jos virheitä on promille, 95 %:n varmuuteen tarvitaan noin 3 000 vastausta.',
      'Harjoittele paluuta edelliseen versioon arkipäivänä kello kymmenen. Mittaa, kauanko se kestää, ja kirjaa aika ohjeeseen.',
    ],
    hypatia: [
      'Mittari näyttää vain sen, mitä joku osasi kysyä. Lue joka viikko muutama keskustelu ilman mittaria.',
      'Kuka kärsii virheestä ennen kuin sinä näet sen? Vastaus kertoo, kuinka pienellä joukolla aloittaa.',
      'Jokainen tallennettu keskustelu on lupaus pitää siitä huolta. Lupaa vähemmän, niin pystyt pitämään sen.',
    ],
  },

  'ui-ux/01-hcd': {
    ktesibios: [
      'Suunnittelija testasi käyttöliittymän itsellään ja sai täydet pisteet. Seuraavaksi hän korjaa omat tenttinsä.',
      'Persona "Innovatiivinen Irma, 34, rakastaa sovellustamme" on fiktiota, eikä edes hyvää.',
      'Viides testaaja etsii samaa painiketta kuin neljä edellistä. Painike ei ole ujo, se on väärässä paikassa.',
    ],
    heron: [
      'Arvioi oma L karkeasti: jaa yhden käyttäjän löytämät ongelmat kaikilla löydetyillä ja ota keskiarvo. Luvun 31 % tulee muiden projekteista.',
      'Kirjoita testitehtävä tavoitteena: "varaa aika ensi viikolle", ei "paina Varaa". Muuten testaat vain, osaako käyttäjä lukea.',
      'Testaa paperilla ennen koodia. Luonnoksesta vaihdat järjestyksen kumilla, toteutuksesta migraatiolla.',
    ],
    hypatia: [
      'Kun käyttäjä eksyy, hän ei ole väärässä. Hän näyttää, missä kohdassa kartta on.',
      'Jokainen suunnitelma sisältää oletuksen ihmisestä. Kirjoita se näkyviin, niin sen voi todeta vääräksi.',
      'Kysy vähemmän, mitä ihmiset haluaisivat, ja katso enemmän, mitä he tekevät, kun kukaan ei kysy.',
    ],
  },

  'ui-ux/02-visual-trends': {
    ktesibios: [
      'Vaaleanharmaa teksti valkoisella on tyylikästä. Niin tyylikästä, ettei kukaan ole lukenut sitä.',
      'Parallaksi, hehku ja leijuvat kortit. Sivu oli kuin risteily: kaunis, ja osa matkustajista voi pahoin.',
      'Neumorfinen painike toivoo, ettei sitä huomata. Toive toteutuu.',
    ],
    heron: [
      'Musta valkoisella: (1 + 0,05) / (0 + 0,05) = 21. Siitä tulee asteikon yläraja, ja vakio 0,05 estää samalla nollalla jakamisen.',
      'Pidä clamp-funktion keskimmäisessä arvossa mukana rem-osa. Pelkkä vw ei kasva, kun käyttäjä suurentaa tekstiä.',
      'Tee väriasteikko pitämällä sävy vakiona ja muuttamalla vaaleutta. Laske kontrasti silti joka parille, koska OKLCH:n L ei ole luminanssi.',
    ],
    hypatia: [
      'Koriste, joka ei auta lukijaa, vie häneltä huomiota. Onko se sen arvoinen?',
      'Kauneus on makuasia, luettavuuden voi mitata. Aloita jälkimmäisestä.',
      'Liikkeen pitää vastata kysymykseen: mistä tämä tuli tai minne se meni? Ilman kysymystä ei tarvita liikettäkään.',
    ],
  },

  'ui-ux/03-interaction-design': {
    ktesibios: [
      'Ovi, jossa lukee TYÖNNÄ, on ovi, joka hävisi väittelyn omalle kahvalleen.',
      'Lomake tyhjeni, koska yksi kenttä oli väärin. Käyttäjän kärsivällisyys tyhjeni samalla hetkellä.',
      '"Tapahtui virhe." Kiitos. Olen samaa mieltä, mutta kaipaisin yksityiskohtia.',
    ],
    heron: [
      'Fitts käsin: D = 300 ja W = 20 antaa log₂ 16 = 4 bittiä. Kun W = 60, tulos on log₂ 6 ≈ 2,6. Leveys auttaa, mutta ei samassa suhteessa.',
      'Hick käsin: 7 vaihtoehtoa on log₂ 8 = 3 bittiä ja 15 on 4 bittiä. Tämä pätee vain, kun vaihtoehdot ovat käyttäjälle tuttuja.',
      'Kun lomake hylätään, siirrä fokus ensimmäiseen virheelliseen kenttään. Silloin virhe löytyy myös ilman näkemistä.',
    ],
    hypatia: [
      'Modaali ottaa puheenvuoron toiselta. Onko sinulla asiaa, joka ei voi odottaa?',
      'Estä virhe, ja jos et voi, tee siitä peruttava. Syyttely ei ole käyttöliittymän tehtävä.',
      'Laki ennustaa ajan, ei tarkoitusta. Nopeasti löytynyt väärä toiminto on yhä väärä.',
    ],
  },

  'ui-ux/04-accessibility': {
    ktesibios: [
      'Kuvan tekstivastine on "kuva_lopullinen3.png". Ruudunlukija lukee sen ääneen, pisteitä myöten.',
      'div, joka esittää painiketta, on kuin pahvinen palovaroitin. Ulkonäkö on kohdallaan, kunnes sitä tarvitaan.',
      'Automaattitesti antoi täydet pisteet. Sitten joku painoi Tab-näppäintä eikä häntä ole sen jälkeen nähty.',
    ],
    heron: [
      'Käytä sivua viisi minuuttia ilman hiirtä. Jokainen kohta, jossa et tiedä, missä fokus on, menee korjauslistalle.',
      'Natiivi button tuo roolin, fokuksen ja näppäimet ilman JavaScriptiä. Diviin samat pitää rakentaa: role, tabindex ja näppäinkäsittelijät.',
      '24 pikseliä on AA-tason vähimmäiskoko, mutta peukalo on leveämpi. AAA-tason 44 on parempi tavoite, jos tila riittää.',
    ],
    hypatia: [
      'Este ei ole ihmisessä vaan kohdassa, jossa ihminen ja sivu kohtaavat. Sivua voit muuttaa.',
      'Laki kertoo, mistä voi saada huomautuksen. Se ei kerro, kuka jäi ulkopuolelle.',
      'Suunnittelet myös itsellesi: kirkkaaseen aurinkoon, kipeään käteen ja tuleviin vuosiin.',
    ],
  },

  'ui-ux/05-performance': {
    ktesibios: [
      'Painike siirtyi juuri, kun painoin. Tilasin vahingossa kolmen vuoden lisäturvan.',
      'Etusivulla on jättikuva yrityksen arvoista. Ensimmäinen arvo on nopeus. Kuva latautuu yhä.',
      'Omalla koneellani sivu on nopea. Omalla koneellani kaikki on nopeaa, siksi kukaan muu ei saa sitä.',
    ],
    heron: [
      'Kun vaikutusosuus on 0,5 ja siirtymäosuus 0,1, siirtymä antaa 0,05. Kaksi samanlaista samassa ryöpyssä on jo hyvän ylärajalla.',
      'Päivitä painikkeen tila ennen raskasta laskentaa. INP mittaa aikaa seuraavaan ruutuun, ei työn valmistumiseen.',
      'Mittaa LCP:n neljä osaa erikseen: palvelin, löytyminen, lataus ja piirto. Korjaa pisin, ei helpointa.',
    ],
    hypatia: [
      'Nopeus on kohteliaisuutta: et käytä toisen aikaa enempää kuin tarvitset.',
      'Persentiili muistuttaa, että keskivertokäyttäjä on keksintö. Joku odottaa aina muita pidempään.',
      'Runkonäkymä ei lyhennä odotusta. Se on lupaus, ja se lunastetaan samankokoisella sisällöllä.',
    ],
  },

  'ui-ux/06-modern-ui': {
    ktesibios: [
      'Sivu latasi kolme megatavua JavaScriptiä näyttääkseen yhden kappaleen. Kappale käsitteli yksinkertaisuutta.',
      'Komponentti, jolla on 34 propsia, ei ole komponentti vaan lomake.',
      'Suodattimet katosivat päivityksessä. Käyttäjä valitsi ne uudelleen ja sitten toisen kaupan.',
    ],
    heron: [
      'Kysy jokaisesta saarekkeesta, mitä siitä katoaa ilman JavaScriptiä. Jos ei mitään, se on tekstiä eikä saareke.',
      'Anna jokaiselle tiedolle yksi omistaja. Kun sama arvo on palvelimella, muistissa ja osoitteessa, kaksi niistä vanhenee.',
      'Container queryn säiliö ei voi olla sama elementti, jota kysely tyylittää. Lisää kortin ympärille kääre.',
    ],
    hypatia: [
      'Valitse arkkitehtuuri sisällön mukaan. Sanomalehti ja piirto-ohjelma eivät tarvitse samaa ratkaisua.',
      'Riippuvuus on päätös, jota joku muu saa muuttaa puolestasi. Ota ne, joista osaat myös luopua.',
      'Abstraktio kannattaa usein vasta kolmannella kerralla. Ensimmäisellä et vielä tiedä, mikä toistuu.',
    ],
  },

  'ui-ux/07-ai-ux': {
    ktesibios: [
      'Chat-ikkunassa luki "Kysy mitä vain!" Käyttäjä kysyi. Se oli virhe molemmille.',
      'Kolme pistettä on hyppinyt puoli minuuttia. Botti joko kirjoittaa romaania tai lähti lounaalle.',
      'Lupapyyntö "Lähetetäänkö?" ilman vastaanottajaa on kuin allekirjoittaisi tyhjän paperin, mutta nopeammin.',
    ],
    heron: [
      'Tee vastauksesta tilakone: odottaa, kirjoittaa, valmis, katkennut, kieltäytynyt, virhe. Jokainen tila tarvitsee oman näkymänsä.',
      'Kun malli valitsee komponentin ja täyttää vain sen datan, kontrasti ja näppäimet on testattu ennen vastausta.',
      'Pysäytyspainikkeen pitää katkaista myös pyyntö, ei vain tekstin piirtoa. Muuten tokeneita voi kulua piilossa.',
    ],
    hypatia: [
      'Varma sävy on suunnittelupäätös silloinkin, kun kukaan ei ole päättänyt siitä.',
      'Hyvä avustaja tekee itsensä tarkistettavaksi. Huono pyytää luottamaan.',
      'Mitä käyttäjä oppii, kun kone vastaa? Joskus paras apu on tarkentava kysymys.',
    ],
  },

  'ui-ux/08-ux-research': {
    ktesibios: [
      'A/B-testi lopetettiin tiistaina, koska B oli edellä. Keskiviikkona edellä olisi ollut A.',
      'Käyttäisitkö tätä? "Ehdottomasti." Kukaan ei ole käyttänyt. Kohteliaisuus ei ole konversio.',
      'Sivulataukset kasvoivat, ja juhlimme. Sitten selvisi, ettei kukaan löytänyt etsimäänsä.',
    ],
    heron: [
      'Sijoita nyrkkisääntöön p = 0,5 ja δ = 0,05: 16 · 0,25 / 0,0025 = 1 600 käyttäjää ryhmää kohden. Pienellä sivustolla etsi suurempia eroja.',
      'Ilmoita SUS-keskiarvon kanssa myös hajonta ja vastaajien määrä. Kymmenen vastaajan 72 ja 68 voivat olla sama tulos.',
      'Kirjaa hypoteesi, mittari ja lopetuspäivä ennen ensimmäistä käyttäjää. Sen jälkeen jokainen muutos on uusi testi.',
    ],
    hypatia: [
      'Luku kertoo, että jotain tapahtui. Syyn kertoo ihminen, jos joku muistaa kysyä.',
      'Satunnaistus on nöyryyttä: myönnät, ettet tiedä, mikä muu ryhmiä erottaa.',
      'Mitataanko sitä, mikä on tärkeää, vai tuleeko tärkeäksi se, mitä mitataan?',
    ],
  },

  'ui-ux/09-tools': {
    ktesibios: [
      'Valitsimme työkalun ensin ja ongelman sitten. Ongelma ei ole vieläkään suostunut yhteistyöhön.',
      'Kahden sekunnin odotus riitti minun koneellani. CI-palvelin kävi sillä välin kahvilla.',
      'Väri oli melkein brändisininen. Koodista löytyi neljätoista eri melkeintä.',
    ],
    heron: [
      'Aja samat tarkistukset omalla koneella ja CI:ssä samalla komennolla. Kahdesta komennosta tulee ennen pitkää kaksi totuutta.',
      'Hae komponenttikansiosta lausekkeella #[0-9a-f]{3,8}. Jokainen osuma on väri, joka ohittaa tokenit.',
      'Kuvavertailu tarvitsee vakioidun ympäristön: sama selain, samat fontit, sama koko. Muuten vertaat koneita etkä ulkoasuja.',
    ],
    hypatia: [
      'Työkalu muistaa säännöt, jotta sinä voit ajatella poikkeuksia.',
      'Vihreä testiajo sanoo, ettei tunnettuja vikoja löytynyt. Se ei sano, että tulos on hyvä.',
      'Kun agentti tekee käyttöliittymän, anna sen katsottavaksi jollekulle, joka ei ole nähnyt kehotetta.',
    ],
  },
};
