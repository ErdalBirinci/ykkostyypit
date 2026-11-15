/* ============================================================
   Ykköstyypit — features: signup, ICS calendar, site search,
   dark mode, member stories, photo strip, analytics hook.
   FI / SV / EN only.
   ============================================================ */
(function(){
"use strict";

/* ---------- I18N additions ---------- */
I18N.fi.photoCap=["Dinnerit ympäri Suomen 🍽️","Mökkireissut ja matkat 🏔️","Pikkujoulut ja afterworkit 🎄"];
I18N.fi.signup="Ilmoittaudu →";
I18N.fi.regCount=function(n){return "👥 "+n+" mukana"};
I18N.fi.suT="Ilmoittaudu tapahtumaan";I18N.fi.suName="Nimi *";I18N.fi.suEmail="Sähköposti";
I18N.fi.suGuests="Vieraita (itsesi lisäksi)";I18N.fi.suNote="Viesti järjestäjälle";
I18N.fi.suSend="Lähetä ilmoittautuminen →";I18N.fi.suNeed="Kirjoita nimesi.";
I18N.fi.suDone="✔ Ilmoittautuminen tallennettu! Nähdään! ❤️";
I18N.fi.calIcs="📅 Lataa .ics";I18N.fi.searchBtn="Hae sivustolta";I18N.fi.searchPh="Hae tapahtumia, artikkeleita, ryhmiä…";
I18N.fi.searchT="Haku";I18N.fi.searchNone="Ei tuloksia. Kokeile toista sanaa.";
I18N.fi.searchEv="Tapahtumat";I18N.fi.searchArt="Artikkelit";I18N.fi.searchGrp="Ryhmät";
I18N.fi.themeT="Tumma tila";I18N.fi.storiesT="Jäsenten tarinoita";
I18N.fi.storiesS="Miksi ykköset viihtyvät? He kertovat itse.";

I18N.sv.photoCap=["Middagar runtom i Finland 🍽️","Stugresor och resor 🏔️","Julfester och afterworks 🎄"];
I18N.sv.signup="Anmäl dig →";
I18N.sv.regCount=function(n){return "👥 "+n+" anmälda"};
I18N.sv.suT="Anmäl dig till evenemanget";I18N.sv.suName="Namn *";I18N.sv.suEmail="E-post";
I18N.sv.suGuests="Gäster (utöver dig)";I18N.sv.suNote="Meddelande till arrangören";
I18N.sv.suSend="Skicka anmälan →";I18N.sv.suNeed="Skriv ditt namn.";
I18N.sv.suDone="✔ Anmälan sparad! Vi ses! ❤️";
I18N.sv.calIcs="📅 Ladda ner .ics";I18N.sv.searchBtn="Sök på sajten";I18N.sv.searchPh="Sök evenemang, artiklar, grupper…";
I18N.sv.searchT="Sök";I18N.sv.searchNone="Inga resultat. Prova ett annat ord.";
I18N.sv.searchEv="Evenemang";I18N.sv.searchArt="Artiklar";I18N.sv.searchGrp="Grupper";
I18N.sv.themeT="Mörkt läge";I18N.sv.storiesT="Medlemmarnas berättelser";
I18N.sv.storiesS="Varför trivs typ 1:or här? De berättar själva.";

I18N.en.photoCap=["Dinners across Finland 🍽️","Cabin trips and travel 🏔️","Christmas parties & afterworks 🎄"];
I18N.en.signup="Sign up →";
I18N.en.regCount=function(n){return "👥 "+n+" going"};
I18N.en.suT="Sign up for the event";I18N.en.suName="Name *";I18N.en.suEmail="Email";
I18N.en.suGuests="Guests (besides you)";I18N.en.suNote="Message to the organiser";
I18N.en.suSend="Send signup →";I18N.en.suNeed="Please write your name.";
I18N.en.suDone="✔ Signup saved! See you! ❤️";
I18N.en.calIcs="📅 Download .ics";I18N.en.searchBtn="Search the site";I18N.en.searchPh="Search events, articles, groups…";
I18N.en.searchT="Search";I18N.en.searchNone="No results. Try another word.";
I18N.en.searchEv="Events";I18N.en.searchArt="Articles";I18N.en.searchGrp="Groups";
I18N.en.themeT="Dark mode";I18N.en.storiesT="Member stories";
I18N.en.storiesS="Why do type 1s love it here? They tell it themselves.";

/* ---------- default stories (admin can override) ---------- */
window.DEFAULT_STORIES=[
 {q:{fi:"Dinnerissä tajusin, etten ole yksin tämän kanssa. Nyt mulla on kavereita joka kaupunkiin.",
      sv:"På middagen insåg jag att jag inte är ensam med det här. Nu har jag vänner i varje stad.",
      en:"At a dinner I realised I'm not alone with this. Now I have friends in every city."},n:"Sanna",c:"Tampere"},
 {q:{fi:"Pumppu- ja sensorivinkit säästivät mut kuukausien säätämiseltä. Kiitos yövalvojat!",
      sv:"Pump- och sensortipsen sparade mig månader av strul. Tack nattsupporten!",
      en:"The pump and sensor tips saved me months of fiddling. Thanks night owls!"},n:"Mikko",c:"Oulu"},
 {q:{fi:"Tulin yksin, lähdin nauraen. Tänne on helppo tulla, vaikka jännittäisi.",
      sv:"Jag kom ensam, gick skrattande. Hit är det lätt att komma även om man är nervös.",
      en:"I came alone, left laughing. It's easy to come here even if you're nervous."},n:"Anna",c:"Helsinki"}
];

/* ---------- stores ---------- */
var REG_KEY="y1regs_v1", CONTENT_KEY="y1content_v1";
function getRegs(){try{return JSON.parse(localStorage.getItem(REG_KEY))||{}}catch(e){return{}}}
function saveRegs(r){try{localStorage.setItem(REG_KEY,JSON.stringify(r))}catch(e){}}
function regCount(id){try{var l=getRegs()[id];return l?l.length:0}catch(e){return 0}}
function siteData(){try{return JSON.parse(localStorage.getItem(CONTENT_KEY))||{}}catch(e){return{}}}
function getStories(){var d=siteData();return (d.stories&&d.stories.length)?d.stories:window.DEFAULT_STORIES}

/* stable ids for seed events */
EVENTS.forEach(function(e,i){if(!e.id)e.id="ev"+(i+1)});

/* ---------- dates + calendar ---------- */
var CAT_EMOJI={Dinnerit:"🍽️",Pikkujoulut:"🎄",Afterworkit:"🍻",Illanvietot:"🎉",Esittelyt:"🎤",Mökit:"🏔️",Matkat:"✈️",Etätapaamiset:"💻","På svenska":"🇸🇪",Lapsiperheille:"👨‍👩‍👧‍👦"};
function evTitle(e){if(lang==="sv"&&e.tSV)return e.tSV;if(lang==="en"&&e.tEN)return e.tEN;return e.t}
function evDates(e){
 if(e.dtStart){var s0=new Date(e.dtStart);if(!isNaN(s0))return{s:s0,e:new Date(s0.getTime()+((+e.dtDur||2)*3600e3))}}
 var m=String(e.d||"").match(/(\d{1,2})\.(\d{1,2})\.\s*·\s*(\d{1,2}):(\d{2})/);
 if(!m)return null;
 var now=new Date(),y=now.getFullYear();
 var s=new Date(y,+m[2]-1,+m[1],+m[3],+m[4]);
 if(s.getTime()<now.getTime()-864e5)s=new Date(y+1,+m[2]-1,+m[1],+m[3],+m[4]);
 return{s:s,e:new Date(s.getTime()+2*3600e3)};
}
function pad(n){return(n<10?"0":"")+n}
function fmtCal(d){return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+"T"+pad(d.getHours())+pad(d.getMinutes())+"00"}
function escICS(s){return String(s||"").replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n")}
function downloadICS(e){
 var dd=evDates(e);if(!dd)return;
 var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Ykkostyypit//FI","BEGIN:VEVENT",
  "UID:"+e.id+"@ykkostyypit.fi","DTSTAMP:"+fmtCal(new Date()),"DTSTART:"+fmtCal(dd.s),"DTEND:"+fmtCal(dd.e),
  "SUMMARY:"+escICS(evTitle(e)),"LOCATION:"+escICS(e.place+", "+e.c),"DESCRIPTION:"+escICS(e.finn||""),
  "END:VEVENT","END:VCALENDAR"].join("\r\n");
 var a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));
 a.download=e.id+".ics";a.click();
}
function googleURL(e){
 var dd=evDates(e);if(!dd)return "#";
 return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(evTitle(e))+
  "&dates="+fmtCal(dd.s)+"/"+fmtCal(dd.e)+"&details="+encodeURIComponent(e.finn||"")+"&location="+encodeURIComponent(e.place+", "+e.c);
}

/* ---------- event card + modal overrides ---------- */
evCard=function(e,i){
 var t=T();
 var n=regCount(e.id);
 var emo=CAT_EMOJI[e.cat]||"❤️";
 var d=document.createElement("div");d.className="ev";d.id="evc-"+e.id;
 d.innerHTML='<div class="ev-cover" aria-hidden="true">'+emo+'</div>'+
 '<div class="ev-top"><span>'+e.d+' · '+e.c+'</span>'+(e.full?'<span class="full">'+t.fullBadge+'</span>':'<span>'+e.cat+'</span>')+(n?'<span class="going">'+t.regCount(n)+'</span>':"")+'</div>'+
 '<div class="ev-body"><h3>'+evTitle(e)+'</h3><div class="ev-meta">'+e.finn+'<br>📍 '+e.place+(e.org?'<br>'+t.orgBy+' <b>'+e.org+'</b>':"")+(e.partner?'<br>'+t.coop+' <b>'+e.partner+'</b>':"")+'</div>'+
 '<div class="ev-tags">'+e.aud.map(function(a){return '<span>'+a+'</span>'}).join("")+(e.lang==="EN"?'<span>🇬🇧 English speaking welcome</span>':"")+(e.lang==="SV"?'<span>🇸🇪 Passar även svenskspråkiga</span>':"")+'</div>'+
 (e.reg?'<div class="ev-meta">'+t.regNote+'</div>':"")+'</div>'+
 '<div class="ev-foot two"><button class="btn btn-soft" data-a="more">'+t.more+'</button>'+(e.full?"":'<button class="btn btn-primary" data-a="reg">'+t.signup+'</button>')+'</div>';
 d.querySelector('[data-a="more"]').onclick=function(){openModal(e,false)};
 var rb=d.querySelector('[data-a="reg"]');if(rb)rb.onclick=function(){openModal(e,true)};
 return d;
};

openModal=function(e,focusForm){
 var t=T();
 var n=regCount(e.id);
 var dd=evDates(e);
 var calRow=dd?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0"><a class="btn btn-soft" target="_blank" rel="noopener" href="'+googleURL(e)+'">'+t.mCal[0]+'</a><button class="btn btn-soft" id="icsBtn">'+t.calIcs+'</button></div>':"";
 var formHtml=e.full?'<p>'+t.mEnded+'</p>':
  '<div id="suWrap"><h3 style="margin:14px 0 8px">'+t.suT+(n?' · '+t.regCount(n):"")+'</h3>'+
  '<form id="suForm" class="su-form"><label>'+t.suName+'<input id="suName" required maxlength="80"></label>'+
  '<label>'+t.suEmail+'<input id="suEmail" type="email" maxlength="120"></label>'+
  '<label>'+t.suGuests+'<input id="suGuests" type="number" min="0" max="10" value="0"></label>'+
  '<label class="full">'+t.suNote+'<textarea id="suNote" rows="2" maxlength="400"></textarea></label>'+
  '<button class="btn btn-primary big full" type="submit">'+t.suSend+'</button></form></div>';
 mbody.innerHTML='<span class="k" style="color:#FF4D6D;font-weight:800;font-size:.75rem;letter-spacing:.08em">'+e.cat.toUpperCase()+' · '+e.c.toUpperCase()+'</span>'+
 '<h2>'+e.c+': '+evTitle(e)+'</h2>'+
 '<p>📅 <b>'+e.finn+'</b><br>📍 '+e.place+' · <a href="https://www.google.com/maps/search/'+encodeURIComponent(e.place+" "+e.c)+'" target="_blank" rel="noopener">'+t.mMap+'</a></p>'+
 '<p>'+(e.full?t.mFull:t.mReg)+'</p>'+
 '<p>'+t.mAud+' '+e.aud.join(" · ")+(e.lang==="EN"?"<br>🇬🇧 This event is suitable also for English speaking type 1 diabetics.":"")+(e.lang==="SV"?"<br>🇸🇪 Evenemanget passar även svenskspråkiga typ 1-diabetiker.":"")+'</p>'+
 '<p>'+t.mProg+'</p>'+calRow+formHtml+
 '<p style="margin-top:12px;font-size:.85rem;color:#6f645c">'+t.mNews+'</p>';
 modal.hidden=false;
 var ib=document.getElementById("icsBtn");if(ib)ib.onclick=function(){downloadICS(e)};
 var f=document.getElementById("suForm");
 if(f){
  if(focusForm)f.querySelector("#suName").focus();
  f.onsubmit=function(ev){
   ev.preventDefault();
   var nm=document.getElementById("suName").value.trim();
   if(!nm){alert(t.suNeed);return}
   var all=getRegs();(all[e.id]=all[e.id]||[]).push({n:nm,e:document.getElementById("suEmail").value.trim(),g:document.getElementById("suGuests").value||"0",note:document.getElementById("suNote").value.trim(),ts:new Date().toLocaleString()});
   saveRegs(all);
   document.getElementById("suWrap").innerHTML='<p class="ok-msg">'+t.suDone+'</p>';
   render();
  };
 }
};

/* ---------- stories ---------- */
function renderStories(){
 var g=document.getElementById("storyGrid");if(!g)return;
 var list=getStories();
 g.innerHTML=list.map(function(s){
  var q=(s.q&&(s.q[lang]||s.q.fi))||"";
  return '<figure class="story"><blockquote>“'+q+'”</blockquote><figcaption><b>'+s.n+'</b>'+(s.c?', '+s.c:"")+'</figcaption></figure>';
 }).join("");
}

/* ---------- photo strip ---------- */
function renderStrip(){
 var host=document.querySelector(".hero-copy .stats");if(!host||document.getElementById("photoStrip"))return;
 var t=T();
 var em=["🍽️","🏔️","🎄"];
 var d=document.createElement("div");d.className="photo-strip";d.id="photoStrip";
 d.innerHTML=t.photoCap.map(function(c,i){return '<div class="pol"><span class="pol-e">'+em[i]+'</span><span>'+c+'</span></div>'}).join("");
 host.parentNode.insertBefore(d,host);
}

/* ---------- site search ---------- */
function flash(el){if(!el)return;el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.remove("flash");void el.offsetWidth;el.classList.add("flash")}
function doSearch(q){
 q=q.trim().toLowerCase();
 var box=document.getElementById("searchRes");if(!box)return;
 if(!q){box.innerHTML="";return}
 var t=T();
 var evs=EVENTS.map(function(e,i){return{e:e,i:i}}).filter(function(x){return(evTitle(x.e)+" "+x.e.place+" "+x.e.c+" "+x.e.cat).toLowerCase().indexOf(q)>-1}).slice(0,6);
 var arts=[].slice.call(document.querySelectorAll("#artikkelit .art")).filter(function(a){return a.textContent.toLowerCase().indexOf(q)>-1}).slice(0,4);
 var groups=[].slice.call(document.querySelectorAll("#fbGrid .g-card, #waGrid .g-card")).filter(function(g){return g.textContent.toLowerCase().indexOf(q)>-1}).slice(0,6);
 var h="";
 if(evs.length)h+="<h4>"+t.searchEv+"</h4>"+evs.map(function(x){return '<button class="sr" data-ev="'+x.i+'">📅 <b>'+evTitle(x.e)+'</b><small>'+x.e.d+" · "+x.e.c+"</small></button>"}).join("");
 if(arts.length)h+="<h4>"+t.searchArt+"</h4>"+arts.map(function(a,i){return '<button class="sr" data-art="'+i+'">📰 <b>'+(a.querySelector("h3")?a.querySelector("h3").textContent:"")+"</b></button>"}).join("");
 if(groups.length)h+="<h4>"+t.searchGrp+"</h4>"+groups.map(function(g,i){return '<button class="sr" data-grp="'+i+'">💬 <b>'+(g.querySelector("h4")?g.querySelector("h4").textContent:"")+"</b></button>"}).join("");
 box.innerHTML=h||'<p class="fine">'+t.searchNone+'</p>';
 [].slice.call(box.querySelectorAll("[data-ev]")).forEach(function(b){b.onclick=function(){document.getElementById("searchModal").hidden=true;openModal(EVENTS[+b.dataset.ev],false)}});
 var artList=[].slice.call(document.querySelectorAll("#artikkelit .art"));
 [].slice.call(box.querySelectorAll("[data-art]")).forEach(function(b){b.onclick=function(){document.getElementById("searchModal").hidden=true;var all=[].slice.call(document.querySelectorAll("#artikkelit .art")).filter(function(a){return a.textContent.toLowerCase().indexOf(document.getElementById("searchQ").value.trim().toLowerCase())>-1});flash(all[+b.dataset.art])}});
 var grpList=[].slice.call(document.querySelectorAll("#fbGrid .g-card, #waGrid .g-card"));
 [].slice.call(box.querySelectorAll("[data-grp]")).forEach(function(b){b.onclick=function(){document.getElementById("searchModal").hidden=true;var all=[].slice.call(document.querySelectorAll("#fbGrid .g-card, #waGrid .g-card")).filter(function(g){return g.textContent.toLowerCase().indexOf(document.getElementById("searchQ").value.trim().toLowerCase())>-1});flash(all[+b.dataset.grp])}});
}

/* ---------- dark mode ---------- */
function applyTheme(){
 var th="light";try{th=localStorage.getItem("y1theme")||"light"}catch(e){}
 document.documentElement.setAttribute("data-theme",th);
 var b=document.getElementById("themeBtn");if(b)b.textContent=(th==="dark"?"☀️":"🌙");
}

/* ---------- analytics hook ---------- */
function bootAnalytics(){
 if(document.getElementById("plausibleScript"))return;
 var dom=siteData().analytics;
 if(!dom)return;
 var s=document.createElement("script");s.id="plausibleScript";s.defer=true;
 s.setAttribute("data-domain",dom);s.src="https://plausible.io/js/script.js";
 document.head.appendChild(s);
}

/* ---------- i18n for new static bits ---------- */
var _origApply=applyI18n;
applyI18n=function(){
 _origApply();
 var t=T();
 var sh=document.querySelector("#tarinat .sec-head h2");if(sh)sh.textContent=t.storiesT;
 var sp=document.querySelector("#tarinat .sec-head p");if(sp)sp.textContent=t.storiesS;
 var sb=document.getElementById("siteSearchBtn");if(sb){sb.title=t.searchBtn;sb.setAttribute("aria-label",t.searchBtn)}
 var tb=document.getElementById("themeBtn");if(tb){tb.title=t.themeT;tb.setAttribute("aria-label",t.themeT)}
 var mb=document.getElementById("mSearchBtn");if(mb)mb.textContent="🔎 "+t.searchBtn;
 var sm=document.querySelector("#searchModal h3");if(sm)sm.textContent="🔎 "+t.searchT;
 var sq=document.getElementById("searchQ");if(sq)sq.placeholder=t.searchPh;
 var ps=document.getElementById("photoStrip");
 if(ps){var caps=t.photoCap;ps.querySelectorAll(".pol span:last-child").forEach(function(s,i){if(caps[i])s.textContent=caps[i]})}
 renderStories();
};

/* ---------- wire static buttons ---------- */
function wireChrome(){
 var sb=document.getElementById("siteSearchBtn");
 if(sb)sb.onclick=function(){var m=document.getElementById("searchModal");m.hidden=false;var q=document.getElementById("searchQ");q.value="";document.getElementById("searchRes").innerHTML="";setTimeout(function(){q.focus()},50)};
 var tb=document.getElementById("themeBtn");
 if(tb)tb.onclick=function(){var cur=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";try{localStorage.setItem("y1theme",cur)}catch(e){}applyTheme()};
 var sx=document.getElementById("searchX");if(sx)sx.onclick=function(){document.getElementById("searchModal").hidden=true};
 var sm=document.getElementById("searchModal");
 if(sm)sm.onclick=function(e){if(e.target===sm)sm.hidden=true};
 var sq=document.getElementById("searchQ");if(sq)sq.oninput=function(e){doSearch(e.target.value)};
 document.addEventListener("keydown",function(e){if(e.key==="Escape"){var m2=document.getElementById("searchModal");if(m2)m2.hidden=true}});
 var mn=document.getElementById("mobileNav");
 if(mn&&!document.getElementById("mSearchBtn")){var a=document.createElement("a");a.href="#";a.id="mSearchBtn";mn.insertBefore(a,mn.firstChild);a.onclick=function(ev){ev.preventDefault();mn.classList.remove("open");var m3=document.getElementById("searchModal");m3.hidden=false;setTimeout(function(){document.getElementById("searchQ").focus()},50)}}
}

/* ---------- boot ---------- */
applyTheme();
wireChrome();
renderStrip();
bootAnalytics();
applyI18n();
})();
