window.DEFAULT_GALLERY=[
 {img:"img/galeri/dinneri.jpg",emoji:"\uD83C\uDF7D\ufe0f",cap:{fi:"Dinnerit ymp\u00e4ri Suomen",sv:"Middagar runtom i Finland",en:"Dinners across Finland"}},
 {img:"img/galeri/mokkireissu.jpg",emoji:"\uD83C\uDFD4\ufe0f",cap:{fi:"M\u00f6kkireissut ja saunailtat",sv:"Stugresor och bastukv\u00e4llar",en:"Cabin trips and sauna nights"}},
 {img:"img/galeri/mokkireissu.jpg",vid:"img/galeri/mokit.mp4",emoji:"🎬",cap:{fi:"M\u00f6kkireissu videolla",sv:"Stugresan p\u00e5 video",en:"Cabin trip on video"}},
 {img:"img/galeri/pikkujoulut.jpg",emoji:"\uD83C\uDF84",cap:{fi:"Pikkujoulut ja afterworkit",sv:"Julfester och afterworks",en:"Christmas parties & afterworks"}},
 {img:"img/galeri/afterworkit.jpg",emoji:"\uD83C\uDF7B",cap:{fi:"Afterworkit ja illanvietot",sv:"Afterworks och kv\u00e4llstr\u00e4ffar",en:"Afterworks and evenings out"}},
 {img:"img/galeri/yhteiso.jpg",emoji:"\uD83E\uDD1D",cap:{fi:"Yhteis\u00f6, joka tajuaa hypot",sv:"En gemenskap som f\u00f6rst\u00e5r l\u00e5gt",en:"A community that gets lows"}},
 {img:"img/galeri/yhteiso.jpg",vid:"img/galeri/yhteiso.mp4",emoji:"🎬",cap:{fi:"Miitit videolla",sv:"Tr\u00e4ffar p\u00e5 video",en:"Meetups on video"}},
 {img:"img/galeri/matkat.jpg",emoji:"\u2708\ufe0f",cap:{fi:"Matkat \u2013 yhdess\u00e4 uusiin maisemiin",sv:"Resor \u2013 tillsammans till nya vyer",en:"Trips \u2013 new places together"}}
];
const EVENTS=[
{c:"Espoo",t:"Pikkujoulut",cat:"Pikkujoulut",d:"Pe 13.11. · 18:00",place:"Ravintola Bodom Bar & Sauna",aud:["18–35","yli 35"],lang:"EN",finn:"Perjantai 13.11. klo 18:00",org:""},
{c:"Jyväskylä",t:"Pikkujoulut",cat:"Pikkujoulut",d:"Pe 13.11. · 18:15",place:"Ravintola Sohwi",aud:["18–35","yli 35"],lang:"EN",finn:"Perjantai 13.11. klo 18:15",org:""},
{c:"Kerava",t:"Jobs for Dogsin luento",cat:"Esittelyt",d:"La 14.11. · 11:00",place:"Jäspilänkatu 19",aud:["18–35","yli 35","15–17 huoltajan kanssa","huoltajat"],lang:"",finn:"Lauantaina 14.11. klo 11:00",org:"Jobs for Dogs"},
{c:"Kittilä",t:"Levin mökkireissu",cat:"Mökit",d:"Ma–su 16.–22.11.",place:"Levi",aud:["18–35","yli 35"],lang:"",finn:"Maanantai 16.11. – Sunnuntai 22.11.",org:"",full:true},
{c:"Tampere",t:"Nuorten ykköstyyppien ryhmä!",cat:"Lapsiperheille",d:"Ke 18.11. · 16:00",place:"Diabetes Pirkanmaa Ry",aud:["13–17","huoltajat"],lang:"",finn:"Keskiviikko 18.11. klo 16:00",org:"Diabetes Pirkanmaa ry",fam:true},
{c:"Etänä",t:"Hypokoira diabeetikon arjessa",cat:"Etätapaamiset",d:"Ke 18.11. · 19:00",place:"Verkossa · Webinaari",aud:["18–35","yli 35","15–17 huoltajan kanssa","huoltajat"],lang:"SV",finn:"Keskiviikko 18.11. klo 19:00",org:"Hypokoira ry",fam:true},
{c:"Vasa",t:"Kaffepaus",cat:"På svenska",d:"Tor 19.11. · 18:00",place:"Espresso House",aud:["18–35","yli 35"],lang:"SV",finn:"Torsdag 19.11. kl 18:00",org:""},
{c:"Tampere",t:"Ykkösten pikkujoulut!",cat:"Pikkujoulut",d:"Pe 20.11. · 18:00",place:"Green Hippo Tampere",aud:["18–35","yli 35"],lang:"EN",finn:"Perjantai 20.11. klo 18:00",org:""},
{c:"Vaasa",t:"Pumppuesittely",cat:"Esittelyt",d:"Ma 23.11. · 18:00",place:"VENN",aud:["18–35","yli 35","huoltajat"],lang:"",finn:"Maanantai 23.11. klo 18:00",org:"",partner:"mylife Diabetes Care"},
{c:"Vantaa",t:"Marraskuun dinner",cat:"Dinnerit",d:"Ti 24.11. · 18:00",place:"Ristorante il Siciliano – Flamingo",aud:["18–35","yli 35","huoltajat"],lang:"EN",finn:"Tiistai 24.11. klo 18:00",org:"",reg:true},
{c:"Brighton",t:"Ykköset Brightonissa",cat:"Matkat",d:"Ma–su 17.–23.5.",place:"Brighton, UK",aud:["18–35","yli 35"],lang:"EN",finn:"Maanantai 17.5. – Sunnuntai 23.5.",org:""},
{c:"Lahti",t:"Marraskuun dinner",cat:"Dinnerit",d:"Ke 25.11. · 18:00",place:"Amarillo Lahti",aud:["18–35","yli 35","huoltajat"],lang:"",finn:"Keskiviikko 25.11. klo 18:00",org:""},
{c:"Joensuu",t:"Marraskuun dinner",cat:"Dinnerit",d:"To 26.11. · 18:00",place:"Local Bistro",aud:["18–35","yli 35","huoltajat"],lang:"",finn:"Torstai 26.11. klo 18:00",org:""},
{c:"Kouvola",t:"Marraskuun dinner",cat:"Dinnerit",d:"To 26.11. · 18:00",place:"Frans & Rose, Kouvola",aud:["18–35","yli 35","huoltajat"],lang:"",finn:"Torstai 26.11. klo 18:00",org:""},
{c:"Seinäjoki",t:"Tunteiden säätelystä verensokerin säätelyyn",cat:"Illanvietot",d:"To 26.11. · 18:00",place:"Kampustalo, Seinäjoki-sali",aud:["18–35","yli 35","huoltajat"],lang:"",finn:"Torstai 26.11. klo 18:00",org:"Diabetes Etelä-Pohjanmaa ry"},
{c:"Helsinki",t:"Ykkösten pikkujoulut!",cat:"Pikkujoulut",d:"Pe 27.11. · 18:00",place:"Iguana Mannerheimintie",aud:["18–35","yli 35"],lang:"EN",finn:"Perjantai 27.11. klo 18:00",org:""},
{c:"Tampere",t:"Pumppuesittely",cat:"Esittelyt",d:"Ke 13.1. · 18:00",place:"Tampere",aud:["18–35","yli 35","huoltajat"],lang:"",finn:"Keskiviikko 13.1. klo 18:00",org:"",partner:"mylife Diabetes Care"},
{c:"Tampere",t:"Type One Fest nuorille aikuisille",cat:"Afterworkit",d:"La 10.4. · 12:00",place:"Tampere",aud:["18–35","15–17 huoltajan kanssa","huoltajat"],lang:"",finn:"Lauantai 10.4. klo 12:00",org:"",fam:true},
];

/* ============ I18N: FI / SV / EN language support ============ */
const I18N = {
fi:{joinBtn:"Liity jäseneksi · 25€/v",nav:["Tapahtumat","Yhteisö","Perheet","Nuoret 18–35","Hyvä tietää","Kauppa","Yhdistys"],
notice:"",heroBadge:"❤️ Ykköstyypin diabeetikoilta ykköstyypin diabeetikoille",heroBadge2:"100+ iltamiittiä vuodessa · 18+ v",
heroTitle:'Yhteisö,<br>joka tajuaa <span class="grad">hypot!</span> ❤️🥳',
heroList:['<b>100+ iltamiittiä</b> 18+ v ykköstyypin diabeetikoille vuodessa','<b>Kymmeniä tukiryhmiä</b> WhatsApissa, Facebookissa &amp; Discordissa','Jos <b>oot yli 18-vuotias ykkönen</b>, hyppää messiin! ☺️❤️'],
ctaFind:"🔎 Etsi tapahtuma",ctaGroups:"💬 Liity someryhmiin",ctaFam:"PS: Perhetoimintaan tästä →",
stats:["miittiä / vuosi","paikkakuntaa","WhatsApp-ryhmää","Facebook-ryhmää"],
nostotT:"Ajankohtaista & oikopolut",nostotS:"Kaikki etusivun nostot yhdessä näkymässä — kyselystä bingo-peliin, pumpputesteihin ja kauppaan.",
cards:[["Kysely · 2026","Suuri sensoriselvitys 2026","Kerro kokemuksesi glukoosisensoreista. Vastaa →"],["Uusi peli","Pikabingo","Ruksaa ruutu — neljä peräkkäin ja BINGO! Pelaa →"],["Pumpputesti","Testissä Tandem Mobi","Kokemuksia Suomen pienimmästä insuliinipumpusta. Lue arvio →"],["Keskusteluryhmät","Liity someryhmiin","Paikalliset ja aiheryhmät Facebookissa ja Discordissa. Ryhmiin →"],["18–35-vuotiaille","Nuorille aikuisille","Oma WhatsApp-ryhmä ja nuorten miitit. Lue lisää →"],["Älypumput","Alueelliset saatavuudet","Mitä pumppuja omalla hyvinvointialueellasi tarjotaan. Katso →"],["Merchiä!","Verkkokaupasta 🙂","Ykköstyyppien paidat ja muut tuotteet. Kauppaan →"],["@ykkostyypit","Seuraa Instagramissa","Kuvia miiteistä ja tulevat tapahtumat. Avaa Instagram →"]],
calT:"Tapahtumakalenteri",calS:"Dinnerit · Afterworkit · Pikkujoulut · Mökit · Matkat · Webinaarit · På svenska",
audAll:"Yli 18-vuotiaille",audFam:"Perheille",sortA:"Aikajärjestys ↓",sortD:"Aikajärjestys ↑",searchPh:"Hae kaupungilla, paikalla tai nimellä… (esim. Tampere, dinner, pumppu)",
count:(n,o)=>`${n} tapahtumaa · aikajärjestyksessä ${o?"vanhimmasta uusimpaan":"uusimmasta vanhimpaan"}`,more:"Lisätiedot →",fullBadge:"TÄYNNÄ",
someT:"Ykköset somessa",someS:"Kymmeniä tukiryhmiä WhatsApissa, Facebookissa ja Discordissa. Valitse omasi ja hyppää mukaan — ilman jäsenyyttäkin.",
tabs:["Facebook · 7 ryhmää","WhatsApp · 20+ aluetta","Discord"],waPh:"Hae aluetta… (esim. Tampere, Oulu, Lappi)",joinGroup:"Liity ryhmään →",
fbD:["Suurin ryhmä — asiaa diabeteksesta","Vapaa sana kaikesta, myös ykkösasioiden ulkopuolelta","Tiedotus kaikista tapahtumistamme","Svenskspråkig grupp","Löydä kavereita ykkösistä","Mieli kulkee mukanamme kuten ykkönenkin","Voiskohan kahden ykkösen suhde toimia 🫢"],
dcT:"Discord-palvelin",dcP:"Päivystävää höpötystä, pumppukanavat, yövalvojat hypoihin. Tule sellaisena kuin olet. 🌙",dcBtn:"Liity Discordiin →",
famT:"Perhetoiminta 👨‍👩‍👧‍👦",famS:"Ykköslapsen perheille ja läheisille ympäri Suomen. Osallistuminen ei vaadi jäsenyyttä. Aikuisten miitteihin voit tulla kysymään ja kuulemaan kokemuksia.",
famC:[["📬 Perheiden postituslista","Kerromme perhetapahtumista ~2×/kk. Voit poistua milloin vain.","Liity"],["💚 WhatsApp perheille","Valtakunnallinen + alueelliset ryhmät (Pirkanmaa, PK-seutu, Turku, Oulu…). Kysy, vertaa, hengähdä.","Katso ryhmät"],["📮 Ilmoita perhetapahtuma","Järjestätkö perhemiitin? Ilmoita se kalenteriin lomakkeella.","Lähetä ilmoitus"]],
famUp:"Tulevat perhetapahtumat",famPastS:"Näytä menneet aktiviteetit",famPast:"Kesäleiri Tampereella · Perhepiknik Helsinki · Hypokoira-luento Keravalla · Uinti-iltamat Oulussa. Kiitos kaikille mukana olleille! ❤️",
youngT:"Nuoret aikuiset 18–35 v ✨",youngS:"Oma yhteisö, omat miitit ja oma WhatsApp-ryhmä. Saat tulla laajemminkin kaikkiin aikuisten miitteihin — ikärajat lukevat jokaisessa kortissa.",
young:[["💬 18–35 WhatsApp","Nopein reitti seuraan: esittäydy, kysy pumpuista, sovi aftereille.","Liity ryhmään"],["🎪 Type One Fest 10.4. Tampere","Nuorten aikuisten oma festaripäivä. Merkitse kalenteriin!","Katso ohjelma"],["📣 Järjestä oma miitti?","Kerro idea, lisäämme sen kalenteriin ja tiedotamme FB-ryhmässä.","Ehdota miittiä"]],
knowT:"Hyvä tietää · Älypumppujen saatavuus",knowS:'Mitkä älypumput ovat käytössä hyvinvointialueillasi? Tiedot ovat <b>suuntaa-antavia</b> — alueen päätökset ja kilpailutukset ratkaisevat. Päivitetty: Tandem Mobi saatavuus alkaen <b>08/2026</b>.',
legend:["Vahvistettu edustajan / valmistajan toimesta","Käyttäjät raportoivat, ei vahvistusta","Ei saatavuustietoa"],regionSel:"Valitse hyvinvointialue",pumpPh:"Hae pumppua tai sensoria…",
fine:"Älypumpulla tarkoitamme laajasti automaatiojärjestelmiä (pumppu tai ohjaussovellus). Sensori-yhteensopivuus: Omnipod 5 ↔ Dexcom G6/G7 · 780G ↔ Guardian 4 / Simplera · Mobi & t:slim X2 ↔ Dexcom G6/G7 · mylife Loop ↔ Dexcom G6. CareSens Air ja FreeStyle Libre valikoiduilla alueilla.",
bingoT:"Pikabingo 🎯",bingoS:"Ruksaa ruutu — neljä peräkkäin vaaka, pysty tai vinoon ja BINGO!",bingoN:n=>`Tehtyjä bingoja: ${n.toLocaleString("fi-FI")}`,newCard:"🎲 Uusi kortti",
win:'🎉 BINGO! Neljä peräkkäin — oot virallinen ykköstyyppi! ',again:"Uusi kortti",sugT:"Ehdota uutta ruutua",sugPh:"Esim. Sensori irtosi yöllä tyynyyn…",send:"Lähetä",
sugNote:"Ehdotukset tarkistetaan ennen julkaisua. Emme kerää nimeä tai sähköpostia. 🙂",sugThanks:"Kiitos ehdotuksesta! Tarkistamme sen ennen julkaisua. ❤️",
survT:"Suuri sensoriselvitys 2026 🩸",survS:'Kerro kokemuksesi glukoosisensoreista. Vastaa <b>yksi sensorimalli kerrallaan</b> — voit lähettää uudelleen toiselle mallille. Käsittelemme vastaukset anonyymeinä tilastoina.',
steps:["1 Vastaaja","2 Sensori","3 Kokemus"],survLabels:["Vastaan…","Käyttäjän ikäryhmä","Sensorimalli","Käyttöaika","Mihin sensori on yhdistetty? (valitse kaikki)","Kokonais­tyytyväisyys (1–5)","Suosittelisitko? (0–10)","Toimivatko sensorit koko käyttöajan?","Haluaisitko vaihtaa mallia?","Hyvinvointialue (vapaaehtoinen)"],
conn:["Puhelin","Lukija","Pumppu","Kello","Seurantasovellus"],another:"Aion vastata myös toisesta sensorimallista",sendSurv:"Lähetä vastaus →",
survThanks:"Kiitos! Vastauksesi tallennettiin anonyymisti. Tulokset julkaistaan sivuilla ja somessa. ❤️",survAgain:"Voit nyt lähettää uuden vastauksen toiselle sensorimallille. 🙂",
oWho:["Itselleni","Lapselleni / läheiselleni"],oDur:["alle 1 kk","1–6 kk","yli 6 kk"],oWorks:["Kyllä, lähes aina","Useimmiten","Vaihtelevasti","Usein ongelmia"],oSwitch:["En","Ehkä","Kyllä"],
artT:"Artikkelit & testit",artS:"Laitteet, kokemukset ja tapahtumaraportit.",allArts:"Kaikki artikkelit →",
shopT:"Kauppa 🛍️",shopS:"Yleiskauppa (satunnaiset tuotteet & reissut) + paitakauppa. Esittelyversio — kassa demo.",cart:"🧺 Ostoskori",genT:"Satunnaiset & reissut",shirtT:"Paitakauppa",add:"Lisää koriin +",
cartT:"🧺 Ostoskori",cartEmpty:"Kori on tyhjä. Käy kurkkaamassa paitakauppa! 🙂",total:s=>`Yhteensä ${s.toFixed(2).replace(".",",")} €`,checkout:"Siirry kassaan (demo) →",checkoutThanks:"Demo-kassa: tässä siirtyisit maksamaan. Kiitos kun tuet vertaistukea! ❤️",
assocT:"Yhdistys",assocS:"Ykköstyypit ry — ykköstyypin diabeetikoilta ykköstyypin diabeetikoille, vuodesta 2017.",boardT:"Hallitus 2026",perksT:"Tutustu jäsenetuihin →",
joinT:"Liity jäseneksi · 25 €/vuosi",joinP1:"Tuet vertaistukitoimintaa ja Diabetesliiton toimintaa. Valtaosa varoista ohjataan markkinointiin, jotta tavoitamme ykköset somessa.",joinP2:"<b>Täyttämällä lomakkeen Diabetesliitto lähettää laskun postitse</b> — et tarvitse pankkitunnuksia tässä vaiheessä.",
perks:["✔ Tapahtumat & reissut jäsenhintaan","✔ Diabetes-lehti jäsenhintaan 18 €/v","✔ Vaikutat vertaistuen tulevaisuuteen"],
joinLabels:["Etunimi *","Sukunimi *","Osoite *","Postinumero *","Postitoimipaikka *","Arvo / ammatti","Puhelin","Sähköposti *","Syntymäaika *","Sairastan itse ykköstyypin diabetesta *","Sairastumisvuosi *","Äidinkieli *","Sukupuoli *","Diabeteslehti (18 €/v) *","Äänilehti","Haluan… *","Lisätiedot / muu maksaja","Olen lukenut Diabetesliiton rekisteriselosteen ja hyväksyn tietojeni käsittelyn *"],
joinPh:["","","","00100","","","","","pp.kk.vvvv","","esim. 2011","","","","","","Jos muu maksaja, lisää tähän yhteystiedot ja postitusosoite",""],
oYN:["Kyllä","En"],oLang:["Suomi","Ruotsi (Diabetes-lehden mukana Svensk Bilaga)","Muu"],oGen:["Mies","Nainen","Muu"],oMag:["Ei","Kyllä (18 €/v)"],oAudio:["En tarvitse","Tarvitsen myös äänilehtenä (Daisy, ei lisämaksua)"],oWant:["liittyä Ykköstyypit ry:n jäseneksi","liittyä Ykköstyypit ry:n jäseneksi JA pysyä myös nykyisen yhdistyksen jäsenenä","siirtää jäsenyyteni nykyisestä yhdistyksestä Ykköstyypit ry:n jäsenyydeksi"],
joinSend:"Lähetä liittymislomake →",joinThanks:"Kiitos! Diabetesliitto lähettää jäsenlaskun postitse. Tervetuloa! ❤️",
newsT:"Liity postituslistalle 💌",newsS:"Ilmoittelemme tulevista tapahtumista noin 2 kertaa kuukaudessa. Voit aina poistua listalta.",
newsPh:["Sähköposti","Etunimi","Sukunimi"],terms:'Hyväksyn <a href="#lista">yleiset ehdot</a> postituslistaa koskien',joinList:"Liity listalle",newsThanks:"Kiitos, lisäsimme sinut listalle! :)",
footH:["Yhdistys","Tapahtumat","Tietoa ja vinkkejä"],footBase:"Moderni uudelleensuunnittelu-konsepti · Alkuperäinen sisältö: ykkostyypit.fi",
ckT:"🍪 Evästeet",ckP:'Evästeillä tuetaan käyttökokemusta. <a href="#lista">Tietosuojaseloste</a>. Valitse: funktionaaliset (aina päällä), mieltymykset, tilastointi, markkinointi.',ckY:"Hyväksy",ckN:"Hylkää",
mReg:"📩 <b>Ilmoittautuminen:</b> Ilmoittaudu tästä — Google- tai Facebook-tilillä. Ravintolavaraus mitoitetaan ilmoittautuneiden mukaan.",mFull:"Tapahtuma on täynnä. Voit ilmoittautua varasijalle.",mAud:"👥 Soveltuu:",mProg:"💬 Ohjelma: rentoa vertaistukea, kuulumiset, pumppu- ja sensorivinkit. Kulut jokainen maksaa itse. Noudatamme turvallisemman tilan periaatteet. Moikka ja tuu vaikka yksin — et jää yksin! ❤️",
mCal:["📅 Google Kalenteri","📅 iCal","🔔 Tilaa kalenteri"],mGo:"Ilmoittaudu tästä →",mDone:"✔ Ilmoittauduttu! Nähdään! ❤️",mEnded:"<b>Tapahtuma on päättynyt / täynnä. Ilmoittautuminen ei ole enää mahdollista.</b>",mNews:'Haluatko tapahtumapostia? <a href="#lista">Liity postituslistalle</a> — noin 2×/kk.',
mMap:"Avaa kartta →",regNote:"Ykköslapsen läheisenä voit osallistua kyselläksesi ja kuullakseni kokemuksia aikuisilta. ❤️",orgBy:"🏷️ Järjestäjä:",coop:"🤝 Yhteistyössä:"},
sv:{joinBtn:"Bli medlem · 25€/år",nav:["Evenemang","Gemenskap","Familjer","Unga 18–35","Bra att veta","Butik","Föreningen"],
notice:"Detaljerat innehåll (evenemangsbeskrivningar, artiklar) på finska — växla till FI för full version.",
heroBadge:"❤️ Av typ 1-diabetiker, för typ 1-diabetiker",heroBadge2:"100+ kvällsträffar per år · 18+ år",
heroTitle:'En gemenskap<br>som fattar <span class="grad">hypon!</span> ❤️🥳',
heroList:['<b>100+ kvällsträffar</b> per år för typ 1-diabetiker över 18','<b>Dussintals stödgrupper</b> på WhatsApp, Facebook &amp; Discord','Är du <b>en typ 1:a över 18</b>, häng med! ☺️❤️'],
ctaFind:"🔎 Hitta evenemang",ctaGroups:"💬 Gå med i grupperna",ctaFam:"PS: Till familjeverksamheten →",
stats:["träffar / år","orter","WhatsApp-grupper","Facebook-grupper"],
nostotT:"Aktuellt & genvägar",nostotS:"All startsidans höjdpunkter samlade — från enkät till bingospel, pumptester och butik.",
cards:[["Enkät · 2026","Stora sensorundersökningen 2026","Berätta om dina erfarenheter av glukossensorer. Svara →"],["Nytt spel","Snabbingo","Kryssa rutan — fyra i rad och BINGO! Spela →"],["Pumptest","Test: Tandem Mobi","Erfarenheter av Finlands minsta insulinpump. Läs recensionen →"],["Diskussionsgrupper","Gå med i grupperna","Lokala och ämnesgrupper på Facebook och Discord. Till grupperna →"],["För 18–35-åringar","För unga vuxna","Egen WhatsApp-grupp och träffar för unga. Läs mer →"],["Smartpumpar","Regional tillgänglighet","Vilka pumpar erbjuds i din välfärdsregion. Se →"],["Merch!","Från webbbutiken 🙂","Typ 1-tröjor och andra produkter. Till butiken →"],["@ykkostyypit","Följ på Instagram","Bilder från träffar och kommande evenemang. Öppna Instagram →"]],
calT:"Evenemangskalender",calS:"Dinners · Afterworks · Julfester · Stugor · Resor · Webbinarier · På svenska",
audAll:"För över 18 år",audFam:"För familjer",sortA:"Tidsordning ↓",sortD:"Tidsordning ↑",searchPh:"Sök på stad, plats eller namn… (t.ex. Tammerfors, dinner, pump)",
count:(n,o)=>`${n} evenemang · i tidsordning ${o?"äldst först":"nyast först"}`,more:"Mer info →",fullBadge:"FULLT",
someT:"Typ 1:or på sociala medier",someS:"Dussintals stödgrupper på WhatsApp, Facebook och Discord. Välj din och häng med — utan medlemskap.",
tabs:["Facebook · 7 grupper","WhatsApp · 20+ regioner","Discord"],waPh:"Sök region… (t.ex. Tammerfors, Uleåborg, Lappland)",joinGroup:"Gå med i gruppen →",
fbD:["Största gruppen — diabetesfrågor","Fritt fram om allt, även utanför diabetes","Info om alla våra evenemang","Svenskspråkig grupp","Hitta vänner bland typ 1:or","Psyket följer med som typ 1:an","Tänk om två typ 1:or blir ett par 🫢"],
dcT:"Discord-server",dcP:"Snack dygnet runt, pumpkanaler, nattvakter för hypon. Kom som du är. 🌙",dcBtn:"Gå med i Discord →",
famT:"Familjeverksamhet 👨‍👩‍👧‍👦",famS:"För familjer och närstående till barn med typ 1-diabetes i hela Finland. Deltagande kräver inte medlemskap. Kom till vuxenträffar för att fråga och höra erfarenheter.",
famC:[["📬 Familjernas e-postlista","Vi berättar om familjeevenemang ~2×/mån. Avsluta när du vill.","Gå med"],["💚 WhatsApp för familjer","Riksomfattande + regionala grupper (Birkaland, Huvudstadsregionen, Åbo, Uleåborg…). Fråga, jämför, andas.","Se grupper"],["📮 Anmäl familjeevenemang","Ordna en familjeträff? Anmäl den till kalendern.","Skicka anmälan"]],
famUp:"Kommande familjeevenemang",famPastS:"Visa tidigare aktiviteter",famPast:"Sommarläger i Tammerfors · Familjepicknick i Helsingfors · Hypohund-föreläsning i Kervo · Simkvällar i Uleåborg. Tack till alla som var med! ❤️",
youngT:"Unga vuxna 18–35 år ✨",youngS:"Egen gemenskap, egna träffar och egen WhatsApp-grupp. Du får också komma på alla vuxenträffar — åldersgränser står på varje kort.",
young:[["💬 18–35 WhatsApp","Snabbaste vägen till sällskap: presentera dig, fråga om pumpar, boka afterwork.","Gå med"],["🎪 Type One Fest 10.4 Tammerfors","Unga vuxnas egen festivaldag. Boka kalendern!","Se programmet"],["📣 Ordna egen träff?","Berätta idén, vi lägger den i kalendern och informerar i FB-gruppen.","Föreslå träff"]],
knowT:"Bra att veta · Smartpumpars tillgänglighet",knowS:'Vilka smartpumpar används i din välfärdsregion? Uppgifterna är <b>riktgivande</b> — regionens beslut och upphandlingar avgör. Uppdaterat: Tandem Mobi tillgänglighet från <b>08/2026</b>.',
legend:["Bekräftat av ombud / tillverkare","Användare rapporterar, ej bekräftat","Ingen tillgänglighetsinfo"],regionSel:"Välj välfärdsregion",pumpPh:"Sök pump eller sensor…",
fine:"Med smartpump menar vi brett automationssystem (pump eller styr-app). Sensorkompatibilitet: Omnipod 5 ↔ Dexcom G6/G7 · 780G ↔ Guardian 4 / Simplera · Mobi & t:slim X2 ↔ Dexcom G6/G7 · mylife Loop ↔ Dexcom G6. CareSens Air och FreeStyle Libre i utvalda regioner.",
bingoT:"Snabbingo 🎯",bingoS:"Kryssa rutan — fyra i rad vågrätt, lodrätt eller diagonalt och BINGO!",bingoN:n=>`Gjorda bingon: ${n.toLocaleString("sv-SE")}`,newCard:"🎲 Nytt kort",
win:'🎉 BINGO! Fyra i rad — du är en officiell typ 1:a! ',again:"Nytt kort",sugT:"Föreslå en ny ruta",sugPh:"T.ex. Sensorn lossnade i kudden på natten…",send:"Skicka",
sugNote:"Förslag granskas före publicering. Vi samlar inte namn eller e-post. 🙂",sugThanks:"Tack för förslaget! Vi granskar det före publicering. ❤️",
survT:"Stora sensorundersökningen 2026 🩸",survS:'Berätta om dina erfarenheter av glukossensorer. Svara för <b>en sensormodell åt gången</b> — du kan skicka igen för en annan modell. Svaren behandlas som anonym statistik.',
steps:["1 Respondent","2 Sensor","3 Erfarenhet"],survLabels:["Svarar för…","Användarens åldersgrupp","Sensormodell","Användningstid","Vad är sensorn kopplad till? (välj alla)","Helhetsnöjdhet (1–5)","Skulle du rekommendera? (0–10)","Fungerade sensorerna hela tiden?","Vill du byta modell?","Välfärdsregion (frivillig)"],
conn:["Telefon","Läsare","Pump","Klocka","Följarapp"],another:"Jag tänker svara om en annan sensormodell också",sendSurv:"Skicka svar →",
survThanks:"Tack! Ditt svar sparades anonymt. Resultaten publiceras på sajten och sociala medier. ❤️",survAgain:"Du kan nu skicka ett nytt svar för en annan sensormodell. 🙂",
oWho:["Mig själv","Mitt barn / närstående"],oDur:["under 1 mån","1–6 mån","över 6 mån"],oWorks:["Ja, nästan alltid","För det mesta","Varierande","Ofta problem"],oSwitch:["Nej","Kanske","Ja"],
artT:"Artiklar & tester",artS:"Enheter, erfarenheter och evenemangsrapporter.",allArts:"Alla artiklar →",
shopT:"Butik 🛍️",shopS:"Allmän butik (enstaka produkter & resor) + tröjbutik. Demoversion — kassan är demo.",cart:"🧺 Varukorg",genT:"Enstaka & resor",shirtT:"Tröjbutik",add:"Lägg i korgen +",
cartT:"🧺 Varukorg",cartEmpty:"Korgen är tom. Kika in i tröjbutiken! 🙂",total:s=>`Totalt ${s.toFixed(2).replace(".",",")} €`,checkout:"Till kassan (demo) →",checkoutThanks:"Demokassa: här skulle du betala. Tack för att du stöder kamratstödet! ❤️",
assocT:"Föreningen",assocS:"Ykköstyypit rf — av typ 1-diabetiker, för typ 1-diabetiker, sedan 2017.",boardT:"Styrelse 2026",perksT:"Se medlemsförmånerna →",
joinT:"Bli medlem · 25 €/år",joinP1:"Du stöder kamratstödet och Diabetesförbundets verksamhet. Merparten går till marknadsföring så att vi når typ 1:or på sociala medier.",joinP2:"<b>Efter formuläret skickar Diabetesförbundet en faktura per post</b> — du behöver inga bankkoder nu.",
perks:["✔ Evenemang & resor till medlemspris","✔ Diabetes-tidningen för 18 €/år","✔ Du påverkar kamratstödets framtid"],
joinLabels:["Förnamn *","Efternamn *","Adress *","Postnummer *","Postanstalt *","Titel / yrke","Telefon","E-post *","Födelsedatum *","Har själv typ 1-diabetes *","Insjuknandeår *","Modersmål *","Kön *","Diabetestidning (18 €/år) *","Ljudtidning","Jag vill… *","Tilläggsinfo / annan betalare","Jag har läst Diabetesförbundets registerbeskrivning och godkänner behandlingen *"],
joinPh:["","","","00100","","","","","dd.mm.åååå","","t.ex. 2011","","","","","","Om annan betalar, lägg till kontakt och adress här",""],
oYN:["Ja","Nej"],oLang:["Finska","Svenska (med Svensk Bilaga)","Annat"],oGen:["Man","Kvinna","Annat"],oMag:["Nej","Ja (18 €/år)"],oAudio:["Behöver inte","Behöver även som ljudtidning (Daisy, utan extra kostnad)"],oWant:["bli medlem i Ykköstyypit rf","bli medlem i Ykköstyypit rf OCH stanna i min nuvarande förening","flytta mitt medlemskap till Ykköstyypit rf"],
joinSend:"Skicka medlemsformulär →",joinThanks:"Tack! Diabetesförbundet skickar fakturan per post. Välkommen! ❤️",
newsT:"Gå med i e-postlistan 💌",newsS:"Vi berättar om kommande evenemang cirka 2 gånger i månaden. Avsluta när du vill.",
newsPh:["E-post","Förnamn","Efternamn"],terms:'Jag godkänner <a href="#lista">villkoren</a> för e-postlistan',joinList:"Gå med i listan",newsThanks:"Tack, vi lade till dig på listan! :)",
footH:["Föreningen","Evenemang","Info och tips"],footBase:"Modernt redesign-koncept · Originalinnehåll: ykkostyypit.fi",
ckT:"🍪 Kakor",ckP:'Kakor stödjer användarupplevelsen. <a href="#lista">Dataskydd</a>. Välj: funktionella (alltid på), preferenser, statistik, marknadsföring.',ckY:"Godkänn",ckN:"Avböj",
mReg:"📩 <b>Anmälan:</b> Anmäl dig här — med Google- eller Facebook-konto. Restaurangbokningen anpassas efter antalet anmälda.",mFull:"Evenemanget är fullt. Du kan anmäla dig till reservplats.",mAud:"👥 Passar för:",mProg:"💬 Program: avslappnat kamratstöd, nyheter, pump- och sensortips. Var och en betalar själv. Vi följer tryggare-rum-principerna. Hej och kom gärna ensam — du blir inte ensam! ❤️",
mCal:["📅 Google Kalender","📅 iCal","🔔 Prenumerera på kalender"],mGo:"Anmäl dig här →",mDone:"✔ Anmäld! Vi ses! ❤️",mEnded:"<b>Evenemanget har avslutats / är fullt. Anmälan är inte längre möjlig.</b>",mNews:'Vill du ha evenemangspost? <a href="#lista">Gå med i listan</a> — ca 2×/mån.',
mMap:"Öppna kartan →",regNote:"Som närstående till ett barn med typ 1 kan du delta för att fråga och höra vuxnas erfarenheter. ❤️",orgBy:"🏷️ Arrangör:",coop:"🤝 I samarbete med:"},
en:{joinBtn:"Become a member · €25/yr",nav:["Events","Community","Families","Young 18–35","Good to know","Shop","Association"],
notice:"Detailed content (event descriptions, articles) is in Finnish — switch to FI for the full version.",
heroBadge:"❤️ By type 1 diabetics, for type 1 diabetics",heroBadge2:"100+ evening meetups a year · 18+ yrs",
heroTitle:'A community<br>that gets <span class="grad">hypos!</span> ❤️🥳',
heroList:['<b>100+ evening meetups</b> a year for type 1 diabetics over 18','<b>Dozens of support groups</b> on WhatsApp, Facebook &amp; Discord','If you’re <b>a type 1 over 18</b>, come join us! ☺️❤️'],
ctaFind:"🔎 Find an event",ctaGroups:"💬 Join the groups",ctaFam:"PS: To family activities →",
stats:["meetups / year","localities","WhatsApp groups","Facebook groups"],
nostotT:"Now & shortcuts",nostotS:"All homepage highlights in one view — from survey to bingo game, pump tests and shop.",
cards:[["Survey · 2026","Big sensor survey 2026","Tell us about your glucose sensors. Answer →"],["New game","Quick bingo","Tick a square — four in a row and BINGO! Play →"],["Pump test","Testing Tandem Mobi","Experiences with Finland’s smallest insulin pump. Read review →"],["Discussion groups","Join the groups","Local and topic groups on Facebook and Discord. To groups →"],["Ages 18–35","For young adults","Own WhatsApp group and young meetups. Read more →"],["Smart pumps","Regional availability","Which pumps are offered in your wellbeing region. See →"],["Merch!","From the webshop 🙂","Type 1 shirts and other products. To shop →"],["@ykkostyypit","Follow on Instagram","Photos from meetups and upcoming events. Open Instagram →"]],
calT:"Event calendar",calS:"Dinners · Afterworks · Christmas parties · Cabins · Trips · Webinars · På svenska",
audAll:"For over 18s",audFam:"For families",sortA:"Chronological ↓",sortD:"Chronological ↑",searchPh:"Search by city, venue or name… (e.g. Tampere, dinner, pump)",
count:(n,o)=>`${n} events · in chronological order ${o?"oldest first":"newest first"}`,more:"More info →",fullBadge:"FULL",
someT:"Type 1s on social media",someS:"Dozens of support groups on WhatsApp, Facebook and Discord. Pick yours and jump in — no membership needed.",
tabs:["Facebook · 7 groups","WhatsApp · 20+ regions","Discord"],waPh:"Search region… (e.g. Tampere, Oulu, Lapland)",joinGroup:"Join the group →",
fbD:["Biggest group — diabetes matters","Free talk about everything, beyond diabetes too","Announcements of all our events","Swedish-language group","Find friends among type 1s","Mind travels with us like type 1 does","Could two type 1s be a couple 🫢"],
dcT:"Discord server",dcP:"Chatting around the clock, pump channels, night watch for hypos. Come as you are. 🌙",dcBtn:"Join Discord →",
famT:"Family activities 👨‍👩‍👧‍👦",famS:"For families and loved ones of children with type 1 diabetes across Finland. No membership needed. Come to adult meetups to ask and hear experiences.",
famC:[["📬 Families’ mailing list","We tell about family events ~2×/mo. Leave anytime.","Join"],["💚 WhatsApp for families","Nationwide + regional groups (Pirkanmaa, capital region, Turku, Oulu…). Ask, compare, breathe.","See groups"],["📮 Submit a family event","Organising a family meetup? Submit it to the calendar.","Send submission"]],
famUp:"Upcoming family events",famPastS:"Show past activities",famPast:"Summer camp in Tampere · Family picnic in Helsinki · Hypo-dog lecture in Kerava · Swim evenings in Oulu. Thanks to everyone who joined! ❤️",
youngT:"Young adults 18–35 ✨",youngS:"Own community, own meetups and own WhatsApp group. You’re also welcome to all adult meetups — age limits are on each card.",
young:[["💬 18–35 WhatsApp","Fastest route to company: introduce yourself, ask about pumps, arrange afterworks.","Join"],["🎪 Type One Fest 10.4 Tampere","Young adults’ own festival day. Save the date!","See programme"],["📣 Organise your own meetup?","Tell us the idea, we’ll add it to the calendar and announce in the FB group.","Suggest a meetup"]],
knowT:"Good to know · Smart pump availability",knowS:'Which smart pumps are used in your wellbeing region? Data is <b>indicative</b> — regional decisions and tenders decide. Updated: Tandem Mobi availability from <b>08/2026</b>.',
legend:["Confirmed by representative / manufacturer","Users report use, not confirmed","No availability info"],regionSel:"Select wellbeing region",pumpPh:"Search pump or sensor…",
fine:"By smart pump we broadly mean automation systems (pump or control app). Sensor compatibility: Omnipod 5 ↔ Dexcom G6/G7 · 780G ↔ Guardian 4 / Simplera · Mobi & t:slim X2 ↔ Dexcom G6/G7 · mylife Loop ↔ Dexcom G6. CareSens Air and FreeStyle Libre in selected regions.",
bingoT:"Quick bingo 🎯",bingoS:"Tick a square — four in a row horizontally, vertically or diagonally and BINGO!",bingoN:n=>`Bingos made: ${n.toLocaleString("en-US")}`,newCard:"🎲 New card",
win:'🎉 BINGO! Four in a row — you’re an official type 1! ',again:"New card",sugT:"Suggest a new square",sugPh:"E.g. Sensor fell off into the pillow at night…",send:"Send",
sugNote:"Suggestions are reviewed before publishing. We don’t collect names or emails. 🙂",sugThanks:"Thanks for the suggestion! We’ll review it before publishing. ❤️",
survT:"Big sensor survey 2026 🩸",survS:'Tell us about your glucose sensors. Answer for <b>one sensor model at a time</b> — you can submit again for another model. Responses are treated as anonymous statistics.',
steps:["1 Respondent","2 Sensor","3 Experience"],survLabels:["Answering for…","User’s age group","Sensor model","Time in use","What is the sensor connected to? (select all)","Overall satisfaction (1–5)","Would you recommend? (0–10)","Did sensors work the whole time?","Would you like to switch model?","Wellbeing region (optional)"],
conn:["Phone","Reader","Pump","Watch","Follower app"],another:"I will also answer for another sensor model",sendSurv:"Send answer →",
survThanks:"Thank you! Your answer was saved anonymously. Results will be published on the site and socials. ❤️",survAgain:"You can now submit a new answer for another sensor model. 🙂",
oWho:["Myself","My child / loved one"],oDur:["under 1 mo","1–6 mo","over 6 mo"],oWorks:["Yes, almost always","Mostly","Varies","Often problems"],oSwitch:["No","Maybe","Yes"],
artT:"Articles & tests",artS:"Devices, experiences and event reports.",allArts:"All articles →",
shopT:"Shop 🛍️",shopS:"General shop (occasional products & trips) + shirt shop. Demo version — checkout is demo.",cart:"🧺 Basket",genT:"Occasional & trips",shirtT:"Shirt shop",add:"Add to basket +",
cartT:"🧺 Basket",cartEmpty:"Basket is empty. Have a look at the shirt shop! 🙂",total:s=>`Total €${s.toFixed(2)}`,checkout:"To checkout (demo) →",checkoutThanks:"Demo checkout: you’d pay here. Thanks for supporting peer support! ❤️",
assocT:"Association",assocS:"Ykköstyypit ry — by type 1 diabetics, for type 1 diabetics, since 2017.",boardT:"Board 2026",perksT:"See member benefits →",
joinT:"Become a member · €25/year",joinP1:"You support peer support and the Diabetes Association. Most funds go to marketing so we reach type 1s on social media.",joinP2:"<b>After the form, the Diabetes Association will invoice you by post</b> — no bank codes needed now.",
perks:["✔ Events & trips at member price","✔ Diabetes magazine for €18/yr","✔ You shape the future of peer support"],
joinLabels:["First name *","Last name *","Address *","Postal code *","City *","Title / profession","Phone","Email *","Date of birth *","I have type 1 diabetes myself *","Year of diagnosis *","Mother tongue *","Gender *","Diabetes magazine (€18/yr) *","Audio magazine","I want to… *","Additional info / other payer","I have read the Diabetes Association’s register statement and accept processing *"],
joinPh:["","","","00100","","","","","dd.mm.yyyy","","e.g. 2011","","","","","","If someone else pays, add contact and address here",""],
oYN:["Yes","No"],oLang:["Finnish","Swedish (with Svensk Bilaga)","Other"],oGen:["Male","Female","Other"],oMag:["No","Yes (€18/yr)"],oAudio:["Don’t need","Need as audio too (Daisy, no extra cost)"],oWant:["join Ykköstyypit ry","join Ykköstyypit ry AND stay in my current association","transfer my membership to Ykköstyypit ry"],
joinSend:"Send membership form →",joinThanks:"Thank you! The Diabetes Association will invoice you by post. Welcome! ❤️",
newsT:"Join the mailing list 💌",newsS:"We tell about upcoming events about 2 times a month. You can leave anytime.",
newsPh:["Email","First name","Last name"],terms:'I accept the <a href="#lista">general terms</a> for the mailing list',joinList:"Join the list",newsThanks:"Thank you, we added you to the list! :)",
footH:["Association","Events","Info and tips"],footBase:"Modern redesign concept · Original content: ykkostyypit.fi",
ckT:"🍪 Cookies",ckP:'Cookies support the user experience. <a href="#lista">Privacy policy</a>. Choose: functional (always on), preferences, statistics, marketing.',ckY:"Accept",ckN:"Reject",
mReg:"📩 <b>Registration:</b> Sign up here — with a Google or Facebook account. The restaurant booking is sized by signups.",mFull:"The event is full. You can join the waiting list.",mAud:"👥 Suitable for:",mProg:"💬 Programme: relaxed peer support, news, pump and sensor tips. Everyone pays their own. We follow safer-space principles. Hi, come even alone — you won’t stay alone! ❤️",
mCal:["📅 Google Calendar","📅 iCal","🔔 Subscribe to calendar"],mGo:"Sign up here →",mDone:"✔ Signed up! See you! ❤️",mEnded:"<b>The event has ended / is full. Registration is no longer possible.</b>",mNews:'Want event mail? <a href="#lista">Join the mailing list</a> — about 2×/mo.',
mMap:"Open map →",regNote:"As a loved one of a type 1 child you may join to ask and hear adults’ experiences. ❤️",orgBy:"🏷️ Organiser:",coop:"🤝 In cooperation with:"}
};
let lang = localStorage.getItem("y1lang") || "fi";
if(!I18N[lang]) lang = "fi";
const T = () => I18N[lang];

const CATS=["Kaikki","Dinnerit","Pikkujoulut","Afterworkit","Illanvietot","Esittelyt","Mökit","Matkat","Etätapaamiset","På svenska","Lapsiperheille"];
let actCat="Kaikki", actAud="all", asc=true, query="";
const grid=document.getElementById('eventGrid'),famGrid=document.getElementById('famGrid');
const chips=document.getElementById('catChips');
CATS.forEach(c=>{const b=document.createElement('button');b.className='chip'+(c==="Kaikki"?" active":"");b.textContent=c;b.onclick=()=>{actCat=c;document.querySelectorAll('.chip').forEach(x=>x.classList.remove('active'));b.classList.add('active');render()};chips.appendChild(b)});
document.querySelectorAll('[data-aud]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-aud]').forEach(x=>x.classList.remove('active'));b.classList.add('active');actAud=b.dataset.aud;render()});
document.getElementById('sortBtn').onclick=e=>{asc=!asc;e.target.textContent=asc?T().sortA:T().sortD;render()};
document.getElementById('q').oninput=e=>{query=e.target.value.toLowerCase();render()};
function evCard(e,i){
 const t=T();
 const d=document.createElement('div');d.className='ev';
 d.innerHTML=`<div class="ev-top"><span>${e.d} · ${e.c}</span>${e.full?`<span class="full">${t.fullBadge}</span>`:`<span>${e.cat}</span>`}</div>
 <div class="ev-body"><h3>${e.t}</h3><div class="ev-meta">${e.finn}<br>📍 ${e.place}${e.org?`<br>${t.orgBy} <b>${e.org}</b>`:""}${e.partner?`<br>${t.coop} <b>${e.partner}</b>`:""}</div>
 <div class="ev-tags">${e.aud.map(a=>`<span>${a}</span>`).join('')}${e.lang==="EN"?'<span>🇬🇧 English speaking welcome</span>':''}${e.lang==="SV"?'<span>🇸🇪 Passar även svenskspråkiga</span>':''}</div>
 ${e.reg?`<div class="ev-meta">${t.regNote}</div>`:""}</div>
 <div class="ev-foot"><button class="btn btn-soft" data-i="${i}">${t.more}</button></div>`;
 d.querySelector('button').onclick=()=>openModal(e);
 return d;
}
function render(){
 const t=T();
 let list=EVENTS.map((e,i)=>({...e,i}));
 if(actAud==="perhe")list=list.filter(e=>e.fam||e.aud.includes("huoltajat")||e.aud.includes("13–17"));
 if(actCat!=="Kaikki")list=list.filter(e=>e.cat===actCat);
 if(query)list=list.filter(e=>(e.c+e.t+e.place+e.cat).toLowerCase().includes(query));
 if(!asc)list=[...list].reverse();
 grid.innerHTML="";list.forEach(e=>grid.appendChild(evCard(e,e.i)));
 document.getElementById('count').textContent=t.count(list.length,asc);
 famGrid.innerHTML="";EVENTS.filter(e=>e.fam||e.cat==="Lapsiperheille").forEach(e=>famGrid.appendChild(evCard(e,e.i)));
}
const modal=document.getElementById('eventModal'),mbody=document.getElementById('modalBody');
function openModal(e){
 const t=T();
 mbody.innerHTML=`<span class="k" style="color:#FF4D6D;font-weight:800;font-size:.75rem;letter-spacing:.08em">${e.cat.toUpperCase()} · ${e.c.toUpperCase()}</span>
 <h2>${e.c}: ${e.t}</h2>
 <p>📅 <b>${e.finn}</b><br>📍 ${e.place} · <a href="https://www.google.com/maps/search/${encodeURIComponent(e.place+" "+e.c)}" target="_blank" rel="noopener">${t.mMap}</a></p>
 <p>${e.full?t.mFull:t.mReg}</p>
 <p>${t.mAud} ${e.aud.join(" · ")}${e.lang==="EN"?"<br>🇬🇧 This event is suitable also for English speaking type 1 diabetics.":""}${e.lang==="SV"?"<br>🇸🇪 Evenemanget passar även svenskspråkiga typ 1-diabetiker.":""}</p>
 <p>${t.mProg}</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0"><a class="btn btn-soft" href="#" onclick="return false">${t.mCal[0]}</a><a class="btn btn-soft" href="#" onclick="return false">${t.mCal[1]}</a><a class="btn btn-soft" href="#" onclick="return false">${t.mCal[2]}</a></div>
 ${e.full?`<p>${t.mEnded}</p>`:`<button class="btn btn-primary big" onclick="this.textContent='${t.mDone}'">${t.mGo}</button>`}
 <p style="margin-top:12px;font-size:.85rem;color:#6f645c">${t.mNews}</p>`;
 modal.hidden=false;
}
document.getElementById('modalX').onclick=()=>modal.hidden=true;
modal.onclick=e=>{if(e.target===modal)modal.hidden=true};
// community
const FB=[["Ykköstyypin diabetes asiaryhmä ⭐"],["Ykköstyypin diabetes höpötysboksi ⭐"],["Ykköstyypin diabetes KAIKKI TAPAAMISET 📆"],["Diabetes typ 1 i Finland 🇸🇪"],["Ykköstyypin diabetes kaveri/lenkkiseurailmot"],["Ykköstyypin diabetes mielenterveys"],["Ykköstyypin diabetes sinkkuilmot 💗"]];
const WA=[["Asiaryhmä ⭐","Suurin ykkösten WhatsApp-ryhmä Suomessa."],["Höpötysboksi ⭐","Kaikelle muullekin kuin D-asialle."],["Etelä-Karjala","Lappeenranta jne"],["Etelä-Pohjanmaa","Seinäjoki jne"],["Etelä-Savo","Mikkeli jne"],["Itäinen Uusimaa","Porvoo, Sipoo jne"],["Kainuu","Kajaani jne"],["Kanta-Häme","Hämeenlinna jne"],["Keski-Pohjanmaa","Kokkola jne"],["Keski-Suomi","Jyväskylä, Jämsä, Äänekoski jne"],["Kymenlaakso","Kouvola, Kotka jne"],["Lappi","Kemi, Tornio, Rovaniemi, Kittilä jne"],["Läntinen Uusimaa","Kirkkonummi, Vihti, Nummela jne"],["Pääkaupunkiseutu","Helsinki, Espoo, Vantaa jne"],["Pirkanmaa","Tampere, Nokia, Ylöjärvi jne"],["Pohjanmaa","Vaasa jne"],["Pohjois-Karjala","Joensuu jne"],["Pohjois-Pohjanmaa","Oulu, Raahe, Kuusamo jne"],["Pohjois-Savo","Kuopio"],["Päijät-Häme","Lahti, Heinola jne"],["Satakunta","Pori, Rauma jne"],["Varsinais-Suomi","Turku, Salo, Raisio jne"]];
function gCard(t,d){return `<div class="g-card"><h4>${t}</h4><p>${d}</p><a href="#" onclick="return false">${T().joinGroup}</a></div>`}
function renderFB(){document.getElementById('fbGrid').innerHTML=FB.map((x,i)=>gCard(x[0],T().fbD[i])).join('')}
function renderWA(f=""){document.getElementById('waGrid').innerHTML=WA.filter(x=>(x[0]+x[1]).toLowerCase().includes(f.toLowerCase())).map(x=>gCard("WhatsApp · "+x[0],x[1])).join('')}
document.getElementById('waQ').oninput=e=>renderWA(e.target.value);
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');document.querySelectorAll('.pane').forEach(p=>p.classList.remove('active'));document.getElementById('pane-'+t.dataset.tab).classList.add('active')});
// availability
const REGIONS=["Etelä-Karjala","Etelä-Pohjanmaa","Etelä-Savo","HUS","Kainuu","Kanta-Häme","Keski-Pohjanmaa","Keski-Suomi","Kymenlaakso","Lappi","Pirkanmaa","Pohjanmaa","Pohjois-Karjala","Pohjois-Pohjanmaa","Pohjois-Savo","Päijät-Häme","Satakunta","Varsinais-Suomi"];
const DATA={"HUS":[2,2,1,2,2],"Pirkanmaa":[2,2,1,2,2],"Varsinais-Suomi":[2,2,1,2,1],"Pohjois-Pohjanmaa":[2,2,1,2,1],"Keski-Suomi":[1,2,0,2,1],"Lappi":[1,1,0,1,0],"Kainuu":[1,1,0,1,0]};
const sel=document.getElementById('regionSel');REGIONS.forEach(r=>{const o=document.createElement('option');o.textContent=r;if(r==="Pirkanmaa")o.selected=true;sel.appendChild(o)});
function renderAvail(){
 const tb=document.querySelector('#availTable tbody');tb.innerHTML="";
 const f=(document.getElementById('pumpQ').value||"").toLowerCase();
 REGIONS.filter(r=>r.toLowerCase().includes(f)||f===""||["omnipod","minimed","mobi","t:slim","loop","dexcom","guardian","simplera","caresens","libre"].some(p=>p.includes(f))).forEach(r=>{
  const v=DATA[r]||[1,1,0,1,0];
  const tr=document.createElement('tr');tr.innerHTML=`<td><b>${r}</b></td>`+v.map(s=>`<td><span class="cell c${s}">${s===2?"✔":s===1?"◐":"–"}</span></td>`).join('');
  if(sel.value===r)tr.style.background="#FFF6EC";
  tb.appendChild(tr);
 });
}
sel.onchange=renderAvail;document.getElementById('pumpQ').oninput=renderAvail;
document.getElementById('sensorList').innerHTML=["Omnipod 5 ↔ Dexcom G6/G7","780G ↔ Guardian 4 / Simplera","Mobi ↔ Dexcom G6/G7","t:slim X2 ↔ Dexcom G6/G7","mylife Loop ↔ Dexcom G6","FreeStyle Libre 2/3 valikoiduilla alueilla","CareSens Air valikoiduilla alueilla"].map(s=>`<span>${s}</span>`).join('');
// bingo
const SQUARES=["Sensori irtosi tyynyyn 🌙","Hypo kaupassa 🛒","'Sulla on SE sokeri?' 🙄","Yöllinen 3.20 📉","Dextro taskun pohjalla 🍬","Pumppu piippaa palaverissa 🔊","Kanyyli vääntyi 🤏","'Et sä tota voi syödä' 🍰","Libre sanoo LO, sormi 5.4 🤷","Letku kiinni ovenkahvassa 🚪","Korjaus + ylikorjaus 🎢","Sokeri 15 ennen dinneriä 😅","Puoliso herää hypoosi ennen sinua ❤️","Hoitsu kehuu TIR:ää 🎉","Resepti vanheni 📝","Kela-lomake takaisin 📄","Sensorikatkos saunassa 🧖","Hiilarilasku meni överiksi 🍕","Liikunta + hypo = eväät mukana 🏃","Yöpumpun hälytys mykistetty 🔕","Matkalaukku täynnä tarvikkeita 🧳","Lentoaseman turvatarkastus ✈️","'Ootko sä nyt low?' 😬","Täydellinen suora käyrä 📈","Hypo ja kokous samaan aikaan 💼"];
const BCAT={fi:["Arki","Viisaudet","Sokerit","Tekniikka","Hoito"],sv:["Vardag","Visdomar","Socker","Teknik","Vård"],en:["Daily","Wisdom","Sugars","Tech","Care"]};
let bingoState=[];
function newCard(){
 bingoState=[...SQUARES].sort(()=>Math.random()-.5).slice(0,25);
 const b=document.getElementById('bingoBoard');b.innerHTML="";
 bingoState.forEach((s,i)=>{
  const c=document.createElement('div');c.className='cell-b';c.setAttribute('role','gridcell');
  c.innerHTML=`<small>${BCAT[lang][i%5]}</small>${s}`;
  c.onclick=()=>{c.classList.toggle('on');checkBingo()};
  b.appendChild(c);
 });
 document.getElementById('bingoWin').hidden=true;
}
function checkBingo(){
 const cells=[...document.querySelectorAll('.cell-b')];const on=i=>cells[i].classList.contains('on');
 const lines=[];for(let r=0;r<5;r++)lines.push([0,1,2,3,4].map(c=>r*5+c));for(let c=0;c<5;c++)lines.push([0,1,2,3,4].map(r=>r*5+c));lines.push([0,6,12,18,24],[4,8,12,16,20]);
 let win=false;
 lines.forEach(L=>{let seq=0;for(let k=0;k<5;k++){if(on(L[k])){seq++;if(seq===4){win=true;L.slice(k-3,k+1).forEach(i=>cells[i].classList.add('win'))}}else seq=0}});
 if(win){document.getElementById('bingoWin').hidden=false;let n=parseInt((document.getElementById('bingoCount').textContent.match(/[\d\s]+/)||["1248"])[0].replace(/\s/g,''))+1;document.getElementById('bingoCount').textContent=T().bingoN(n)}
}
document.getElementById('newCard').onclick=newCard;document.getElementById('bingoAgain').onclick=newCard;
document.getElementById('suggestForm').onsubmit=e=>{e.preventDefault();e.target.reset();alert(T().sugThanks)};
// shop
const SHOP_G=[["❄️","Talven 2026 mökkeily Levillä, koko viikko","179 €"],["🏔️","Talven 2026 mökkeily Levillä, 3 yötä (max)","149 €"],["🛍️","“Ihan muina ykkösinä tässä” bag","6 €"],["⌚","Sokerit kelloon -konfigurointi","29–35 €"],["🎤","Annika Kyröläinen: luento diabeteksesta & liikunta","9,90 €"]];
const SHOP_S=[["🧥","YKKÖSTYYPPI-huppari, back print","39–53 €"],["🧥","YKKÖSTYYPPI vetoketjuhuppari, musta teksti","49 €"],["🧥","YKKÖSTYYPPI vetoketjuhuppari, valkoinen teksti","45 €"],["👕","Hoitov*tutus detected T-paita","24,99–39,99 €"],["👕","Occasionally high T-paita","24,99–39,99 €"],["👕","YKKÖSTYYPPI T-paita","29–35 €"],["👕","Älä koske mun letkuun T-paita","34,90 €"]];
let cart=[];
function shopCard(e){const d=document.createElement('div');d.className='shop';d.innerHTML=`<div class="img">${e[0]}</div><div class="pad"><b>${e[1]}</b><span class="price">${e[2]}</span><button class="btn btn-soft">${T().add}</button></div>`;d.querySelector('button').onclick=()=>{cart.push(e);document.getElementById('cartN').textContent=cart.length;renderCart()};return d}
function renderShop(){document.getElementById('shopGeneral').innerHTML="";document.getElementById('shopShirts').innerHTML="";SHOP_G.forEach(e=>document.getElementById('shopGeneral').appendChild(shopCard(e)));SHOP_S.forEach(e=>document.getElementById('shopShirts').appendChild(shopCard(e)))}
function renderCart(){
 const t=T();
 const w=document.getElementById('cartItems');w.innerHTML=cart.length?"":`<p>${t.cartEmpty}</p>`;
 cart.forEach((c,i)=>{const d=document.createElement('div');d.className='ci';d.innerHTML=`<span>${c[0]} ${c[1]}<br><small>${c[2]}</small></span><button class="btn btn-soft">✕</button>`;d.querySelector('button').onclick=()=>{cart.splice(i,1);document.getElementById('cartN').textContent=cart.length;renderCart()};w.appendChild(d)});
 const sum=cart.reduce((a,c)=>a+(parseFloat((c[2].match(/[\d,]+/)||["0"])[0].replace(',','.'))||0),0);
 document.getElementById('cartTotal').textContent=t.total(sum);
}
document.getElementById('openCart').onclick=()=>document.getElementById('cartDrawer').hidden=false;
document.getElementById('cartX').onclick=()=>document.getElementById('cartDrawer').hidden=true;
document.getElementById('checkout').onclick=()=>alert(T().checkoutThanks);
// forms
document.getElementById('survey').onsubmit=e=>{e.preventDefault();document.getElementById('surveyOk').textContent=T().survThanks;document.getElementById('surveyOk').hidden=false;if(document.getElementById('svAnother').checked)alert(T().survAgain);e.target.reset()};
document.getElementById('joinForm').onsubmit=e=>{e.preventDefault();document.getElementById('joinOk').textContent=T().joinThanks;document.getElementById('joinOk').hidden=false};
document.getElementById('newsForm').onsubmit=e=>{e.preventDefault();document.getElementById('newsOk').textContent=T().newsThanks;document.getElementById('newsOk').hidden=false};
document.getElementById('famEventForm').onsubmit=e=>{e.preventDefault();e.target.nextElementSibling.hidden=false;e.target.reset()};
document.querySelectorAll('[data-news]').forEach(f=>f.onsubmit=e=>{e.preventDefault();alert(T().newsThanks)});
const svS=document.getElementById('svSat'),svN=document.getElementById('svNps');
svS.oninput=()=>document.getElementById('svSatV').textContent=svS.value+"/5";svN.oninput=()=>document.getElementById('svNpsV').textContent=svN.value+"/10";
// nav
const burger=document.getElementById('burger'),mnav=document.getElementById('mobileNav');
burger.onclick=()=>{const o=mnav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
mnav.querySelectorAll('a').forEach(a=>a.onclick=()=>mnav.classList.remove('open'));
// cookies
const ck=document.getElementById('cookies');
if(!localStorage.getItem('y1ck'))ck.hidden=false;
document.getElementById('ckYes').onclick=()=>{localStorage.setItem('y1ck','1');ck.hidden=true};
document.getElementById('ckNo').onclick=()=>{localStorage.setItem('y1ck','0');ck.hidden=true};

/* ---- apply language to all static + dynamic UI ---- */
function setLabel(label,txt){const n=label.firstChild;if(n&&n.nodeType===3)n.nodeValue=txt+" ";else label.prepend(document.createTextNode(txt+" "))}
function applyI18n(){
 const t=T();
 document.documentElement.lang=lang==="fi"?"fi":lang;
 document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
 // header + notice
 document.querySelectorAll('.util-join').forEach(a=>a.textContent=t.joinBtn+" →");
 document.querySelectorAll('.nav a').forEach((a,i)=>{if(t.nav[i])a.textContent=t.nav[i]});
 document.querySelectorAll('#mobileNav a').forEach((a,i)=>{if(a.classList.contains('btn')){a.textContent=t.joinBtn}else if(t.nav[i])a.textContent=t.nav[i]});
 const notice=document.getElementById('langNotice');
 if(!t.notice){notice.hidden=true}else{notice.hidden=false;notice.querySelector('span').textContent="🌐 "+t.notice}
 // hero
 const pills=document.querySelectorAll('.hero-copy .pill');if(pills[0])pills[0].textContent=t.heroBadge;if(pills[1])pills[1].textContent=t.heroBadge2;
 document.querySelector('.hero-copy h1').innerHTML=t.heroTitle;
 document.querySelectorAll('.hero-list li').forEach((li,i)=>{if(t.heroList[i])li.innerHTML=t.heroList[i]});
 const ctas=document.querySelectorAll('.hero-cta .btn');if(ctas[0])ctas[0].textContent=t.ctaFind;if(ctas[1])ctas[1].textContent=t.ctaGroups;
 document.querySelector('.hero-cta .link').textContent=t.ctaFam;
 document.querySelectorAll('.stat span').forEach((s,i)=>{if(t.stats[i])s.textContent=t.stats[i]});
 // nostot
 document.querySelector('#nostot .sec-head h2').textContent=t.nostotT;
 document.querySelector('#nostot .sec-head p').textContent=t.nostotS;
 document.querySelectorAll('#nostot .p-card').forEach((c,i)=>{const d=t.cards[i];if(!d)return;c.querySelector('.k').textContent=d[0];c.querySelector('h3').textContent=d[1];c.querySelector('p').textContent=d[2]});
 // calendar
 document.querySelector('#tapahtumat .sec-head h2').textContent=t.calT;
 document.querySelector('#tapahtumat .sec-head p').textContent=t.calS;
 const auds=document.querySelectorAll('[data-aud]');if(auds[0])auds[0].textContent=t.audAll;if(auds[1])auds[1].textContent=t.audFam;
 document.getElementById('sortBtn').textContent=asc?t.sortA:t.sortD;
 document.getElementById('q').placeholder=t.searchPh;
 // community
 document.querySelector('#yhteiso .sec-head h2').textContent=t.someT;
 document.querySelector('#yhteiso .sec-head p').textContent=t.someS;
 document.querySelectorAll('#yhteiso .tab').forEach((b,i)=>{if(t.tabs[i])b.textContent=t.tabs[i]});
 document.getElementById('waQ').placeholder=t.waPh;
 if(!window.__dcCustom){document.querySelector('#pane-dc h3').textContent=t.dcT;
 document.querySelector('#pane-dc p').textContent=t.dcP;
 document.querySelector('#pane-dc .btn').textContent=t.dcBtn;}
 // families
 document.querySelector('#perheet .sec-head h2').textContent=t.famT;
 document.querySelector('#perheet .sec-head p').textContent=t.famS;
 document.querySelectorAll('#perheet .fam-card').forEach((c,i)=>{const d=t.famC[i];if(!d)return;c.querySelector('h3').textContent=d[0];c.querySelector('p').textContent=d[1];const b=c.querySelector('.btn');if(b)b.textContent=d[2]});
 document.querySelector('#perheet .sub').textContent=t.famUp;
 document.querySelector('#perheet .past summary').textContent="▶ "+t.famPastS;
 document.querySelector('#perheet .past p').textContent=t.famPast;
 // young
 document.querySelector('#nuoret .sec-head h2').textContent=t.youngT;
 document.querySelector('#nuoret .sec-head p').textContent=t.youngS;
 document.querySelectorAll('#nuoret .young-card').forEach((c,i)=>{const d=t.young[i];if(!d)return;c.querySelector('h3').textContent=d[0];c.querySelector('p').textContent=d[1];c.querySelector('.btn').textContent=d[2]});
 // know
 document.querySelector('#tieto .sec-head h2').textContent=t.knowT;
 document.querySelector('#tieto .sec-head p').innerHTML=t.knowS;
 document.querySelectorAll('#tieto .legend span').forEach((s,i)=>{if(t.legend[i])s.innerHTML=s.querySelector('.dot').outerHTML+" "+t.legend[i]});
 document.getElementById('regionSel').setAttribute('aria-label',t.regionSel);
 document.getElementById('pumpQ').placeholder=t.pumpPh;
 document.querySelector('#tieto .fine').textContent=t.fine;
 // bingo
 document.querySelector('#bingo .sec-head h2').textContent=t.bingoT;
 document.querySelector('#bingo .sec-head p').firstChild.nodeValue=t.bingoS+" ";
 document.getElementById('newCard').textContent=t.newCard;
 document.querySelector('#suggestForm h3').textContent=t.sugT;
 document.getElementById('suggestText').placeholder=t.sugPh;
 document.querySelector('#suggestForm .btn').textContent=t.send;
 document.querySelector('#suggestForm small').textContent=t.sugNote;
 // survey
 document.querySelector('#kysely .sec-head h2').textContent=t.survT;
 document.querySelector('#kysely .sec-head p').innerHTML=t.survS;
 document.querySelectorAll('#kysely .step').forEach((s,i)=>{if(t.steps[i])s.textContent=t.steps[i]});
 document.querySelectorAll('#kysely .s-grid > label').forEach((l,i)=>{if(t.survLabels[i]!==undefined)setLabel(l,t.survLabels[i])});
 document.querySelectorAll('#kysely .checks label').forEach((l,i)=>{if(t.conn[i]!==undefined)l.lastChild.nodeValue=" "+t.conn[i]});
 const setOpts=(id,arr)=>{const s=document.getElementById(id);if(s&&arr)[...s.options].forEach((o,i)=>{if(arr[i]!==undefined)o.textContent=arr[i]})};
 setOpts('svWho',t.oWho);setOpts('svAge',null);
 const ageMap={fi:["0–12","13–17","18–35","yli 35"],sv:["0–12","13–17","18–35","över 35"],en:["0–12","13–17","18–35","over 35"]};setOpts('svAge',ageMap[lang]);
 setOpts('svDur',t.oDur);setOpts('svWorks',t.oWorks);setOpts('svSwitch',t.oSwitch);
 document.getElementById('svAnother').parentElement.lastChild.nodeValue=" "+t.another;
 document.querySelector('#survey .btn').textContent=t.sendSurv;
 // articles
 document.querySelector('#artikkelit .sec-head h2').textContent=t.artT;
 document.querySelector('#artikkelit .sec-head p').textContent=t.artS;
 document.querySelector('#artikkelit .sec-head .btn').textContent=t.allArts;
 // shop
 document.querySelector('#kauppa .sec-head h2').textContent=t.shopT;
 document.querySelector('#kauppa .sec-head p').textContent=t.shopS;
 const oc=document.getElementById('openCart');oc.innerHTML=`${t.cart} (<span id="cartN">${document.getElementById('cartN').textContent}</span>)`;
 document.querySelectorAll('#kauppa .sub')[0].textContent=t.genT;
 document.querySelectorAll('#kauppa .sub')[1].textContent=t.shirtT;
 document.querySelector('#cartDrawer h3').textContent=t.cartT;
 document.getElementById('checkout').textContent=t.checkout;
 // assoc + join
 document.querySelector('#yhdistys .sec-head h2').textContent=t.assocT;
 document.querySelector('#yhdistys .sec-head p').textContent=t.assocS;
 document.querySelector('#yhdistys .board h3').textContent=t.boardT;
 document.querySelector('#yhdistys .board .link').textContent=t.perksT;
 document.querySelector('.join-copy h3').textContent=t.joinT;
 document.querySelectorAll('.join-copy p')[0].textContent=t.joinP1;
 document.querySelectorAll('.join-copy p')[1].innerHTML=t.joinP2;
 document.querySelectorAll('.join-copy .perks li').forEach((li,i)=>{if(t.perks[i])li.textContent=t.perks[i]});
 document.querySelectorAll('#joinForm .jf-grid > label').forEach((l,i)=>{if(t.joinLabels[i]!==undefined)setLabel(l,t.joinLabels[i])});
 document.querySelectorAll('#joinForm .jf-grid input[placeholder]').forEach(inp=>{const idx=[...document.querySelectorAll('#joinForm .jf-grid input[placeholder]')].indexOf(inp)});
 const jph=document.querySelectorAll('#joinForm input[placeholder], #joinForm textarea[placeholder]');
 const phMap=[null,null,null,t.joinPh[3],null,null,null,null,t.joinPh[8],null,t.joinPh[10]];
 jph.forEach((inp,i)=>{const mapIx=[3,8,10,16][i];if(mapIx!==undefined&&t.joinPh[mapIx])inp.placeholder=t.joinPh[mapIx]});
 const jSel=document.querySelectorAll('#joinForm select');
 const optMap=[t.oYN,t.oYN,t.oLang,t.oGen,t.oMag,t.oAudio,t.oWant];
 // selects order: sairastan, äidinkieli, sukupuoli, lehti, äänilehti, haluan (+ survey ones excluded by scoping to joinForm)
 const jOnly=[...document.querySelectorAll('#joinForm select')];
 const jOptMap=[t.oYN,t.oLang,t.oGen,t.oMag,t.oAudio,t.oWant];
 jOnly.forEach((s,si)=>{[...s.options].forEach((o,oi)=>{if(jOptMap[si]&&jOptMap[si][oi]!==undefined)o.textContent=jOptMap[si][oi]})});
 document.querySelector('#joinForm .btn').textContent=t.joinSend;
 // news
 document.querySelector('#lista h2').textContent=t.newsT;
 document.querySelector('#lista p').textContent=t.newsS;
 const nIn=document.querySelectorAll('#newsForm input');if(nIn[0])nIn[0].placeholder=t.newsPh[0];if(nIn[1])nIn[1].placeholder=t.newsPh[1];if(nIn[2])nIn[2].placeholder=t.newsPh[2];
 const nchk=document.querySelector('#newsForm .check');
 nchk.innerHTML='<input type="checkbox" required> '+t.terms;
 document.querySelector('#newsForm .btn').textContent=t.joinList;
 // footer
 document.querySelectorAll('footer h4').forEach((h,i)=>{if(t.footH[i])h.textContent=t.footH[i]});
 document.querySelector('.foot-base span').textContent=t.footBase;
 // cookies
 document.querySelector('.cookies strong').textContent=t.ckT;
 document.querySelector('.cookies p').innerHTML=t.ckP;
 document.getElementById('ckYes').textContent=t.ckY;
 document.getElementById('ckNo').textContent=t.ckN;
 // dynamic re-render
 render();renderFB();renderWA(document.getElementById('waQ').value);renderAvail();renderShop();renderCart();
 const bcm=document.getElementById('bingoCount').textContent.match(/[\d\s,]+/);
 const bcn=bcm?parseInt(bcm[0].replace(/[\s,]/g,"")):1248;
 document.getElementById('bingoCount').textContent=t.bingoN(isNaN(bcn)?1248:bcn);
}
function setLang(l){if(!I18N[l])return;lang=l;try{localStorage.setItem("y1lang",l)}catch(e){}applyI18n()}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));

render();renderFB();renderWA();renderAvail();renderShop();renderCart();applyI18n();
