/* ============================================================
   Ykköstyypit Admin Panel — hash route #admin
   3-language UI: FI / SV / EN (default FI).
   Manage: events, community, shop, articles, bingo,
   pump availability, sensors, discord, statistics.
   Data stored in localStorage (y1content_v1).
   ============================================================ */
(function(){
"use strict";
var $=function(s){return document.querySelector(s)};
var $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var clone=function(o){return JSON.parse(JSON.stringify(o))};
function normGal(list){var def=window.DEFAULT_GALLERY||[];list=(list&&list.length)?list.slice():[];if(!list.some(function(g){return g.img||g.vid})){list=clone(def)}else{var byCap={};list.forEach(function(g){byCap[(g.cap&&g.cap.fi)||""]=1});def.forEach(function(g){var c=(g.cap&&g.cap.fi)||"";if(!byCap[c]){list.push(clone(g));byCap[c]=1}})}return list}
var esc=function(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")};

/* ================= ADMIN I18N ================= */
var ADM_I18N={
fi:{loginTitle:"Admin-paneeli",loginSub:"Hallitse Ykköstyypit-sivustoa täältä. Demotunnus: <b>admin123</b>",loginPh:"Salasana",loginBtn:"Kirjaudu →",loginErr:"Väärä salasana.",backSite:"← Takaisin sivustolle",
brandSub:"Sisällönhallinta",tabDash:"📊 Paneeli",tabEvents:"📅 Tapahtumat",tabCom:"💬 Yhteisö",tabShop:"🛍️ Kauppa",tabArts:"📰 Artikkelit",tabBingo:"🎯 Bingo",tabPumps:"💧 Pumput",tabSet:"⚙️ Asetukset",viewSite:"🌐 Näytä sivusto",logout:"↩ Kirjaudu ulos",
dTitle:"📊 Yleistilanne",dSub:"Koko sivuston sisältö täällä. Muutokset näkyvät sivustolla heti ja tallentuvat selaimeen.",
stEvents:"Tapahtuma",stGroups:"Yhteisöryhmä",stProducts:"Tuote",stArts:"Artikkeli",stSquares:"Bingoruutu",stRegions:"Alue",
dNote:"💡 <b>Miten toimii?</b> Muokkaukset tallentuvat tähän selaimeen (localStorage). Siirrä toiselle koneelle: <b>Asetukset → Vie</b> JSON ja tuo se siellä.",
dAddEv:"+ Lisää tapahtuma",dAddProd:"Lisää tuote kauppaan",dBackup:"Varmuuskopio / palauta",
eTitle:"📅 Tapahtumat ({n})",eSub:"Lisää, muokkaa, poista, merkitse täynnä (TÄYNNÄ).",eSearch:"🔎 Hae…",eAdd:"+ Uusi tapahtuma",
thDate:"PÄIVÄ",thCity:"KAUPUNKI",thTitle:"OTSIKKO",thCat:"KATEGORIA",thStatus:"TILA",edit:"Muokkaa",del:"Poista",
evNew:"Uusi tapahtuma",evEdit:"Muokkaa tapahtumaa",fCity:"Kaupunki",fTitle:"Otsikko",fCat:"Kategoria",fDateS:"Lyhyt päivä (kortti)",fDateL:"Pitkä päivä",fPlace:"Paikka",fAud:"Kohderyhmä (pilkuilla)",fLang:"Kieli",fOrg:"Järjestäjä",fPartner:"Yhteistyö",
fFull:"TÄYNNÄ",fFam:"Perhetapahtuma (Perheille-suodattimeen)",fReg:"Ilmoittautumishuomio (läheisille)",
cancel:"Peruuta",save:"Tallenna",needTitle:"Otsikko vaaditaan.",confirmDelEv:"Poistetaanko: {x}?",
cTitle:"💬 Yhteisö",cSub:"Facebook- / WhatsApp-ryhmät + Discord-laatikko. Tyhjä FB-kuvaus käyttää automaattikäännöstä.",
fbH:"Facebook ({n})",waH:"WhatsApp ({n})",dcH:"Discord-laatikko",addBtn:"+ Lisää",autoTr:"(automaattikäännös)",
fbNew:"Uusi Facebook-ryhmä",fbEdit:"Muokkaa ryhmää",fName:"Ryhmän nimi",fFbDesc:"Oma kuvaus (tyhjä = automaattikäännös)",needName:"Nimi vaaditaan.",confirmDel:"Poistetaanko?",
waNew:"Uusi WhatsApp-ryhmä",waEdit:"Muokkaa ryhmää",fWaName:"Alue / nimi",fDesc:"Kuvaus",dcName:"Otsikko",dcBtn:"Painike",
sTitle:"🛍️ Kauppa",sSub:"Yleistuotteet + paitakauppa. Ostoskori ja loppusumma päivittyvät automaattisesti.",
shopG:"Satunnaiset & reissut",shopS:"Paitakauppa",prodNew:"Uusi tuote",prodEdit:"Muokkaa tuotetta",fIcon:"Ikoni (emoji)",fPrice:"Hinta",fProdName:"Tuotteen nimi",confirmDelProd:"Poistetaanko tuote?",
aTitle:"📰 Artikkelit ({n})",aSub:"Artikkelit & testit -osio.",artAdd:"+ Uusi artikkeli",artNew:"Uusi artikkeli",artEdit:"Muokkaa artikkelia",fTag:"Tunniste",fRead:"Lukutieto",fSummary:"Tiivistelmä",
bTitle:"🎯 Bingo ({n} ruutua)",bSub:"Lisää/poista ruutuja. Muutos sekoittaa kortin.",bNewPh:"Uuden ruudun teksti…",bAdd:"+ Lisää",
pTitle:"💧 Pumppujen saatavuus",pSub:"Klikkaa solua: – → ◐ → ✔. Selite ja huomautukset säilyvät sivustolla.",rgNewPh:"Uusi alue…",rgAdd:"+ Lisää alue",rgExists:"Alue on jo olemassa.",confirmDelRg:"Poistetaanko {x}?",sensH:"Sensorien yhteensopivuuslista",sensSave:"Tallenna sensorit",
setTitle:"⚙️ Asetukset & varmuuskopio",setSub:"Vie / tuo / nollaa + heron tilastoluvut.",
setNoteA:"💾 Tiedot tallentuvat tähän selaimeen (",setNoteB:" kt). Siirrä toiselle laitteelle lataamalla JSON ja tuomalla se siellä.",
heroStats:"Heron tilastoluvut",statN:"Luku ",statsSave:"Tallenna luvut",backupH:"Varmuuskopiointi",expBtn:"⬇ Lataa JSON (vie)",impBtn:"⬆ Lataa JSON (tuo)",resetBtn:"♻ Palauta oletukset",rawH:"Raakadata (vain luku)",impOk:"Tuonti onnistui!",impBad:"Virheellinen tiedosto.",resetConfirm:"KAIKKI muutokset poistetaan ja oletukset palautetaan. Oletko varma?",rgT:"👥 Ilmoittautuneet",rgName:"Nimi",rgEmail:"Sähköposti",rgGuests:"+",rgNote:"Viesti",rgTime:"Aika",rgEmpty:"Ei ilmoittautuneita vielä.",rgDel:"Poistetaanko tämä ilmoittautuminen?",csvBtn:"⬇ Lataa CSV",stT:"📖 Jäsenten tarinat",stAdd:"+ Lisää tarina",stNew:"Uusi tarina",stEdit:"Muokkaa tarinaa",qFI:"Lainaus (FI)",qSV:"Lainaus (SV)",qEN:"Lainaus (EN)",pName:"Nimi",pCity:"Kaupunki",fTitleSV:"Otsikko (SV)",fTitleEN:"Otsikko (EN)",fDt:"Tarkka alkuaika (kalenteria varten)",fDur:"Kesto (h)",anT:"📈 Analytiikka (Plausible)",anS:"Domain (esim. ykkostyypit.fi). Tyhjä = pois päältä. Tarvitset Plausible-tilin; skripti lisätään sivustolle automaattisesti.",anSave:"Tallenna",stRegs:"Ilmoittautumiset",tabInbox:"📥 Saapuneet",inT:"📥 Saapuneet",inS:"Kysely, uutiskirje ja jäsenhakemukset yhdessä paikassa.",svT:"📊 Kyselytulokset",svEmpty:"Ei vastauksia vielä.",svN:"Vastauksia",svSat:"Keskim. tyytyväisyys",svNps:"NPS-keskiarvo",svWho:"Vastaaja",svAge:"Ikä",svModel:"Malli",svSatH:"Tyytyv.",svNpsH:"NPS",svWorks:"Toimivuus",svSw:"Vaihto",svRegion:"Alue",nwT:"📌 Uutiskirje",nwEmpty:"Ei tilaajia vielä.",jnT:"📝 Jäsenhakemukset",jnEmpty:"Ei hakemuksia vielä.",jnView:"Näytä",clr:"Tyhjennä kaikki",confirmClear:"Tyhjennetäänkö lista?",sgT:"💡 Ehdotukset",sgEmpty:"Ei ehdotuksia.",sgAdd:"Lisää tauluun",blkPast:"🧹 Siivoa menneet",blkFull:"Merkitse TÄYNNÄ",blkDel:"Poista valitut",selNone:"Valitse ensin tapahtumia.",confirmBulkDel:"Poistetaanko valitut?",wlH:"Varasija",wlEmpty:"Ei varasijalaisia.",galH:"🖼️ Galleria",galAdd:"+ Lisää kuva",galNew:"Uusi kuva",galEdit:"Muokkaa kuvaa",galImg:"Esikatselukuvan URL (tyhjä = emoji)",galVid:"Videon URL (mp4, tyhjä = ei videota)",galEmoji:"Emoji",capFI:"Kuvateksti (FI)",capSV:"Kuvateksti (SV)",capEN:"Kuvateksti (EN)",pwT:"🔑 Vaihda salasana",pwCur:"Nykyinen salasana",pwNew:"Uusi salasana (väh. 4 merkkiä)",pwSave:"Tallenna salasana",pwOk:"Salasana vaihdettu!",pwBad:"Väärä salasana tai liian lyhyt.",chRegs:"Ilmoittautumiset / tapahtuma (top 8)",chMonths:"Tapahtumat / kuukausi"},
sv:{loginTitle:"Adminpanel",loginSub:"Hantera Ykköstyypit-webbplatsen här. Demolösenord: <b>admin123</b>",loginPh:"Lösenord",loginBtn:"Logga in →",loginErr:"Fel lösenord.",backSite:"← Tillbaka till sajten",
brandSub:"Innehållshantering",tabDash:"📊 Panel",tabEvents:"📅 Evenemang",tabCom:"💬 Gemenskap",tabShop:"🛍️ Butik",tabArts:"📰 Artiklar",tabBingo:"🎯 Bingo",tabPumps:"💧 Pumpar",tabSet:"⚙️ Inställningar",viewSite:"🌐 Visa sajten",logout:"↩ Logga ut",
dTitle:"📊 Översikt",dSub:"Allt webbplatsinnehåll här. Ändringar syns direkt på sajten och sparas i webbläsaren.",
stEvents:"Evenemang",stGroups:"Grupp",stProducts:"Produkt",stArts:"Artikel",stSquares:"Bingoruta",stRegions:"Region",
dNote:"💡 <b>Hur funkar det?</b> Redigeringar sparas i webbläsaren (localStorage). För en annan dator: <b>Inställningar → Exportera</b> JSON och importera där.",
dAddEv:"+ Lägg till evenemang",dAddProd:"Lägg till produkt",dBackup:"Säkerhetskopiera / återställ",
eTitle:"📅 Evenemang ({n})",eSub:"Lägg till, redigera, ta bort, markera fullt (TÄYNNÄ).",eSearch:"🔎 Sök…",eAdd:"+ Nytt evenemang",
thDate:"DATUM",thCity:"STAD",thTitle:"RUBRIK",thCat:"KATEGORI",thStatus:"STATUS",edit:"Redigera",del:"Ta bort",
evNew:"Nytt evenemang",evEdit:"Redigera evenemang",fCity:"Stad",fTitle:"Rubrik",fCat:"Kategori",fDateS:"Kort datum (kort)",fDateL:"Långt datum",fPlace:"Plats",fAud:"Målgrupp (kommaseparerad)",fLang:"Språk",fOrg:"Arrangör",fPartner:"Samarbete",
fFull:"FULLT (TÄYNNÄ)",fFam:"Familjeevenemang (till Familjer-filtret)",fReg:"Anmälningsnotis (för närstående)",
cancel:"Avbryt",save:"Spara",needTitle:"Rubrik krävs.",confirmDelEv:"Ta bort: {x}?",
cTitle:"💬 Gemenskap",cSub:"Facebook- / WhatsApp-grupper + Discord-ruta. Tom FB-beskrivning använder automatisk översättning.",
fbH:"Facebook ({n})",waH:"WhatsApp ({n})",dcH:"Discord-ruta",addBtn:"+ Lägg till",autoTr:"(automatisk översättning)",
fbNew:"Ny Facebook-grupp",fbEdit:"Redigera grupp",fName:"Gruppnamn",fFbDesc:"Egen beskrivning (tom = automatisk översättning)",needName:"Namn krävs.",confirmDel:"Ta bort?",
waNew:"Ny WhatsApp-grupp",waEdit:"Redigera grupp",fWaName:"Region / namn",fDesc:"Beskrivning",dcName:"Rubrik",dcBtn:"Knapp",
sTitle:"🛍️ Butik",sSub:"Allmänna produkter + tröjbutik. Varukorg och totalsumma uppdateras automatiskt.",
shopG:"Enstaka & resor",shopS:"Tröjbutik",prodNew:"Ny produkt",prodEdit:"Redigera produkt",fIcon:"Ikon (emoji)",fPrice:"Pris",fProdName:"Produktnamn",confirmDelProd:"Ta bort produkten?",
aTitle:"📰 Artiklar ({n})",aSub:"Avdelningen Artiklar & tester.",artAdd:"+ Ny artikel",artNew:"Ny artikel",artEdit:"Redigera artikel",fTag:"Etikett",fRead:"Läsinfo",fSummary:"Sammanfattning",
bTitle:"🎯 Bingo ({n} rutor)",bSub:"Lägg till/ta bort rutor. Ändring blandar kortet.",bNewPh:"Ny ruttext…",bAdd:"+ Lägg till",
pTitle:"💧 Pumptillgänglighet",pSub:"Klicka cell: – → ◐ → ✔. Förklaring och varningar finns kvar på sajten.",rgNewPh:"Ny region…",rgAdd:"+ Lägg till region",rgExists:"Regionen finns redan.",confirmDelRg:"Ta bort {x}?",sensH:"Sensorkompatibilitetslista",sensSave:"Spara sensorer",
setTitle:"⚙️ Inställningar & backup",setSub:"Exportera / importera / nollställ + hjältens statistiknummer.",
setNoteA:"💾 Data sparas i webbläsaren (",setNoteB:" kB). För en annan enhet: ladda ner JSON och importera där.",
heroStats:"Hjältens statistiknummer",statN:"Nummer ",statsSave:"Spara nummer",backupH:"Säkerhetskopiering",expBtn:"⬇ Ladda ner JSON (exportera)",impBtn:"⬆ Ladda upp JSON (importera)",resetBtn:"♻ Återställ standard",rawH:"Rådata (skrivskyddad)",impOk:"Import lyckades!",impBad:"Ogiltig fil.",resetConfirm:"ALLA ändringar raderas och standard återställs. Säker?",rgT:"👥 Anmälda",rgName:"Namn",rgEmail:"E-post",rgGuests:"+",rgNote:"Meddelande",rgTime:"Tid",rgEmpty:"Inga anmälningar ännu.",rgDel:"Ta bort anmälan?",csvBtn:"⬇ Ladda ner CSV",stT:"📖 Medlemmarnas berättelser",stAdd:"+ Lägg till berättelse",stNew:"Ny berättelse",stEdit:"Redigera berättelse",qFI:"Citat (FI)",qSV:"Citat (SV)",qEN:"Citat (EN)",pName:"Namn",pCity:"Stad",fTitleSV:"Rubrik (SV)",fTitleEN:"Rubrik (EN)",fDt:"Exakt starttid (för kalendern)",fDur:"Längd (h)",anT:"📈 Analys (Plausible)",anS:"Domän (t.ex. ykkostyypit.fi). Tom = av. Kräver Plausible-konto; skriptet läggs till automatiskt.",anSave:"Spara",stRegs:"Anmälningar",tabInbox:"📥 Inkorg",inT:"📥 Inkorg",inS:"Enkät, nyhetsbrev och medlemsansökningar på ett ställe.",svT:"📊 Enkätresultat",svEmpty:"Inga svar ännu.",svN:"Svar",svSat:"Medelnöjdhet",svNps:"NPS-snitt",svWho:"Svarande",svAge:"Ålder",svModel:"Modell",svSatH:"Nöjd",svNpsH:"NPS",svWorks:"Funktion",svSw:"Byte",svRegion:"Region",nwT:"📌 Nyhetsbrev",nwEmpty:"Inga prenumeranter ännu.",jnT:"📝 Medlemsansökningar",jnEmpty:"Inga ansökningar ännu.",jnView:"Visa",clr:"Rensa allt",confirmClear:"Rensa listan?",sgT:"💡 Förslag",sgEmpty:"Inga förslag.",sgAdd:"Lägg till på kortet",blkPast:"🧹 Städa gamla",blkFull:"Markera FULLT",blkDel:"Ta bort valda",selNone:"Välj evenemang först.",confirmBulkDel:"Ta bort valda?",wlH:"Reservplats",wlEmpty:"Ingen på reservplats.",galH:"🖼️ Galleri",galAdd:"+ Lägg till bild",galNew:"Ny bild",galEdit:"Redigera bild",galImg:"Förhandsbildens URL (tom = emoji)",galVid:"Video-URL (mp4, tom = ingen video)",galEmoji:"Emoji",capFI:"Bildtext (FI)",capSV:"Bildtext (SV)",capEN:"Bildtext (EN)",pwT:"🔑 Byt lösenord",pwCur:"Nuvarande",pwNew:"Nytt (minst 4 tecken)",pwSave:"Spara lösenord",pwOk:"Lösenordet bytt!",pwBad:"Fel lösenord eller för kort.",chRegs:"Anmälningar / evenemang (topp 8)",chMonths:"Evenemang / månad"},
en:{loginTitle:"Admin Panel",loginSub:"Manage the Ykköstyypit site here. Demo password: <b>admin123</b>",loginPh:"Password",loginBtn:"Log in →",loginErr:"Wrong password.",backSite:"← Back to site",
brandSub:"Content management",tabDash:"📊 Dashboard",tabEvents:"📅 Events",tabCom:"💬 Community",tabShop:"🛍️ Shop",tabArts:"📰 Articles",tabBingo:"🎯 Bingo",tabPumps:"💧 Pumps",tabSet:"⚙️ Settings",viewSite:"🌐 View site",logout:"↩ Log out",
dTitle:"📊 Overview",dSub:"All site content here. Changes appear on the site instantly and are stored in the browser.",
stEvents:"Events",stGroups:"Groups",stProducts:"Products",stArts:"Articles",stSquares:"Squares",stRegions:"Regions",
dNote:"💡 <b>How it works:</b> Edits are stored in this browser (localStorage). For another computer: <b>Settings → Export</b> JSON and import it there.",
dAddEv:"+ Add event",dAddProd:"Add product",dBackup:"Back up / restore",
eTitle:"📅 Events ({n})",eSub:"Add, edit, delete, mark full (TÄYNNÄ).",eSearch:"🔎 Search…",eAdd:"+ New event",
thDate:"DATE",thCity:"CITY",thTitle:"TITLE",thCat:"CATEGORY",thStatus:"STATUS",edit:"Edit",del:"Delete",
evNew:"New event",evEdit:"Edit event",fCity:"City",fTitle:"Title",fCat:"Category",fDateS:"Short date (card)",fDateL:"Long date",fPlace:"Venue",fAud:"Audience (comma separated)",fLang:"Language",fOrg:"Organiser",fPartner:"Cooperation",
fFull:"FULL (TÄYNNÄ)",fFam:"Family event (to Families filter)",fReg:"Registration note (for loved ones)",
cancel:"Cancel",save:"Save",needTitle:"Title is required.",confirmDelEv:"Delete: {x}?",
cTitle:"💬 Community",cSub:"Facebook / WhatsApp groups + Discord box. Empty FB description uses automatic translation.",
fbH:"Facebook ({n})",waH:"WhatsApp ({n})",dcH:"Discord box",addBtn:"+ Add",autoTr:"(automatic translation)",
fbNew:"New Facebook group",fbEdit:"Edit group",fName:"Group name",fFbDesc:"Custom description (empty = automatic translation)",needName:"Name is required.",confirmDel:"Delete?",
waNew:"New WhatsApp group",waEdit:"Edit group",fWaName:"Region / name",fDesc:"Description",dcName:"Title",dcBtn:"Button",
sTitle:"🛍️ Shop",sSub:"General products + shirt shop. Basket and total update automatically.",
shopG:"Occasional & trips",shopS:"Shirt shop",prodNew:"New product",prodEdit:"Edit product",fIcon:"Icon (emoji)",fPrice:"Price",fProdName:"Product name",confirmDelProd:"Delete product?",
aTitle:"📰 Articles ({n})",aSub:"The Articles & tests section.",artAdd:"+ New article",artNew:"New article",artEdit:"Edit article",fTag:"Tag",fRead:"Reading info",fSummary:"Summary",
bTitle:"🎯 Bingo ({n} squares)",bSub:"Add/remove squares. A change reshuffles the card.",bNewPh:"New square text…",bAdd:"+ Add",
pTitle:"💧 Pump availability",pSub:"Click a cell: – → ◐ → ✔. Legend and warnings stay on the site.",rgNewPh:"New region…",rgAdd:"+ Add region",rgExists:"Region already exists.",confirmDelRg:"Delete {x}?",sensH:"Sensor compatibility list",sensSave:"Save sensors",
setTitle:"⚙️ Settings & backup",setSub:"Export / import / reset + hero statistic numbers.",
setNoteA:"💾 Data is stored in this browser (",setNoteB:" KB). For another device, download JSON and import it there.",
heroStats:"Hero statistic numbers",statN:"Number ",statsSave:"Save numbers",backupH:"Backup",expBtn:"⬇ Download JSON (export)",impBtn:"⬆ Upload JSON (import)",resetBtn:"♻ Reset to defaults",rawH:"Raw data (read-only)",impOk:"Import successful!",impBad:"Invalid file.",resetConfirm:"ALL changes will be deleted and defaults restored. Are you sure?",rgT:"👥 Signups",rgName:"Name",rgEmail:"Email",rgGuests:"+",rgNote:"Message",rgTime:"Time",rgEmpty:"No signups yet.",rgDel:"Delete this signup?",csvBtn:"⬇ Download CSV",stT:"📖 Member stories",stAdd:"+ Add story",stNew:"New story",stEdit:"Edit story",qFI:"Quote (FI)",qSV:"Quote (SV)",qEN:"Quote (EN)",pName:"Name",pCity:"City",fTitleSV:"Title (SV)",fTitleEN:"Title (EN)",fDt:"Exact start time (for calendar)",fDur:"Duration (h)",anT:"📈 Analytics (Plausible)",anS:"Domain (e.g. ykkostyypit.fi). Empty = off. Needs a Plausible account; the script is added automatically.",anSave:"Save",stRegs:"Signups",tabInbox:"📥 Inbox",inT:"📥 Inbox",inS:"Survey, newsletter and membership applications in one place.",svT:"📊 Survey results",svEmpty:"No answers yet.",svN:"Answers",svSat:"Avg satisfaction",svNps:"Avg NPS",svWho:"Respondent",svAge:"Age",svModel:"Model",svSatH:"Sat.",svNpsH:"NPS",svWorks:"Works",svSw:"Switch",svRegion:"Region",nwT:"📌 Newsletter",nwEmpty:"No subscribers yet.",jnT:"📝 Membership applications",jnEmpty:"No applications yet.",jnView:"View",clr:"Clear all",confirmClear:"Clear the list?",sgT:"💡 Suggestions",sgEmpty:"No suggestions.",sgAdd:"Add to card",blkPast:"🧹 Clean past",blkFull:"Mark FULL",blkDel:"Delete selected",selNone:"Select events first.",confirmBulkDel:"Delete selected?",wlH:"Waiting list",wlEmpty:"Nobody waiting.",galH:"🖼️ Gallery",galAdd:"+ Add image",galNew:"New image",galEdit:"Edit image",galImg:"Preview image URL (empty = emoji)",galVid:"Video URL (mp4, empty = no video)",galEmoji:"Emoji",capFI:"Caption (FI)",capSV:"Caption (SV)",capEN:"Caption (EN)",pwT:"🔑 Change password",pwCur:"Current",pwNew:"New (min 4 chars)",pwSave:"Save password",pwOk:"Password changed!",pwBad:"Wrong password or too short.",chRegs:"Signups / event (top 8)",chMonths:"Events / month"}};
var admLang="fi";
try{admLang=localStorage.getItem("y1adminlang")||"fi"}catch(e){}
if(!ADM_I18N[admLang])admLang="fi";
function at(k,arg){var s=(ADM_I18N[admLang]&&ADM_I18N[admLang][k]!==undefined)?ADM_I18N[admLang][k]:ADM_I18N.fi[k];if(arg!==undefined)s=String(s).replace("{n}",arg).replace("{x}",arg).replace("{i}",arg);return s}
function setAdmLang(l){if(!ADM_I18N[l])return;admLang=l;try{localStorage.setItem("y1adminlang",l)}catch(e){}if(root){root.remove();root=null;buildRoot();syncAuth()}}

/* ---------- admin styles ---------- */
var css=[
"#admRoot{position:fixed;inset:0;z-index:200;background:#0e0d18;color:#eceaf7;font-family:Inter,system-ui,sans-serif;overflow:hidden}",
"#admRoot[hidden]{display:none}",
".adm-login{min-height:100%;display:grid;place-items:center;background:radial-gradient(600px 400px at 20% 10%,rgba(255,77,109,.18),transparent),radial-gradient(600px 400px at 85% 90%,rgba(124,77,255,.22),transparent),#0e0d18}",
".adm-card{background:#171626;border:1px solid #2b2a44;border-radius:22px;padding:34px;width:min(400px,92vw);box-shadow:0 30px 80px rgba(0,0,0,.5);text-align:center}",
".adm-card .brand-mark{width:52px;height:52px;border-radius:16px;display:inline-grid;place-items:center;font-weight:800;font-size:1.3rem;color:#fff;background:linear-gradient(135deg,#FF4D6D,#7C4DFF)}",
".adm-card h2{margin:14px 0 4px}.adm-card p{color:#9b95b5;font-size:.88rem;margin:0 0 16px}",
".adm-inp{width:100%;background:#0e0d18;border:1px solid #34335a;color:#fff;border-radius:12px;padding:12px 14px;font-size:.95rem;box-sizing:border-box}",
".adm-inp:focus{outline:none;border-color:#7C4DFF}",
"select.adm-inp,input.adm-inp,textarea.adm-inp{width:100%}",
".adm-btn{border:0;border-radius:12px;padding:11px 16px;font-weight:700;cursor:pointer;font-size:.9rem}",
".adm-p{background:linear-gradient(90deg,#FF4D6D,#7C4DFF);color:#fff}.adm-p:hover{filter:brightness(1.1)}",
".adm-s{background:#23233a;color:#eceaf7;border:1px solid #34335a}",
".adm-d{background:rgba(255,77,109,.14);color:#ff8ba0;border:1px solid rgba(255,77,109,.4)}",
".adm-app{display:grid;grid-template-columns:230px 1fr;height:100%}",
".adm-side{background:#141322;border-right:1px solid #262544;padding:20px 14px;display:flex;flex-direction:column;gap:4px;overflow:auto}",
".adm-logo{display:flex;align-items:center;gap:10px;padding:4px 8px 16px;font-weight:800}.adm-logo small{display:block;font-weight:500;color:#9b95b5;font-size:.72rem}",
".adm-tab{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:0;color:#b9b4d6;padding:11px 12px;border-radius:12px;font-size:.9rem;font-weight:600;cursor:pointer}",
".adm-tab:hover{background:#1d1c33;color:#fff}.adm-tab.on{background:linear-gradient(90deg,rgba(255,77,109,.22),rgba(124,77,255,.22));color:#fff}",
".adm-tab .n{margin-left:auto;background:#2b2a4d;border-radius:999px;font-size:.72rem;padding:2px 9px}",
".adm-lang{display:flex;gap:4px;padding:10px 8px 4px}.adm-lang button{flex:1;background:#1d1c33;border:1px solid #34335a;color:#9b95b5;border-radius:9px;padding:6px 0;font-size:.72rem;font-weight:800;cursor:pointer}.adm-lang button.on{background:#fff;color:#171725;border-color:#fff}",
".adm-main{overflow:auto;padding:26px;max-width:1060px}",
".adm-head{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px}.adm-head h2{margin:0;font-size:1.4rem}.adm-head p{margin:0;color:#9b95b5;font-size:.88rem;width:100%}",
".adm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:18px}",
".adm-stat{background:#171626;border:1px solid #2b2a44;border-radius:16px;padding:16px}.adm-stat b{font-size:1.6rem;display:block}.adm-stat span{color:#9b95b5;font-size:.82rem}",
".adm-table{width:100%;border-collapse:collapse;background:#171626;border-radius:16px;overflow:hidden;font-size:.87rem}",
".adm-table th{text-align:left;padding:11px 12px;background:#1d1c33;color:#9b95b5;font-size:.75rem;text-transform:uppercase;letter-spacing:.06em}",
".adm-table td{padding:10px 12px;border-top:1px solid #262544;vertical-align:middle}",
".adm-table tr:hover td{background:#1a1930}",
".adm-rowbtns{display:flex;gap:6px}.adm-rowbtns .adm-btn{padding:7px 11px;font-size:.78rem}",
".adm-badge{font-size:.7rem;font-weight:800;background:#2b2a4d;padding:3px 9px;border-radius:999px;white-space:nowrap}.adm-badge.full{background:#FF4D6D;color:#fff}",
".adm-form{display:grid;grid-template-columns:1fr 1fr;gap:12px;background:#171626;border:1px solid #2b2a44;border-radius:16px;padding:18px;margin-bottom:16px}",
".adm-form label{display:grid;gap:6px;font-size:.8rem;color:#b9b4d6;font-weight:600}.adm-form .full{grid-column:1/-1}",
".adm-check{display:flex!important;flex-direction:row!important;align-items:center;gap:8px}.adm-check input{width:18px;height:18px;accent-color:#FF4D6D}",
".adm-modal{position:fixed;inset:0;background:rgba(5,4,12,.7);display:grid;place-items:center;z-index:5;padding:16px}",
".adm-modal[hidden]{display:none}.adm-modalbox{background:#171626;border:1px solid #34335a;border-radius:20px;padding:22px;width:min(640px,94vw);max-height:88vh;overflow:auto}",
".adm-modalbox h3{margin:0 0 14px}",
".adm-cellc{width:44px;height:36px;border-radius:10px;border:1px solid #34335a;background:#0e0d18;color:#fff;font-size:1rem;cursor:pointer;font-weight:800}",
".adm-cellc.c2{background:rgba(0,208,155,.18);border-color:#00d09b;color:#00e6a8}.adm-cellc.c1{background:rgba(255,176,32,.14);border-color:#ffb020;color:#ffb020}.adm-cellc.c0{color:#8a86a8}",
".adm-note{background:rgba(124,77,255,.12);border:1px solid rgba(124,77,255,.4);border-radius:14px;padding:12px 16px;font-size:.85rem;color:#cfc9f5;margin-bottom:16px}",
".adm-flex{display:flex;gap:10px;flex-wrap:wrap;align-items:center}",
"textarea.adm-inp{min-height:90px;resize:vertical}",
"@media(max-width:860px){.adm-app{grid-template-columns:1fr}.adm-side{flex-direction:row;flex-wrap:wrap;align-items:center}.adm-logo{width:100%}.adm-grid{grid-template-columns:1fr 1fr}.adm-form{grid-template-columns:1fr}.adm-table{display:block;overflow-x:auto}}"
].join("\n");
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var st2=document.createElement("style");st2.textContent=".bars{display:grid;gap:8px;margin-bottom:18px}.brow{display:grid;grid-template-columns:1fr 140px 40px;gap:10px;align-items:center;font-size:.82rem;background:#171626;border:1px solid #2b2a44;border-radius:12px;padding:8px 12px}.brow span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.btrack{background:#0e0d18;border-radius:999px;height:10px;overflow:hidden}.bfill{background:linear-gradient(90deg,#FF4D6D,#7C4DFF);height:100%;border-radius:999px}.brow b{text-align:right}.inbox-sec{margin-bottom:26px}";document.head.appendChild(st2);

/* ---------- content store ---------- */
var KEY="y1content_v1";
var Defaults=null, Content={data:null};

function liveSensors(){return $$("#sensorList span").map(function(s){return s.textContent})}
function liveArticles(){return $$("#artikkelit .art-grid .art").map(function(a){return{k:a.querySelector(".k").textContent,h:a.querySelector("h3").textContent,p:a.querySelector("p").textContent,meta:a.querySelector(".meta").textContent}})}
function liveDiscord(){var h=$("#pane-dc h3"),p=$("#pane-dc p"),b=$("#pane-dc .btn");return{t:h?h.textContent:"",p:p?p.textContent:"",btn:b?b.textContent:""}}
function liveStats(){return $$(".stat strong").map(function(s){return s.textContent})}

function collectCurrent(){
  var d={v:1,events:clone(EVENTS),fb:FB.map(function(x){return x[0]}),fbDesc:{},
    wa:WA.map(function(x){return{t:x[0],d:x[1]}}),
    shopG:SHOP_G.map(function(p){return{icon:p[0],name:p[1],price:p[2]}}),
    shopS:SHOP_S.map(function(p){return{icon:p[0],name:p[1],price:p[2]}}),
    articles:liveArticles(),squares:clone(SQUARES),
    regions:clone(REGIONS),avail:clone(DATA),sensors:liveSensors(),
    discord:liveDiscord(),stats:liveStats(),stories:clone(window.DEFAULT_STORIES||[]),analytics:"",gallery:clone(window.DEFAULT_GALLERY||[])};
  d.events.forEach(function(e,i){if(!e.id)e.id="ev"+(i+1)});
  return d;
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(Content.data))}catch(e){}}
function renderSensors(list){var el=$("#sensorList");if(el)el.innerHTML=list.map(function(s){return "<span>"+esc(s)+"</span>"}).join("")}
function renderArticles(list){var g=$("#artikkelit .art-grid");if(!g)return;g.innerHTML=list.map(function(a){return '<article class="art"><span class="k">'+esc(a.k)+'</span><h3>'+esc(a.h)+'</h3><p>'+esc(a.p)+'</p><span class="meta">'+esc(a.meta)+'</span></article>'}).join("")}
function renderDiscord(d){window.__dcCustom=true;var h=$("#pane-dc h3"),p=$("#pane-dc p"),b=$("#pane-dc .btn");if(h)h.textContent=d.t;if(p)p.textContent=d.p;if(b)b.textContent=d.btn}
function renderStats(list){$$(".stat strong").forEach(function(s,i){if(list[i]!==undefined)s.textContent=list[i]})}
function rebuildRegionSel(){if(typeof sel==="undefined")return;sel.innerHTML="";REGIONS.forEach(function(r){var o=document.createElement("option");o.textContent=r;sel.appendChild(o)})}
function safeRerender(){
  try{render()}catch(e){} try{renderFB()}catch(e){}
  try{renderWA(document.getElementById("waQ")?document.getElementById("waQ").value:"")}catch(e){}
  try{renderAvail()}catch(e){} try{renderShop()}catch(e){} try{renderCart()}catch(e){} try{newCard()}catch(e){}
}
function applyData(d){
  EVENTS.length=0;d.events.forEach(function(e){EVENTS.push(e)});
  FB.length=0;d.fb.forEach(function(t){FB.push([t])});
  Content.data.fbDesc=d.fbDesc||{};
  WA.length=0;d.wa.forEach(function(x){WA.push([x.t,x.d])});
  SHOP_G.length=0;d.shopG.forEach(function(p){SHOP_G.push([p.icon,p.name,p.price])});
  SHOP_S.length=0;d.shopS.forEach(function(p){SHOP_S.push([p.icon,p.name,p.price])});
  SQUARES.length=0;d.squares.forEach(function(s){SQUARES.push(s)});
  REGIONS.length=0;d.regions.forEach(function(r){REGIONS.push(r)});
  Object.keys(DATA).forEach(function(k){delete DATA[k]});Object.assign(DATA,d.avail||{});
  renderSensors(d.sensors||[]);renderArticles(d.articles||[]);renderDiscord(d.discord||{t:"",p:"",btn:""});
  d.stories=d.stories||clone(window.DEFAULT_STORIES||[]);if(d.analytics===undefined)d.analytics="";d.gallery=normGal(d.gallery);d.galV=3;renderStats(d.stats||[]);rebuildRegionSel();safeRerender();
}

/* FB render override: custom desc else trilingual dict */
var _origFB=renderFB;
renderFB=function(){
  var t=T();
  document.getElementById("fbGrid").innerHTML=FB.map(function(x,i){
    var cd=Content.data&&Content.data.fbDesc?Content.data.fbDesc[i]:undefined;
    var desc=(cd!==undefined&&cd!=="")?cd:(t.fbD[i]||"");
    return gCard(x[0],desc);
  }).join("");
};

/* ---------- init store ---------- */
Defaults=collectCurrent();
(function initStore(){
  var raw=null;try{raw=localStorage.getItem(KEY)}catch(e){}
  if(raw){try{var d=JSON.parse(raw);if(d&&d.events){var hadV=d.galV;Content.data=d;applyData(d);if(hadV!==3)save();return}}catch(e){}}
  Content.data=clone(Defaults);save();
})();

/* ---------- router + auth ---------- */
var root=null,authed=false;
try{authed=sessionStorage.getItem("y1admin")==="1"}catch(e){}
var curTab="dash";

function buildRoot(){
  root=document.createElement("div");root.id="admRoot";root.hidden=true;
  root.innerHTML=
   '<div class="adm-login" id="admLogin"><div class="adm-card"><span class="brand-mark">Y1</span><h2>'+at("loginTitle")+'</h2><p>'+at("loginSub")+'</p><input class="adm-inp" id="admPw" type="password" placeholder="'+esc(at("loginPh"))+'" autocomplete="off"><div style="height:10px"></div><button class="adm-btn adm-p" id="admGo" style="width:100%">'+at("loginBtn")+'</button><p id="admErr" style="color:#ff8ba0;min-height:1.2em;margin:10px 0 0"></p><p style="margin-top:14px"><a href="#" id="admBack" style="color:#9b95b5">'+at("backSite")+'</a></p></div></div>'+
   '<div class="adm-app" id="admApp" hidden><aside class="adm-side"><div class="adm-logo"><span class="brand-mark" style="width:38px;height:38px;font-size:1rem">Y1</span><span>Ykköstyypit<br><small>'+at("brandSub")+'</small></span></div><div class="adm-lang">'+["fi","sv","en"].map(function(l){return '<button data-alang="'+l+'" class="'+(admLang===l?"on":"")+'">'+l.toUpperCase()+'</button>'}).join("")+'</div><div id="admTabs"></div><div style="flex:1"></div><button class="adm-tab" id="admView">🌐 '+at("viewSite").replace("🌐 ","")+'</button><button class="adm-tab" id="admOut">'+at("logout")+'</button></aside><main class="adm-main"><div id="admBody"></div></main></div>'+
   '<div class="adm-modal" id="admModal" hidden><div class="adm-modalbox"><h3 id="admMTitle"></h3><div id="admMBody"></div><div class="adm-flex" style="margin-top:14px;justify-content:flex-end"><button class="adm-btn adm-s" id="admMCancel">'+at("cancel")+'</button><button class="adm-btn adm-p" id="admMSave">'+at("save")+'</button></div></div></div>';
  document.body.appendChild(root);
  $("#admBack").onclick=function(e){e.preventDefault();location.hash=""};
  $("#admGo").onclick=tryLogin;
  $("#admPw").addEventListener("keydown",function(e){if(e.key==="Enter")tryLogin()});
  $("#admView").onclick=function(){location.hash=""};
  $("#admOut").onclick=function(){try{sessionStorage.removeItem("y1admin")}catch(e){} authed=false;syncAuth();location.hash=""};
  $("#admMCancel").onclick=closeModal;
  $("#admModal").addEventListener("click",function(e){if(e.target.id==="admModal")closeModal()});
  $$("#admRoot [data-alang]").forEach(function(b){b.onclick=function(){setAdmLang(b.dataset.alang)}});
  var tabs=[["dash",at("tabDash")],["events",at("tabEvents")],["com",at("tabCom")],["shop",at("tabShop")],["arts",at("tabArts")],["bingo",at("tabBingo")],["pumps",at("tabPumps")],["set",at("tabSet")],["inbox",at("tabInbox")]];
  $("#admTabs").innerHTML=tabs.map(function(t){return '<button class="adm-tab" data-tab="'+t[0]+'">'+t[1]+'<span class="n" id="admN-'+t[0]+'"></span></button>'}).join("");
  $$("#admTabs .adm-tab").forEach(function(b){b.onclick=function(){curTab=b.dataset.tab;renderAdmin()}});
}
function tryLogin(){
  var v=$("#admPw").value;
  var pw0="admin123";try{pw0=localStorage.getItem("y1adminpw")||"admin123"}catch(e){}if(v===pw0){authed=true;try{sessionStorage.setItem("y1admin","1")}catch(e){} syncAuth()}
  else{$("#admErr").textContent=at("loginErr")}
}
function syncAuth(){
  if(!root)return;
  var show=location.hash==="#admin";
  root.hidden=!show;
  document.body.style.overflow=show?"hidden":"";
  if(!show)return;
  $("#admLogin").style.display=authed?"none":"grid";
  $("#admApp").hidden=!authed;
  if(authed)renderAdmin();
}
window.addEventListener("hashchange",syncAuth);

/* ---------- modal helper ---------- */
var modalSave=null;
function openModal(title,bodyHTML,onSave){
  $("#admMTitle").textContent=title;$("#admMBody").innerHTML=bodyHTML;
  modalSave=onSave;$("#admModal").hidden=false;
}
function closeModal(){$("#admModal").hidden=true;modalSave=null}
function fld(label,inner,full){return '<label class="'+(full?"full":"")+'">'+esc(label)+inner+'</label>'}
function inp(id,val,ph){return '<input class="adm-inp" id="'+id+'" value="'+esc(val||"")+'" placeholder="'+esc(ph||"")+'">'}
function persist(){applyData(Content.data);save();safeRerender();updateCounts();renderAdmin()}

/* ---------- tab renderers ---------- */
function counts(){var d=Content.data;return{dash:"",events:d.events.length,com:d.fb.length+d.wa.length,shop:d.shopG.length+d.shopS.length,arts:d.articles.length,bingo:d.squares.length,pumps:d.regions.length,set:"",inbox:inboxCount()}}
function readLSA(k){try{var v=JSON.parse(localStorage.getItem(k));return Array.isArray(v)?v:[]}catch(x){return[]}}
function readLSJ(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(x){return{}}}
function csvDl(name,head,rows){var csv=head+"\n"+rows.map(function(r){return r.map(function(v){return '"'+String(v==null?"":v).replace(/"/g,'""')+'"'}).join(";")}).join("\n");var blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click()}
function inboxCount(){return readLSA("y1survey_v1").length+readLSA("y1news_v1").length+readLSA("y1join_v1").length+readLSA("y1bingo_sug_v1").length}
function parseEvDate(e){var m=String(e.d||"").match(/(\d{1,2})\.(\d{1,2})\./);if(!m)return null;var now=new Date(),y=now.getFullYear(),dt=new Date(y,+m[2]-1,+m[1]);if(dt.getTime()<now.getTime()-864e5)dt=new Date(y+1,+m[2]-1,+m[1]);return dt}
function isPastEv(e){if(e.dtStart){var d0=new Date(e.dtStart);return !isNaN(d0)&&d0.getTime()<Date.now()}var m=String(e.d||"").match(/(\d{1,2})\.(\d{1,2})\./);if(!m)return false;var now=new Date(),dt=new Date(now.getFullYear(),+m[2]-1,+m[1]);var diff=now.getTime()-dt.getTime();return diff>=0&&diff<62*864e5}
function monthOf(e){var dt=e.dtStart?new Date(e.dtStart):parseEvDate(e);if(!dt||isNaN(dt))return -1;return dt.getMonth()}
function regCountAdm(e){try{var r=JSON.parse(localStorage.getItem("y1regs_v1"))||{};var l=r[e.id];return l?l.length:0}catch(x){return 0}}
function totalRegsAdm(){try{var r=JSON.parse(localStorage.getItem("y1regs_v1"))||{};var n=0;Object.keys(r).forEach(function(k){n+=r[k].length});return n}catch(x){return 0}}
function chartsRegs(){var d=Content.data;var all=readLSJ("y1regs_v1");var rows=d.events.map(function(e){var l=all[e.id];return{t:e.t,n:l?l.length:0}}).filter(function(r){return r.n>0}).sort(function(a,b){return b.n-a.n}).slice(0,8);if(!rows.length)return "";var mx=rows[0].n;return '<h3>'+at("chRegs")+'</h3><div class="bars">'+rows.map(function(r){return '<div class="brow"><span>'+esc(r.t)+'</span><div class="btrack"><div class="bfill" style="width:'+Math.round(r.n/mx*100)+'%"></div></div><b>'+r.n+'</b></div>'}).join("")+'</div>'}
function chartsMonths(){var d=Content.data;var ms=[0,0,0,0,0,0,0,0,0,0,0,0];d.events.forEach(function(e){var m=monthOf(e);if(m>=0)ms[m]++});var mx=Math.max.apply(null,ms.concat([1]));return '<h3>'+at("chMonths")+'</h3><div class="bars">'+ms.map(function(n,i){return '<div class="brow"><span>'+(i+1)+'.</span><div class="btrack"><div class="bfill" style="width:'+Math.round(n/mx*100)+'%"></div></div><b>'+n+'</b></div>'}).join("")+'</div>'}
function updateCounts(){var c=counts();Object.keys(c).forEach(function(k){var el=$("#admN-"+k);if(el)el.textContent=c[k]})}

function renderAdmin(){
  $$("#admTabs .adm-tab").forEach(function(b){b.classList.toggle("on",b.dataset.tab===curTab)});
  var B=$("#admBody"),d=Content.data;
  if(curTab==="dash"){
    B.innerHTML='<div class="adm-head"><h2>'+at("dTitle")+'</h2><p>'+at("dSub")+'</p></div>'+
    '<div class="adm-grid">'+
    [[at("stEvents"),d.events.length],[at("stGroups"),d.fb.length+d.wa.length],[at("stProducts"),d.shopG.length+d.shopS.length],[at("stArts"),d.articles.length],[at("stSquares"),d.squares.length],[at("stRegions"),d.regions.length],[at("stRegs"),totalRegsAdm()]].map(function(s){return '<div class="adm-stat"><b>'+s[1]+'</b><span>'+s[0]+'</span></div>'}).join("")+'</div>'+chartsRegs()+chartsMonths()+
    '<div class="adm-note">'+at("dNote")+'</div>'+
    '<div class="adm-flex"><button class="adm-btn adm-p" data-go="events">'+at("dAddEv")+'</button><button class="adm-btn adm-s" data-go="shop">'+at("dAddProd")+'</button><button class="adm-btn adm-s" data-go="set">'+at("dBackup")+'</button></div>';
    $$("#admBody [data-go]").forEach(function(b){b.onclick=function(){curTab=b.dataset.go;renderAdmin()}});
  }
  else if(curTab==="events"){renderEvents(B,d)}
  else if(curTab==="com"){renderCom(B,d)}
  else if(curTab==="shop"){renderShopAdm(B,d)}
  else if(curTab==="arts"){renderArts(B,d)}
  else if(curTab==="bingo"){renderBingo(B,d)}
  else if(curTab==="pumps"){renderPumps(B,d)}
  else if(curTab==="inbox"){renderInbox(B,d)}
  else if(curTab==="set"){renderSettings(B,d)}
  updateCounts();
}

function openRegsModal(idx){
 var e=Content.data.events[idx];
 var all=readLSJ("y1regs_v1"),wall=readLSJ("y1wait_v1");
 var list=all[e.id]||[],wlist=wall[e.id]||[];
 var wHtml=wlist.length?'<h3 style="margin:14px 0 8px">'+at("wlH")+' ('+wlist.length+')</h3><table class="adm-table"><tbody>'+wlist.map(function(r,i){return '<tr><td style="width:40px">'+(i+1)+'</td><td><b>'+esc(r.n)+'</b></td><td>'+esc(r.e||"")+'</td><td>'+esc(r.ts||"")+'</td><td><button class="adm-btn adm-d" data-wdel="'+i+'" style="padding:7px 11px;font-size:.78rem">'+at("del")+'</button></td></tr>'}).join("")+'</tbody></table>':"";
 openModal("\U0001f465 "+e.t+" ("+list.length+")",
  (list.length?'<table class="adm-table"><thead><tr><th>'+at("rgName")+'</th><th>'+at("rgEmail")+'</th><th>'+at("rgGuests")+'</th><th>'+at("rgNote")+'</th><th>'+at("rgTime")+'</th><th></th></tr></thead><tbody>'+list.map(function(r,i){return '<tr><td><b>'+esc(r.n)+'</b></td><td>'+esc(r.e||"")+'</td><td>'+esc(r.g||"")+'</td><td>'+esc(r.note||"")+'</td><td>'+esc(r.ts||"")+'</td><td><button class="adm-btn adm-d" data-rdel="'+i+'" style="padding:7px 11px;font-size:.78rem">'+at("del")+'</button></td></tr>'}).join("")+'</tbody></table>':'<p style="color:#9b95b5">'+at("rgEmpty")+'</p>')+wHtml+
  (list.length?'<div class="adm-flex" style="margin-top:12px"><button class="adm-btn adm-s" id="csvBtn">'+at("csvBtn")+'</button></div>':""),
  function(){closeModal()});
 $$("#admModal [data-rdel]").forEach(function(b){b.onclick=function(){if(!confirm(at("rgDel")))return;var a2=readLSJ("y1regs_v1");(a2[e.id]||[]).splice(+b.dataset.rdel,1);try{localStorage.setItem("y1regs_v1",JSON.stringify(a2))}catch(x){}closeModal();openRegsModal(idx);renderAdmin()}});
 $$("#admModal [data-wdel]").forEach(function(b){b.onclick=function(){if(!confirm(at("rgDel")))return;var a3=readLSJ("y1wait_v1");(a3[e.id]||[]).splice(+b.dataset.wdel,1);try{localStorage.setItem("y1wait_v1",JSON.stringify(a3))}catch(x){}closeModal();openRegsModal(idx);renderAdmin()}});
 var cb=$("#csvBtn");if(cb)cb.onclick=function(){csvDl("ilmoittautuneet.csv",at("rgName")+";"+at("rgEmail")+";"+at("rgGuests")+";"+at("rgNote")+";"+at("rgTime"),list.map(function(r){return[r.n,r.e||"",r.g||"",r.note||"",r.ts||""]}))};
}
/* ----- events ----- */
function evCats(){return CATS.filter(function(c){return c!=="Kaikki"})}
function renderEvents(B,d){
  var q=(B.dataset.q||"").toLowerCase();
  var list=d.events.map(function(e,i){return{e:e,i:i}}).filter(function(x){return !q||(x.e.c+" "+x.e.t+" "+x.e.place+" "+x.e.cat).toLowerCase().indexOf(q)>-1});
  B.innerHTML='<div class="adm-head"><h2>'+at("eTitle",d.events.length)+'</h2><p>'+at("eSub")+'</p>'+
    '<input class="adm-inp" id="admEq" placeholder="'+esc(at("eSearch"))+'" value="'+esc(B.dataset.q||"")+'" style="max-width:260px;margin-left:auto"><button class="adm-btn adm-p" id="admEvAdd">'+at("eAdd")+'</button></div>'+
    '<div class="adm-flex" style="margin-bottom:10px"><button class="adm-btn adm-s" id="admPast">\U0001f9f9 '+at("blkPast")+'</button><button class="adm-btn adm-s" id="admBulkFull">'+at("blkFull")+'</button><button class="adm-btn adm-d" id="admBulkDel">'+at("blkDel")+'</button></div><table class="adm-table"><thead><tr><th><input type="checkbox" id="admSelAll"></th><th>'+at("thDate")+'</th><th>'+at("thCity")+'</th><th>'+at("thTitle")+'</th><th>'+at("thCat")+'</th><th>'+at("thStatus")+'</th><th>👥</th><th></th></tr></thead><tbody>'+
    list.map(function(x){var e=x.e;return '<tr><td><input type="checkbox" class="adm-sel" value="'+x.i+'"></td><td>'+esc(e.d)+'</td><td>'+esc(e.c)+'</td><td><b>'+esc(e.t)+'</b><br><small style="color:#9b95b5">'+esc(e.place||"")+'</small></td><td><span class="adm-badge">'+esc(e.cat)+'</span></td><td>'+(e.full?'<span class="adm-badge full">TÄYNNÄ</span>':"—")+'</td><td><button class="adm-btn adm-s" data-regs="'+x.i+'" style="padding:7px 11px;font-size:.78rem">👥 '+regCountAdm(e)+'</button></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-edit="'+x.i+'">'+at("edit")+'</button><button class="adm-btn adm-s" data-dup="'+x.i+'" title="dup">\u29c9</button><button class="adm-btn adm-d" data-del="'+x.i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>';
  $("#admEvAdd").onclick=function(){evForm(null)};
  $("#admEq").oninput=function(e){B.dataset.q=e.target.value;renderEvents(B,d);var n=$("#admEq");n.focus();n.setSelectionRange(n.value.length,n.value.length)};
  $$("#admBody [data-edit]").forEach(function(b){b.onclick=function(){evForm(d.events[+b.dataset.edit],+b.dataset.edit)}});
  $$("#admBody [data-del]").forEach(function(b){b.onclick=function(){var e=d.events[+b.dataset.del];if(confirm(at("confirmDelEv",e.c+": "+e.t))){d.events.splice(+b.dataset.del,1);persist()}}});
  $$("#admBody [data-regs]").forEach(function(b){b.onclick=function(){openRegsModal(+b.dataset.regs)}});
  var selAll=$("#admSelAll");if(selAll)selAll.onchange=function(e){$$("#admBody .adm-sel").forEach(function(c){c.checked=e.target.checked})};
  var selIdx=function(){return $$("#admBody .adm-sel").filter(function(c){return c.checked}).map(function(c){return +c.value})};
  $$("#admBody [data-dup]").forEach(function(b){b.onclick=function(){var s=Content.data.events[+b.dataset.dup];var c=JSON.parse(JSON.stringify(s));c.id="ev"+Date.now();Content.data.events.splice(+b.dataset.dup+1,0,c);persist()}});
  $("#admBulkFull").onclick=function(){var ix=selIdx();if(!ix.length){alert(at("selNone"));return}ix.forEach(function(i){Content.data.events[i].full=true});persist()};
  $("#admBulkDel").onclick=function(){var ix=selIdx();if(!ix.length){alert(at("selNone"));return}if(!confirm(at("confirmBulkDel")))return;ix.sort(function(a,b){return b-a}).forEach(function(i){Content.data.events.splice(i,1)});persist()};
  $("#admPast").onclick=function(){var n=Content.data.events.filter(function(e){return isPastEv(e)}).length;if(!n){alert("0");return}if(!confirm(at("confirmBulkDel")))return;Content.data.events=Content.data.events.filter(function(e){return !isPastEv(e)});persist()};
}
function evForm(e,idx){
  e=e||{c:"",t:"",cat:"Dinnerit",d:"",finn:"",place:"",aud:["18–35","yli 35"],lang:"",org:"",partner:"",full:false,fam:false,reg:false};
  var cats=evCats().map(function(c){return '<option'+(c===e.cat?" selected":"")+'>'+c+'</option>'}).join("");
  openModal(idx===undefined?at("evNew"):at("evEdit"),
   '<div class="adm-form" style="margin:0">'+
   fld(at("fCity"),inp("f_c",e.c))+fld(at("fTitle"),inp("f_t",e.t))+fld(at("fTitleSV"),inp("f_tsv",e.tSV||""))+fld(at("fTitleEN"),inp("f_ten",e.tEN||""))+
   fld(at("fCat"),'<select class="adm-inp" id="f_cat">'+cats+'</select>')+fld(at("fDateS"),inp("f_d",e.d,"Pe 13.11. · 18:00"))+
   fld(at("fDateL"),inp("f_finn",e.finn,"Perjantai 13.11. klo 18:00"),1)+fld(at("fDt"),'<input class="adm-inp" id="f_dt" type="datetime-local" value="'+esc(e.dtStart||"")+'">')+fld(at("fDur"),inp("f_dur",e.dtDur||"2","2"))+
   fld(at("fPlace"),inp("f_place",e.place),1)+
   fld(at("fAud"),inp("f_aud",(e.aud||[]).join(", ")),1)+
   fld(at("fLang"),'<select class="adm-inp" id="f_lang"><option value="">—</option><option'+(e.lang==="EN"?" selected":"")+'>EN</option><option'+(e.lang==="SV"?" selected":"")+'>SV</option></select>')+fld(at("fOrg"),inp("f_org",e.org||""))+
   fld(at("fPartner"),inp("f_partner",e.partner||""),1)+
   '<label class="adm-check"><input type="checkbox" id="f_full"'+(e.full?" checked":"")+'> '+at("fFull")+'</label>'+
   '<label class="adm-check"><input type="checkbox" id="f_fam"'+(e.fam?" checked":"")+'> '+at("fFam")+'</label>'+
   '<label class="adm-check"><input type="checkbox" id="f_reg"'+(e.reg?" checked":"")+'> '+at("fReg")+'</label>'+
   '</div>',
   function(){
     var ne={id:e.id||("ev"+Date.now()),c:$("#f_c").value,t:$("#f_t").value,tSV:$("#f_tsv").value.trim(),tEN:$("#f_ten").value.trim(),cat:$("#f_cat").value,dtStart:$("#f_dt").value,dtDur:$("#f_dur").value,d:$("#f_d").value,finn:$("#f_finn").value,place:$("#f_place").value,aud:$("#f_aud").value.split(",").map(function(s){return s.trim()}).filter(Boolean),lang:$("#f_lang").value,org:$("#f_org").value,partner:$("#f_partner").value,full:$("#f_full").checked,fam:$("#f_fam").checked,reg:$("#f_reg").checked};
     if(!ne.t){alert(at("needTitle"));return false}
     if(idx===undefined)Content.data.events.push(ne);else Content.data.events[idx]=ne;
     applyData(Content.data);persist();closeModal();
   });
}

/* ----- community ----- */
function renderCom(B,d){
  B.innerHTML='<div class="adm-head"><h2>'+at("cTitle")+'</h2><p>'+at("cSub")+'</p></div>'+
  '<h3 style="margin:6px 0 10px">'+at("fbH",d.fb.length)+' <button class="adm-btn adm-p" id="admFbAdd" style="padding:7px 12px;font-size:.8rem">'+at("addBtn")+'</button></h3>'+
  '<table class="adm-table"><tbody>'+d.fb.map(function(t,i){var cd=d.fbDesc[i];return '<tr><td style="width:40px">'+(i+1)+'</td><td><b>'+esc(t)+'</b><br><small style="color:#9b95b5">'+esc(cd||at("autoTr"))+'</small></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-fbe="'+i+'">'+at("edit")+'</button><button class="adm-btn adm-d" data-fbd="'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>'+
  '<h3 style="margin:18px 0 10px">'+at("waH",d.wa.length)+' <button class="adm-btn adm-p" id="admWaAdd" style="padding:7px 12px;font-size:.8rem">'+at("addBtn")+'</button></h3>'+
  '<table class="adm-table"><tbody>'+d.wa.map(function(x,i){return '<tr><td style="width:40px">'+(i+1)+'</td><td><b>'+esc(x.t)+'</b><br><small style="color:#9b95b5">'+esc(x.d)+'</small></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-wae="'+i+'">'+at("edit")+'</button><button class="adm-btn adm-d" data-wad="'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>'+
  '<h3 style="margin:18px 0 10px">'+at("stT")+' ('+d.stories.length+') <button class="adm-btn adm-p" id="admStAdd" style="padding:7px 12px;font-size:.8rem">'+at("stAdd")+'</button></h3>'+'<table class="adm-table"><tbody>'+d.stories.map(function(s,i){return '<tr><td style="width:40px">'+(i+1)+'</td><td><b>“'+esc(s.q.fi||"")+'”</b><br><small style="color:#9b95b5">'+esc(s.n||"")+((s.c&&s.n)?", ":"")+esc(s.c||"")+'</small></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-ste="'+i+'">'+at("edit")+'</button><button class="adm-btn adm-d" data-std="'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>'+'<h3 style="margin:18px 0 10px">'+at("galH")+' ('+d.gallery.length+') <button class="adm-btn adm-p" id="admGalAdd" style="padding:7px 12px;font-size:.8rem">'+at("galAdd")+'</button></h3>'+'<table class="adm-table"><tbody>'+d.gallery.map(function(s,i){return '<tr><td style="font-size:1.6rem;width:50px">'+(s.img?'<img src="'+s.img+'" style="width:44px;height:44px;object-fit:cover;border-radius:10px">':(s.vid?'<span style="font-size:1.4rem">\U0001f3ac</span>':esc(s.emoji||"")))+'</td><td><b>'+esc(s.cap.fi||"")+'</b></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-gale="'+i+'">'+at("edit")+'</button><button class="adm-btn adm-d" data-gald="'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>'+'<h3 style="margin:18px 0 10px">'+at("dcH")+'</h3><div class="adm-form" style="margin:0">'+fld(at("dcName"),inp("dc_t",d.discord.t))+fld(at("dcBtn"),inp("dc_btn",d.discord.btn))+fld(at("fDesc"),'<textarea class="adm-inp" id="dc_p">'+esc(d.discord.p)+'</textarea>',1)+'<div class="full"><button class="adm-btn adm-p" id="dcSave">'+at("save")+'</button></div></div>';
  $("#admFbAdd").onclick=function(){fbForm(null)};
  $$("#admBody [data-fbe]").forEach(function(b){b.onclick=function(){fbForm(+b.dataset.fbe)}});
  $$("#admBody [data-fbd]").forEach(function(b){b.onclick=function(){if(confirm(at("confirmDel"))){Content.data.fb.splice(+b.dataset.fbd,1);delete Content.data.fbDesc[+b.dataset.fbd];persist()}}});
  $("#admWaAdd").onclick=function(){waForm(null)};
  $$("#admBody [data-wae]").forEach(function(b){b.onclick=function(){waForm(+b.dataset.wae)}});
  $$("#admBody [data-wad]").forEach(function(b){b.onclick=function(){if(confirm(at("confirmDel"))){Content.data.wa.splice(+b.dataset.wad,1);persist()}}});
   $("#admGalAdd").onclick=function(){galForm(null)};
  $$("#admBody [data-gale]").forEach(function(b){b.onclick=function(){galForm(+b.dataset.gale)}});
  $$("#admBody [data-gald]").forEach(function(b){b.onclick=function(){if(confirm(at("confirmDel"))){d.gallery.splice(+b.dataset.gald,1);persist()}}});
  function galForm(i){
   var s=i===null?{img:"",vid:"",emoji:"",cap:{fi:"",sv:"",en:""}}:d.gallery[i];
   openModal(i===null?at("galNew"):at("galEdit"),
    '<div class="adm-form" style="margin:0">'+fld(at("galImg"),inp("m_img",s.img||"","https://..."),1)+fld(at("galVid"),inp("m_vid",s.vid||"","video.mp4"),1)+fld(at("galEmoji"),inp("m_emoji",s.emoji||""))+fld(at("capFI"),'<textarea class="adm-inp" id="m_gfi">'+esc(s.cap.fi||"")+'</textarea>',1)+fld(at("capSV"),'<textarea class="adm-inp" id="m_gsv">'+esc(s.cap.sv||"")+'</textarea>',1)+fld(at("capEN"),'<textarea class="adm-inp" id="m_gen">'+esc(s.cap.en||"")+'</textarea>',1)+'</div>',
    function(){var ncap={fi:$("#m_gfi").value.trim(),sv:$("#m_gsv").value.trim(),en:$("#m_gen").value.trim()};if(!ncap.fi){alert(at("needTitle"));return false}var ns={img:$("#m_img").value.trim(),vid:$("#m_vid").value.trim(),emoji:$("#m_emoji").value.trim(),cap:ncap};if(i===null)d.gallery.push(ns);else d.gallery[i]=ns;applyData(d);persist();closeModal()});
  }
  $("#admStAdd").onclick=function(){storyForm(null)};
  $$("#admBody [data-ste]").forEach(function(b){b.onclick=function(){storyForm(+b.dataset.ste)}});
  $$("#admBody [data-std]").forEach(function(b){b.onclick=function(){if(confirm(at("confirmDel"))){d.stories.splice(+b.dataset.std,1);persist()}}});
  function storyForm(i){
   var s=i===null?{q:{fi:"",sv:"",en:""},n:"",c:""}:d.stories[i];
   openModal(i===null?at("stNew"):at("stEdit"),
    '<div class="adm-form" style="margin:0">'+fld(at("qFI"),'<textarea class="adm-inp" id="m_qfi">'+esc(s.q.fi||"")+'</textarea>',1)+fld(at("qSV"),'<textarea class="adm-inp" id="m_qsv">'+esc(s.q.sv||"")+'</textarea>',1)+fld(at("qEN"),'<textarea class="adm-inp" id="m_qen">'+esc(s.q.en||"")+'</textarea>',1)+fld(at("pName"),inp("m_n",s.n||""))+fld(at("pCity"),inp("m_c",s.c||""))+'</div>',
    function(){var nq={fi:$("#m_qfi").value.trim(),sv:$("#m_qsv").value.trim(),en:$("#m_qen").value.trim()};if(!nq.fi){alert(at("needTitle"));return false}var ns={q:nq,n:$("#m_n").value.trim(),c:$("#m_c").value.trim()};if(i===null)d.stories.push(ns);else d.stories[i]=ns;applyData(d);persist();closeModal()});
  }
  $("#dcSave").onclick=function(){Content.data.discord={t:$("#dc_t").value,p:$("#dc_p").value,btn:$("#dc_btn").value};persist()};
  function fbForm(i){
    openModal(i===null?at("fbNew"):at("fbEdit"),
     '<div class="adm-form" style="margin:0">'+fld(at("fName"),inp("m_t",i===null?"":d.fb[i]),1)+fld(at("fFbDesc"),inp("m_d",i===null?"":(d.fbDesc[i]||"")),1)+'</div>',
     function(){var t=$("#m_t").value.trim();if(!t){alert(at("needName"));return false}if(i===null){d.fb.push(t);d.fbDesc[d.fb.length-1]=$("#m_d").value.trim()}else{d.fb[i]=t;d.fbDesc[i]=$("#m_d").value.trim()}applyData(d);persist();closeModal()});
  }
  function waForm(i){
    var x=i===null?{t:"",d:""}:d.wa[i];
    openModal(i===null?at("waNew"):at("waEdit"),
     '<div class="adm-form" style="margin:0">'+fld(at("fWaName"),inp("m_t",x.t))+fld(at("fDesc"),inp("m_d",x.d))+'</div>',
     function(){var t=$("#m_t").value.trim();if(!t){alert(at("needName"));return false}var nx={t:t,d:$("#m_d").value.trim()};if(i===null)d.wa.push(nx);else d.wa[i]=nx;applyData(d);persist();closeModal()});
  }
}

function renderInbox(B,d){
 var sv=readLSA("y1survey_v1"),nw=readLSA("y1news_v1"),jn=readLSA("y1join_v1");
 var avg=function(a){return a.length?(a.reduce(function(x,y){return x+y},0)/a.length).toFixed(1):"\u2014"};
 var sat=avg(sv.map(function(r){return +r.sat||0}).filter(Boolean)),nps=avg(sv.map(function(r){return +r.nps||0}));
 B.innerHTML='<div class="adm-head"><h2>'+at("inT")+'</h2><p>'+at("inS")+'</p></div>'+
 '<div class="inbox-sec"><h3>'+at("svT")+' ('+sv.length+')</h3>'+
 (sv.length?'<div class="adm-grid" style="grid-template-columns:repeat(3,1fr)"><div class="adm-stat"><b>'+sv.length+'</b><span>'+at("svN")+'</span></div><div class="adm-stat"><b>'+sat+' / 5</b><span>'+at("svSat")+'</span></div><div class="adm-stat"><b>'+nps+' / 10</b><span>'+at("svNps")+'</span></div></div><div class="adm-flex" style="margin-bottom:10px"><button class="adm-btn adm-s" id="csvSurvey">'+at("csvBtn")+'</button><button class="adm-btn adm-d" id="clrSurvey">'+at("clr")+'</button></div><div style="overflow-x:auto"><table class="adm-table"><thead><tr><th>'+at("svWho")+'</th><th>'+at("svAge")+'</th><th>'+at("svModel")+'</th><th>'+at("svSatH")+'</th><th>'+at("svNpsH")+'</th><th>'+at("rgTime")+'</th><th></th></tr></thead><tbody>'+sv.map(function(r,i){return '<tr><td>'+esc(r.who||"")+'</td><td>'+esc(r.age||"")+'</td><td>'+esc(r.model||"")+'</td><td>'+esc(r.sat||"")+'</td><td>'+esc(r.nps||"")+'</td><td>'+esc((r.ts||"").slice(0,10))+'</td><td><button class="adm-btn adm-d" data-svd="'+i+'" style="padding:7px 11px;font-size:.78rem">'+at("del")+'</button></td></tr>'}).join("")+'</tbody></table></div>':'<p style="color:#9b95b5">'+at("svEmpty")+'</p>')+'</div>'+
 '<div class="inbox-sec"><h3>'+at("nwT")+' ('+nw.length+')</h3>'+
 (nw.length?'<div class="adm-flex" style="margin-bottom:10px"><button class="adm-btn adm-s" id="csvNews">'+at("csvBtn")+'</button><button class="adm-btn adm-d" id="clrNews">'+at("clr")+'</button></div><table class="adm-table"><thead><tr><th>'+at("rgEmail")+'</th><th>'+at("rgName")+'</th><th>'+at("rgTime")+'</th><th></th></tr></thead><tbody>'+nw.map(function(r,i){return '<tr><td><b>'+esc(r.e||"")+'</b></td><td>'+esc(((r.f||"")+" "+(r.l||"")).trim())+'</td><td>'+esc((r.ts||"").slice(0,10))+'</td><td><button class="adm-btn adm-d" data-nwd="'+i+'" style="padding:7px 11px;font-size:.78rem">'+at("del")+'</button></td></tr>'}).join("")+'</tbody></table>':'<p style="color:#9b95b5">'+at("nwEmpty")+'</p>')+'</div>'+
 '<div class="inbox-sec"><h3>'+at("jnT")+' ('+jn.length+')</h3>'+
 (jn.length?'<div class="adm-flex" style="margin-bottom:10px"><button class="adm-btn adm-s" id="csvJoin">'+at("csvBtn")+'</button><button class="adm-btn adm-d" id="clrJoin">'+at("clr")+'</button></div><table class="adm-table"><tbody>'+jn.map(function(r,i){var nm=(r.rows&&r.rows[0]&&r.rows[0].a||"")+" "+(r.rows&&r.rows[1]&&r.rows[1].a||"");return '<tr><td style="width:40px">'+(i+1)+'</td><td><b>'+esc(nm.trim())+'</b><br><small style="color:#9b95b5">'+esc(r.ts||"")+'</small></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-jnv="'+i+'">'+at("jnView")+'</button><button class="adm-btn adm-d" data-jnd="'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>':'<p style="color:#9b95b5">'+at("jnEmpty")+'</p>')+'</div>';
 var cs=$("#csvSurvey");if(cs)cs.onclick=function(){csvDl("kysely.csv",at("svWho")+";"+at("svAge")+";"+at("svModel")+";"+at("svSatH")+";"+at("svNpsH")+";"+at("rgTime"),sv.map(function(r){return[r.who,r.age,r.model,r.sat,r.nps,r.ts]}))};
 var cl=$("#clrSurvey");if(cl)cl.onclick=function(){if(confirm(at("confirmClear"))){try{localStorage.removeItem("y1survey_v1")}catch(e){}renderAdmin()}};
 $$("#admBody [data-svd]").forEach(function(b){b.onclick=function(){var a=readLSA("y1survey_v1");a.splice(+b.dataset.svd,1);try{localStorage.setItem("y1survey_v1",JSON.stringify(a))}catch(e){}renderAdmin()}});
 var cn=$("#csvNews");if(cn)cn.onclick=function(){csvDl("uutiskirje.csv",at("rgEmail")+";"+at("rgName")+";"+at("rgTime"),nw.map(function(r){return[r.e,((r.f||"")+" "+(r.l||"")).trim(),r.ts]}))};
 var cln=$("#clrNews");if(cln)cln.onclick=function(){if(confirm(at("confirmClear"))){try{localStorage.removeItem("y1news_v1")}catch(e){}renderAdmin()}};
 $$("#admBody [data-nwd]").forEach(function(b){b.onclick=function(){var a=readLSA("y1news_v1");a.splice(+b.dataset.nwd,1);try{localStorage.setItem("y1news_v1",JSON.stringify(a))}catch(e){}renderAdmin()}});
 var cj=$("#csvJoin");if(cj)cj.onclick=function(){csvDl("jasen.csv",at("rgTime")+";"+at("jnT"),jn.map(function(r){return[r.ts,(r.rows||[]).map(function(x){return x.q+": "+x.a}).join(" | ")]}))};
 var clj=$("#clrJoin");if(clj)clj.onclick=function(){if(confirm(at("confirmClear"))){try{localStorage.removeItem("y1join_v1")}catch(e){}renderAdmin()}};
 $$("#admBody [data-jnd]").forEach(function(b){b.onclick=function(){if(!confirm(at("confirmDel")))return;var a=readLSA("y1join_v1");a.splice(+b.dataset.jnd,1);try{localStorage.setItem("y1join_v1",JSON.stringify(a))}catch(e){}renderAdmin()}});
 $$("#admBody [data-jnv]").forEach(function(b){b.onclick=function(){var r=readLSA("y1join_v1")[+b.dataset.jnv];if(!r)return;openModal(at("jnT"),'<table class="adm-table"><tbody>'+(r.rows||[]).map(function(x){return '<tr><td style="color:#9b95b5">'+esc(x.q)+'</td><td><b>'+esc(x.a)+'</b></td></tr>'}).join("")+'</tbody></table>',function(){closeModal()})}});
}
/* ----- shop ----- */
function renderShopAdm(B,d){
  function prodTable(list,key,title){
    return '<h3 style="margin:6px 0 10px">'+title+' ('+list.length+') <button class="adm-btn adm-p" data-padd="'+key+'" style="padding:7px 12px;font-size:.8rem">'+at("addBtn")+'</button></h3>'+
    '<table class="adm-table"><tbody>'+list.map(function(p,i){return '<tr><td style="font-size:1.4rem;width:50px">'+esc(p.icon)+'</td><td><b>'+esc(p.name)+'</b><br><small style="color:#9b95b5">'+esc(p.price)+'</small></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-pedit="'+key+':'+i+'">'+at("edit")+'</button><button class="adm-btn adm-d" data-pdel="'+key+':'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>';
  }
  B.innerHTML='<div class="adm-head"><h2>'+at("sTitle")+'</h2><p>'+at("sSub")+'</p></div>'+
   prodTable(d.shopG,"shopG",at("shopG"))+ '<div style="height:18px"></div>'+prodTable(d.shopS,"shopS",at("shopS"));
  $$("#admBody [data-padd]").forEach(function(b){b.onclick=function(){prodForm(b.dataset.padd,null)}});
  $$("#admBody [data-pedit]").forEach(function(b){b.onclick=function(){var k=b.dataset.pedit.split(":"),i=+k[1];prodForm(k[0],i)}});
  $$("#admBody [data-pdel]").forEach(function(b){b.onclick=function(){var k=b.dataset.pdel.split(":"),i=+k[1];if(confirm(at("confirmDelProd"))){Content.data[k[0]].splice(i,1);persist()}}});
  function prodForm(key,i){
    var p=i===null?{icon:"📦",name:"",price:""}:Content.data[key][i];
    openModal(i===null?at("prodNew"):at("prodEdit"),
     '<div class="adm-form" style="margin:0">'+fld(at("fIcon"),inp("m_icon",p.icon))+fld(at("fPrice"),inp("m_price",p.price,"25 €"))+fld(at("fProdName"),inp("m_name",p.name),1)+'</div>',
     function(){var nx={icon:$("#m_icon").value||"📦",name:$("#m_name").value.trim(),price:$("#m_price").value.trim()};if(!nx.name){alert(at("needName"));return false}if(i===null)Content.data[key].push(nx);else Content.data[key][i]=nx;applyData(Content.data);persist();closeModal()});
  }
}

/* ----- articles ----- */
function renderArts(B,d){
  B.innerHTML='<div class="adm-head"><h2>'+at("aTitle",d.articles.length)+'</h2><p>'+at("aSub")+'</p><button class="adm-btn adm-p" id="admArtAdd" style="margin-left:auto">'+at("artAdd")+'</button></div>'+
  '<table class="adm-table"><tbody>'+d.articles.map(function(a,i){return '<tr><td><span class="adm-badge">'+esc(a.k)+'</span><br><b>'+esc(a.h)+'</b><br><small style="color:#9b95b5">'+esc(a.p)+'</small><br><small style="color:#7c7798">'+esc(a.meta)+'</small></td><td><div class="adm-rowbtns"><button class="adm-btn adm-s" data-ae="'+i+'">'+at("edit")+'</button><button class="adm-btn adm-d" data-ad="'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>';
  $("#admArtAdd").onclick=function(){artForm(null)};
  $$("#admBody [data-ae]").forEach(function(b){b.onclick=function(){artForm(+b.dataset.ae)}});
  $$("#admBody [data-ad]").forEach(function(b){b.onclick=function(){if(confirm(at("confirmDel"))){d.articles.splice(+b.dataset.ad,1);persist()}}});
  function artForm(i){
    var a=i===null?{k:"",h:"",p:"",meta:""}:d.articles[i];
    openModal(i===null?at("artNew"):at("artEdit"),
     '<div class="adm-form" style="margin:0">'+fld(at("fTag"),inp("m_k",a.k,"Pumpputesti"))+fld(at("fRead"),inp("m_meta",a.meta,"8 min"))+fld(at("fTitle"),inp("m_h",a.h),1)+fld(at("fSummary"),'<textarea class="adm-inp" id="m_p">'+esc(a.p)+'</textarea>',1)+'</div>',
     function(){var nx={k:$("#m_k").value,h:$("#m_h").value.trim(),p:$("#m_p").value.trim(),meta:$("#m_meta").value};if(!nx.h){alert(at("needTitle"));return false}if(i===null)d.articles.push(nx);else d.articles[i]=nx;applyData(d);persist();closeModal()});
  }
}

/* ----- bingo ----- */
function renderBingo(B,d){
  var sug=readLSA("y1bingo_sug_v1");
  B.innerHTML='<h3 style="margin:0 0 10px">'+at("sgT")+' ('+sug.length+')</h3>'+(sug.length?'<table class="adm-table"><tbody>'+sug.map(function(s,i){return '<tr><td style="width:40px">'+(i+1)+'</td><td><b>'+esc(s.t)+'</b><br><small style="color:#9b95b5">'+esc(s.c||"")+" · "+esc((s.ts||"").slice(0,10))+'</small></td><td><div class="adm-rowbtns"><button class="adm-btn adm-p" data-sgadd="'+i+'" style="padding:7px 11px;font-size:.78rem">'+at("sgAdd")+'</button><button class="adm-btn adm-d" data-sgdel="'+i+'" style="padding:7px 11px;font-size:.78rem">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>':'<p style="color:#9b95b5">'+at("sgEmpty")+'</p>')+
  '<div class="adm-head"><h2>'+at("bTitle",d.squares.length)+'</h2><p>'+at("bSub")+'</p></div>'+
  '<div class="adm-flex" style="margin-bottom:14px"><input class="adm-inp" id="admBsNew" placeholder="'+esc(at("bNewPh"))+'" style="max-width:340px"><button class="adm-btn adm-p" id="admBsAdd">'+at("bAdd")+'</button></div>'+
  '<table class="adm-table"><tbody>'+d.squares.map(function(s,i){return '<tr><td style="width:40px">'+(i+1)+'</td><td>'+esc(s)+'</td><td><div class="adm-rowbtns"><button class="adm-btn adm-d" data-bs="'+i+'">'+at("del")+'</button></div></td></tr>'}).join("")+'</tbody></table>';
  $("#admBsAdd").onclick=function(){var v=$("#admBsNew").value.trim();if(!v)return;d.squares.push(v);persist()};
  $$("#admBody [data-sgadd]").forEach(function(b){b.onclick=function(){var a=readLSA("y1bingo_sug_v1");var s=a.splice(+b.dataset.sgadd,1)[0];if(s&&s.t)d.squares.push(s.t);try{localStorage.setItem("y1bingo_sug_v1",JSON.stringify(a))}catch(e){}persist()}});
  $$("#admBody [data-sgdel]").forEach(function(b){b.onclick=function(){var a=readLSA("y1bingo_sug_v1");a.splice(+b.dataset.sgdel,1);try{localStorage.setItem("y1bingo_sug_v1",JSON.stringify(a))}catch(e){}renderAdmin()}});
  $$("#admBody [data-bs]").forEach(function(b){b.onclick=function(){d.squares.splice(+b.dataset.bs,1);persist()}});
}

/* ----- pumps ----- */
var PUMPS=["Omnipod 5","MiniMed 780G","Mobi","t:slim X2","mylife Loop"];
function renderPumps(B,d){
  var sym=["–","◐","✔"];
  B.innerHTML='<div class="adm-head"><h2>'+at("pTitle")+'</h2><p>'+at("pSub")+'</p></div>'+
  '<div class="adm-flex" style="margin-bottom:14px"><input class="adm-inp" id="admRgNew" placeholder="'+esc(at("rgNewPh"))+'" style="max-width:240px"><button class="adm-btn adm-p" id="admRgAdd">'+at("rgAdd")+'</button></div>'+
  '<div style="overflow-x:auto"><table class="adm-table"><thead><tr><th>'+at("thCity")+'</th>'+PUMPS.map(function(p){return "<th>"+p+"</th>"}).join("")+'<th></th></tr></thead><tbody>'+
  d.regions.map(function(r,i){var v=d.avail[r]||[0,0,0,0,0];return '<tr><td><b>'+esc(r)+'</b></td>'+v.map(function(s,pi){return '<td><button class="adm-cellc c'+s+'" data-cell="'+i+':'+pi+'">'+sym[s]+'</button></td>'}).join("")+'<td><button class="adm-btn adm-d" data-rdel="'+i+'" style="padding:7px 11px;font-size:.78rem">'+at("del")+'</button></td></tr>'}).join("")+'</tbody></table></div>'+
  '<h3 style="margin:18px 0 10px">'+at("sensH")+'</h3><textarea class="adm-inp" id="admSens" rows="4">'+esc(d.sensors.join("\n"))+'</textarea><div style="height:10px"></div><button class="adm-btn adm-p" id="admSensSave">'+at("sensSave")+'</button>';
  $$("#admBody [data-cell]").forEach(function(b){b.onclick=function(){var k=b.dataset.cell.split(":"),ri=+k[0],pi=+k[1],r=d.regions[ri];var v=d.avail[r]||[0,0,0,0,0];v[pi]=(v[pi]+1)%3;d.avail[r]=v;applyData(d);save();renderAdmin()}});
  $$("#admBody [data-rdel]").forEach(function(b){b.onclick=function(){var r=d.regions[+b.dataset.rdel];if(confirm(at("confirmDelRg",r))){d.regions.splice(+b.dataset.rdel,1);delete d.avail[r];persist()}}});
  $("#admRgAdd").onclick=function(){var v=$("#admRgNew").value.trim();if(!v)return;if(d.regions.indexOf(v)>-1){alert(at("rgExists"));return}d.regions.push(v);d.avail[v]=[1,1,0,1,0];persist()};
  $("#admSensSave").onclick=function(){d.sensors=$("#admSens").value.split("\n").map(function(s){return s.trim()}).filter(Boolean);persist()};
}

/* ----- settings ----- */
function renderSettings(B,d){
  var raw="";try{raw=localStorage.getItem(KEY)||""}catch(e){}
  B.innerHTML='<div class="adm-head"><h2>'+at("setTitle")+'</h2><p>'+at("setSub")+'</p></div>'+
  '<div class="adm-note">'+at("setNoteA")+(raw.length/1024).toFixed(1)+at("setNoteB")+'</div>'+
  '<h3>'+at("heroStats")+'</h3><div class="adm-form" style="margin:0 0 16px">'+d.stats.map(function(s,i){return fld(at("statN")+(i+1),inp("st_"+i,s))}).join("")+'<div class="full"><button class="adm-btn adm-p" id="stSave">'+at("statsSave")+'</button></div></div>'+
  '<h3>'+at("anT")+'</h3><div class="adm-form" style="margin:0 0 12px">'+fld("Domain",inp("an_dom",d.analytics||"","ykkostyypit.fi"),1)+'<div class="full"><button class="adm-btn adm-p" id="anSave">'+at("anSave")+'</button></div></div><div class="adm-note">'+at("anS")+'</div>'+'<h3>'+at("pwT")+'</h3><div class="adm-form" style="margin:0 0 16px">'+fld(at("pwCur"),'<input class="adm-inp" id="pw_cur" type="password">')+fld(at("pwNew"),'<input class="adm-inp" id="pw_new" type="password">')+'<div class="full"><button class="adm-btn adm-p" id="pwSave">'+at("pwSave")+'</button></div></div>'+
 '<h3>'+at("backupH")+'</h3><div class="adm-flex"><button class="adm-btn adm-s" id="expBtn">'+at("expBtn")+'</button><label class="adm-btn adm-s" style="cursor:pointer">'+at("impBtn")+'<input type="file" id="impFile" accept=".json" hidden></label><button class="adm-btn adm-d" id="resetBtn">'+at("resetBtn")+'</button></div>'+
  '<h3 style="margin-top:18px">'+at("rawH")+'</h3><textarea class="adm-inp" rows="6" readonly>'+esc(JSON.stringify(d).slice(0,1500))+'…</textarea>';
  $("#stSave").onclick=function(){d.stats=d.stats.map(function(_,i){return $("#st_"+i).value});persist()};
  $("#anSave").onclick=function(){d.analytics=$("#an_dom").value.trim();persist()};
  $("#pwSave").onclick=function(){var cur="admin123";try{cur=localStorage.getItem("y1adminpw")||"admin123"}catch(e){}if($("#pw_cur").value!==cur||$("#pw_new").value.length<4){alert(at("pwBad"));return}try{localStorage.setItem("y1adminpw",$("#pw_new").value)}catch(e){}$("#pw_cur").value="";$("#pw_new").value="";alert(at("pwOk"))};
  $("#expBtn").onclick=function(){var blob=new Blob([JSON.stringify(d,null,2)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="ykkostyypit-content.json";a.click()};
  $("#impFile").addEventListener("change",function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var nd=JSON.parse(r.result);if(!nd.events||!nd.wa)throw 0;Content.data=nd;applyData(nd);save();renderAdmin();alert(at("impOk"))}catch(err){alert(at("impBad"))}};r.readAsText(f)});
  $("#resetBtn").onclick=function(){if(confirm(at("resetConfirm"))){Content.data=clone(Defaults);applyData(Content.data);save();renderAdmin()}};
}

/* save from modal */
document.addEventListener("click",function(e){if(e.target&&e.target.id==="admMSave"&&modalSave){if(modalSave()===false)return}});

/* ---------- boot ---------- */
buildRoot();syncAuth();
})();
