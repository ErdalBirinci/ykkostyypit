/* ============================================================
   Ykköstyypit — features round 2: waiting list, bingo inbox,
   survey/news/join storage, article likes, bingo share, gallery.
   FI / SV / EN only.
   ============================================================ */
(function(){
"use strict";

/* ---------- I18N additions ---------- */
I18N.fi.wlJoin="Varasijalle →";I18N.fi.wlT="Ilmoittaudu varasijalle";I18N.fi.wlSend="Lähetä →";
I18N.fi.wlDone="✔ Olet varasijalla! Ilmoitamme jos paikka vapautuu. ❤️";
I18N.fi.wlCount=function(n){return "👥 "+n+" varasijalla"};
I18N.fi.shareBtn="🔗 Jaa kortti";I18N.fi.linkCopied="Linkki kopioitu! Lähetä kaverille. ❤️";
I18N.fi.galT="Galleria";I18N.fi.galS="Miiteistä ja reissuista — kuvat päivittyvät.";

I18N.sv.wlJoin="Till reservplats →";I18N.sv.wlT="Anmäl dig till reservplats";I18N.sv.wlSend="Skicka →";
I18N.sv.wlDone="✔ Du står på reservplats! Vi hör av oss om en plats blir ledig. ❤️";
I18N.sv.wlCount=function(n){return "👥 "+n+" på reservplats"};
I18N.sv.shareBtn="🔗 Dela kortet";I18N.sv.linkCopied="Länken kopierad! Skicka till en vän. ❤️";
I18N.sv.galT="Galleri";I18N.sv.galS="Från träffar och resor — bilderna uppdateras.";

I18N.en.wlJoin="Join waiting list →";I18N.en.wlT="Join the waiting list";I18N.en.wlSend="Send →";
I18N.en.wlDone="✔ You're on the waiting list! We'll let you know if a spot opens. ❤️";
I18N.en.wlCount=function(n){return "👥 "+n+" waiting"};
I18N.en.shareBtn="🔗 Share card";I18N.en.linkCopied="Link copied! Send it to a friend. ❤️";
I18N.en.galT="Gallery";I18N.en.galS="From meetups and trips — photos updated.";

window.DEFAULT_GALLERY=window.DEFAULT_GALLERY||[
 {img:"",emoji:"🍽️",cap:{fi:"Dinnerit ympäri Suomen",sv:"Middagar runtom i Finland",en:"Dinners across Finland"}},
 {img:"",emoji:"🏔️",cap:{fi:"Mökkireissut ja matkat",sv:"Stugresor och resor",en:"Cabin trips and travel"}},
 {img:"",emoji:"🎄",cap:{fi:"Pikkujoulut ja afterworkit",sv:"Julfester och afterworks",en:"Christmas parties & afterworks"}}
];

/* ---------- stores ---------- */
var WAIT_KEY="y1wait_v1",SUG_KEY="y1bingo_sug_v1",SURV_KEY="y1survey_v1",
    NEWS_KEY="y1news_v1",JOIN_KEY="y1join_v1",LIKES_KEY="y1likes_v1",LIKED_KEY="y1liked_v1";
function getJ(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}}
function getA(k){var v=getJ(k);return Array.isArray(v)?v:[]}
function setJ(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function waitCount(id){var l=getJ(WAIT_KEY)[id];return l?l.length:0}
function siteData2(){try{return JSON.parse(localStorage.getItem("y1content_v1"))||{}}catch(e){return{}}}
function g2html(x){return String(x||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function galStale(list){
 return !!list&&list.length>0&&!list.some(function(g){return g.img});
}
function getGallery(){
 var d=siteData2(),def=window.DEFAULT_GALLERY||[];
 if(!d.gallery||!d.gallery.length)return def;
 if(!d.galV&&galStale(d.gallery))return def;
 var byCap={};d.gallery.forEach(function(g){byCap[(g.cap&&g.cap.fi)||""]=1});
 var merged=d.gallery.slice();
 def.forEach(function(g){var c=(g.cap&&g.cap.fi)||"";if(!byCap[c]){merged.push(g);byCap[c]=1}});
 return merged;
}

/* local copies - features.js internals are IIFE-private */
function f2Count(id){try{var l=JSON.parse(localStorage.getItem("y1regs_v1")||{})[id];return l?l.length:0}catch(e){return 0}}
var F2_EMOJI={Dinnerit:"\uD83C\uDF7D\ufe0f",Pikkujoulut:"\uD83C\uDF84",Afterworkit:"\uD83C\uDF7B",Illanvietot:"\uD83C\uDF89",Esittelyt:"\uD83C\uDFA4",M\u00f6kit:"\uD83C\uDFD4\ufe0f",Matkat:"\u2708\ufe0f",Et\u00e4tapaamiset:"\uD83C\uDCBB","P\u00e5 svenska":"\uD83C\uDDE8\uD83C\uDDEA",Lapsiperheille:"\uD83D\uDC68\u200D\uD83D\uDC69\u200D\uD83D\uDC67\u200D\uD83D\uDC66"};
function f2Title(e){if(lang==="sv"&&e.tSV)return e.tSV;if(lang==="en"&&e.tEN)return e.tEN;return e.t}
function f2Pad(n){return(n<10?"0":"")+n}
function f2Fmt(d){return d.getFullYear()+f2Pad(d.getMonth()+1)+f2Pad(d.getDate())+"T"+f2Pad(d.getHours())+f2Pad(d.getMinutes())+"00"}
function f2Esc(x){return String(x||"").replace(/\\/g,"\\\\").replace(/;/g,"\;").replace(/,/g,"\,")}
function f2Dates(e){if(e.dtStart){var s0=new Date(e.dtStart);if(!isNaN(s0))return{s:s0,e:new Date(s0.getTime()+((+e.dtDur||2)*3600e3))}}var ds=String(e.d||"");if(ds.indexOf("\u2013")>-1&&ds.indexOf("\u00b7")==-1)return null;var m=ds.match(/(\d{1,2})\.(\d{1,2})\./);if(!m)return null;var tm=ds.match(/(\d{1,2}):(\d{2})/);var now=new Date(),y=now.getFullYear();var hh=tm?+tm[1]:18,mm=tm?+tm[2]:0;var s=new Date(y,+m[2]-1,+m[1],hh,mm);if(s.getTime()<now.getTime()-864e5)s=new Date(y+1,+m[2]-1,+m[1],hh,mm);return{s:s,e:new Date(s.getTime()+2*3600e3)}}
function f2Google(e){var dd=f2Dates(e);if(!dd)return "#";return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(f2Title(e))+"&dates="+f2Fmt(dd.s)+"/"+f2Fmt(dd.e)+"&details="+encodeURIComponent(e.finn||"")+"&location="+encodeURIComponent(e.place+", "+e.c)}
function f2Dl(e){var dd=f2Dates(e);if(!dd)return;var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Ykkostyypit//FI","BEGIN:VEVENT","UID:"+e.id+"@ykkostyypit.fi","DTSTAMP:"+f2Fmt(new Date()),"DTSTART:"+f2Fmt(dd.s),"DTEND:"+f2Fmt(dd.e),"SUMMARY:"+f2Esc(f2Title(e)),"LOCATION:"+f2Esc(e.place+", "+e.c),"DESCRIPTION:"+f2Esc(e.finn||""),"END:VEVENT","END:VCALENDAR"].join("\r\n");var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download=e.id+".ics";a.click()}

/* ---------- 3) waiting list: re-override card + modal ---------- */
evCard=function(e,i){
 var t=T();
 var n=f2Count(e.id),w=waitCount(e.id);
 var emo=F2_EMOJI[e.cat]||"❤️";
 var d=document.createElement("div");d.className="ev";d.id="evc-"+e.id;
 var badge=e.full?'<span class="full">'+t.fullBadge+'</span>':'<span>'+e.cat+'</span>';
 var going=n?'<span class="going">'+t.regCount(n)+'</span>':(w?'<span class="going">'+t.wlCount(w)+'</span>':"");
 d.innerHTML='<div class="ev-cover" aria-hidden="true">'+emo+'</div>'+
 '<div class="ev-top"><span>'+e.d+' · '+e.c+'</span>'+badge+going+'</div>'+
 '<div class="ev-body"><h3>'+f2Title(e)+'</h3><div class="ev-meta">'+e.finn+'<br>📍 '+e.place+(e.org?'<br>'+t.orgBy+' <b>'+e.org+'</b>':"")+(e.partner?'<br>'+t.coop+' <b>'+e.partner+'</b>':"")+'</div>'+
 '<div class="ev-tags">'+e.aud.map(function(a){return '<span>'+a+'</span>'}).join("")+(e.lang==="EN"?'<span>🇬🇧 English speaking welcome</span>':"")+(e.lang==="SV"?'<span>🇸🇪 Passar även svenskspråkiga</span>':"")+'</div>'+
 (e.reg?'<div class="ev-meta">'+t.regNote+'</div>':"")+'</div>'+
 '<div class="ev-foot two"><button class="btn btn-soft" data-a="more">'+t.more+'</button>'+(e.full?'<button class="btn btn-soft" data-a="wait">'+t.wlJoin+'</button>':'<button class="btn btn-primary" data-a="reg">'+t.signup+'</button>')+'</div>';
 d.querySelector('[data-a="more"]').onclick=function(){openModal(e,false)};
 var rb=d.querySelector('[data-a="reg"]');if(rb)rb.onclick=function(){openModal(e,true)};
 var wb=d.querySelector('[data-a="wait"]');if(wb)wb.onclick=function(){openModal(e,true)};
 return d;
};

openModal=function(e,focusForm){
 var t=T();
 var n=f2Count(e.id),w=waitCount(e.id);
 var dd=f2Dates(e);
 var calRow=dd?'<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0"><a class="btn btn-soft" target="_blank" rel="noopener" href="'+f2Google(e)+'">'+t.mCal[0]+'</a><button class="btn btn-soft" id="icsBtn">'+t.calIcs+'</button></div>':"";
 var formHtml;
 if(!e.full){
  formHtml='<div id="suWrap"><h3 style="margin:14px 0 8px">'+t.suT+(n?' · '+t.regCount(n):"")+'</h3>'+
  '<form id="suForm" class="su-form"><label>'+t.suName+'<input id="suName" required maxlength="80"></label>'+
  '<label>'+t.suEmail+'<input id="suEmail" type="email" maxlength="120"></label>'+
  '<label>'+t.suGuests+'<input id="suGuests" type="number" min="0" max="10" value="0"></label>'+
  '<label class="full">'+t.suNote+'<textarea id="suNote" rows="2" maxlength="400"></textarea></label>'+
  '<button class="btn btn-primary big full" type="submit">'+t.suSend+'</button></form></div>';
 }else{
  formHtml='<div id="suWrap"><h3 style="margin:14px 0 8px">'+t.wlT+(w?' · '+t.wlCount(w):"")+'</h3>'+
  '<form id="suForm" class="su-form"><label>'+t.suName+'<input id="suName" required maxlength="80"></label>'+
  '<label>'+t.suEmail+'<input id="suEmail" type="email" maxlength="120"></label>'+
  '<label>'+t.suGuests+'<input id="suGuests" type="number" min="0" max="10" value="0"></label>'+
  '<label class="full">'+t.suNote+'<textarea id="suNote" rows="2" maxlength="400"></textarea></label>'+
  '<button class="btn btn-soft big full" type="submit">'+t.wlSend+'</button></form></div>';
 }
 mbody.innerHTML='<span class="k" style="color:#FF4D6D;font-weight:800;font-size:.75rem;letter-spacing:.08em">'+e.cat.toUpperCase()+' · '+e.c.toUpperCase()+'</span>'+
 '<h2>'+e.c+': '+f2Title(e)+'</h2>'+
 '<p>📅 <b>'+e.finn+'</b><br>📍 '+e.place+' · <a href="https://www.google.com/maps/search/'+encodeURIComponent(e.place+" "+e.c)+'" target="_blank" rel="noopener">'+t.mMap+'</a></p>'+
 '<p>'+(e.full?t.mFull:t.mReg)+'</p>'+
 '<p>'+t.mAud+' '+e.aud.join(" · ")+(e.lang==="EN"?"<br>🇬🇧 This event is suitable also for English speaking type 1 diabetics.":"")+(e.lang==="SV"?"<br>🇸🇪 Evenemanget passar även svenskspråkiga typ 1-diabetiker.":"")+'</p>'+
 '<p>'+t.mProg+'</p>'+calRow+formHtml+
 '<p style="margin-top:12px;font-size:.85rem;color:#6f645c">'+t.mNews+'</p>';
 modal.hidden=false;
 var ib=document.getElementById("icsBtn");if(ib)ib.onclick=function(){f2Dl(e)};
 var f=document.getElementById("suForm");
 if(f){
  if(focusForm)f.querySelector("#suName").focus();
  f.onsubmit=function(ev){
   ev.preventDefault();
   var nm=document.getElementById("suName").value.trim();
   if(!nm){alert(t.suNeed);return}
   var rec={n:nm,e:document.getElementById("suEmail").value.trim(),g:document.getElementById("suGuests").value||"0",note:document.getElementById("suNote").value.trim(),ts:new Date().toLocaleString()};
   if(e.full){var aw=getJ(WAIT_KEY);(aw[e.id]=aw[e.id]||[]).push(rec);setJ(WAIT_KEY,aw);document.getElementById("suWrap").innerHTML='<p class="ok-msg">'+t.wlDone+'</p>'}
   else{var al=getJ("y1regs_v1");(al[e.id]=al[e.id]||[]).push(rec);try{localStorage.setItem("y1regs_v1",JSON.stringify(al))}catch(x){}document.getElementById("suWrap").innerHTML='<p class="ok-msg">'+t.suDone+'</p>'}
   render();
  };
 }
};

/* ---------- 1) bingo suggestions inbox ---------- */
document.getElementById("suggestForm").onsubmit=function(e){
 e.preventDefault();
 var v=document.getElementById("suggestText").value.trim();
 var c=document.getElementById("suggestCat")?document.getElementById("suggestCat").value:"";
 if(v){var a=getA(SUG_KEY);a.push({t:v,c:c,ts:new Date().toISOString()});setJ(SUG_KEY,a)}
 e.target.reset();var ok=document.getElementById("suggestOk");if(!ok){ok=document.createElement("p");ok.id="suggestOk";ok.className="okmsg";e.target.parentNode.insertBefore(ok,e.target.nextSibling)}ok.textContent=T().sugThanks;
};

/* ---------- 2) survey storage ---------- */
document.getElementById("survey").onsubmit=function(e){
 e.preventDefault();
 var g=function(id){var el=document.getElementById(id);return el?el.value:""};
 var conn=[].map.call(document.querySelectorAll("#survey .checks input"),function(c,i){
  var lab=c.parentElement?c.parentElement.textContent.trim():"";return c.checked?lab:null}).filter(Boolean);
 var rg=document.querySelector("#survey input[placeholder]");
 var rec={who:g("svWho"),age:g("svAge"),model:g("svModel"),dur:g("svDur"),conn:conn,sat:+g("svSat")||0,nps:+g("svNps")||0,works:g("svWorks"),sw:g("svSwitch"),region:rg?rg.value:"",ts:new Date().toISOString()};
 var a=getA(SURV_KEY);a.push(rec);setJ(SURV_KEY,a);
 var ag=document.getElementById("svAnother").checked;
 document.getElementById("surveyOk").textContent=ag?T().survAgain:T().survThanks;
 document.getElementById("surveyOk").hidden=false;
 e.target.reset();
};

/* ---------- newsletter + join storage ---------- */
document.getElementById("newsForm").onsubmit=function(e){
 e.preventDefault();
 var ins=e.target.querySelectorAll("input");
 var a=getA(NEWS_KEY);a.push({e:ins[0]?ins[0].value:"",f:ins[1]?ins[1].value:"",l:ins[2]?ins[2].value:"",src:"lista",ts:new Date().toISOString()});setJ(NEWS_KEY,a);
 document.getElementById("newsOk").textContent=T().newsThanks;
 document.getElementById("newsOk").hidden=false;
};
document.querySelectorAll("[data-news]").forEach(function(f){
 f.onsubmit=function(e){
  e.preventDefault();
  var em=f.querySelector("input[type=email]")||f.querySelector("input");
  var a=getA(NEWS_KEY);a.push({e:em?em.value:"",f:"",l:"",src:f.dataset.news||"mini",ts:new Date().toISOString()});setJ(NEWS_KEY,a);
  f.reset();var nb=f.querySelector("button");if(nb){nb.dataset.t=nb.textContent;nb.textContent="\u2714 "+T().newsThanks;setTimeout(function(){if(nb.dataset.t)nb.textContent=nb.dataset.t},2500)}
 };
});
document.getElementById("joinForm").onsubmit=function(e){
 e.preventDefault();
 var rows=[].map.call(e.target.querySelectorAll("input,select,textarea"),function(c){
  var lab=c.closest("label");var t="";
  if(lab){var n=lab.firstChild;t=(n&&n.nodeType===3)?n.nodeValue.trim():lab.textContent.trim().slice(0,50)}
  var v=c.type==="checkbox"?(c.checked?"✓":"—"):c.value;
  return{q:t,a:v};
 });
 var a=getA(JOIN_KEY);a.push({rows:rows,ts:new Date().toISOString()});setJ(JOIN_KEY,a);
 document.getElementById("joinOk").textContent=T().joinThanks;
 document.getElementById("joinOk").hidden=false;
};

/* ---------- 8) article likes ---------- */
function decorateLikes(){
 var arts=document.querySelectorAll("#artikkelit .art");
 var counts=getJ(LIKES_KEY),liked=getA(LIKED_KEY);
 arts.forEach(function(a,i){
  if(a.querySelector(".like-btn"))return;
  var b=document.createElement("button");b.className="like-btn";b.type="button";
  var n=counts[i]||0;
  b.innerHTML="❤️ <span>"+n+"</span>";
  b.title="❤️";
  if(liked.indexOf(i)>-1)b.classList.add("on");
  b.onclick=function(ev){ev.stopPropagation();toggleLike(i)};
  a.appendChild(b);
 });
}
function toggleLike(i){
 var counts=getJ(LIKES_KEY),liked=getA(LIKED_KEY);
 var ix=liked.indexOf(i);
 if(ix>-1){liked.splice(ix,1);counts[i]=Math.max(0,(counts[i]||1)-1)}
 else{liked.push(i);counts[i]=(counts[i]||0)+1}
 setJ(LIKES_KEY,counts);setJ(LIKED_KEY,liked);decorateLikes();decorateLikesRefresh();
}
function decorateLikesRefresh(){
 var arts=document.querySelectorAll("#artikkelit .art");
 var counts=getJ(LIKES_KEY),liked=getA(LIKED_KEY);
 arts.forEach(function(a,i){
  var b=a.querySelector(".like-btn");if(!b)return;
  b.querySelector("span").textContent=counts[i]||0;
  b.classList.toggle("on",liked.indexOf(i)>-1);
 });
}
try{if(typeof renderArticles==="function"&&!renderArticles._f2hook){(function(_o){renderArticles=function(list){_o(list);try{decorateLikes()}catch(e){}};renderArticles._f2hook=true})(renderArticles)}}catch(e){}

/* ---------- 9) bingo share ---------- */
function bingoCode(){
 var marked=[].map.call(document.querySelectorAll(".cell-b"),function(c){return c.classList.contains("on")?1:0});
 var idx=bingoState.map(function(s){return SQUARES.indexOf(s)});
 return btoa(unescape(encodeURIComponent(JSON.stringify({s:idx,m:marked}))));
}
function restoreBingo(){
 if(location.hash.slice(0,3)!=="#b=")return;
 try{
  var d=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(3)))));
  if(!d.s||d.s.length!==25)return;
  bingoState=d.s.map(function(i){return SQUARES[i]||SQUARES[0]});
  var b=document.getElementById("bingoBoard");b.innerHTML="";
  bingoState.forEach(function(s,i){
   var c=document.createElement("div");c.className="cell-b";c.setAttribute("role","gridcell");
   c.innerHTML="<small>"+BCAT[lang][i%5]+"</small>"+s;
   if(d.m&&d.m[i])c.classList.add("on");
   c.onclick=function(){c.classList.toggle("on");checkBingo()};
   b.appendChild(c);
  });
  document.getElementById("bingoWin").hidden=true;
  document.getElementById("bingo").scrollIntoView();
 }catch(e){}
}
function wireShare(){
 var nc=document.getElementById("newCard");if(!nc||document.getElementById("shareBtn"))return;
 var b=document.createElement("button");b.className="btn btn-soft";b.id="shareBtn";b.textContent=T().shareBtn;
 b.onclick=function(){
  var url=location.origin+location.pathname+"#b="+bingoCode();
  var done=function(){var o=b.textContent;b.textContent="\u2714 "+T().linkCopied;setTimeout(function(){b.textContent=o},2500)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(done,done);
  else{location.hash="b="+bingoCode();done()}
 };
 nc.after(b);
}

/* ---------- 7) gallery ---------- */
function renderGallery(){
 var host=document.getElementById("nostot");if(!host)return;
 var sec=document.getElementById("galleria");
 if(!sec){
  sec=document.createElement("section");sec.className="wrap section";sec.id="galleria";
  sec.innerHTML='<div class="sec-head"><h2></h2><p></p></div><div class="gal-grid" id="galGrid"></div>';
  host.after(sec);
 }
 var t=T();
 sec.querySelector("h2").textContent=t.galT;
 sec.querySelector("p").textContent=t.galS;
 var list=getGallery();
 document.getElementById("galGrid").innerHTML=list.map(function(g,gi){
  var cap=g2html((g.cap&&(g.cap[lang]||g.cap.fi))||"");
  var vis;
  if(g.vid){vis='<span class="gal-v"><video src="'+g2html(g.vid)+'"'+(g.img?' poster="'+g2html(g.img)+'"':"")+' muted playsinline preload="metadata"></video><span class="gal-play" aria-hidden="true">▶</span></span>'}
  else if(g.img){vis='<img src="'+g.img+'" alt="'+cap+'" loading="lazy">'}
  else{vis='<span class="gal-e">'+(g.emoji||"❤️")+'</span>'}
  return '<figure class="gal'+(g.vid?" is-vid":"")+'" data-i="'+gi+'" tabindex="0" role="button" aria-label="'+cap+'">'+vis+'<figcaption>'+cap+'</figcaption></figure>';
 }).join("");
 [].forEach.call(sec.querySelectorAll(".gal"),function(f){
  f.onclick=function(){openLightbox(+f.getAttribute("data-i"))};
  f.onkeydown=function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();openLightbox(+f.getAttribute("data-i"))}};
 });
}

/* ---------- 7b) gallery lightbox ---------- */
var LB=null,lbIdx=0;
function getLb(){
 if(LB)return LB;
 LB=document.createElement("div");LB.id="galLb";LB.className="gal-lb";
 LB.setAttribute("role","dialog");LB.setAttribute("aria-modal","true");
 LB.innerHTML='<button class="gal-lb-x" type="button" aria-label="Sulje">×</button>'
  +'<button class="gal-lb-p" type="button" aria-label="Edellinen">‹</button>'
  +'<button class="gal-lb-n" type="button" aria-label="Seuraava">›</button>'
  +'<figure class="gal-lb-f"><div class="gal-lb-img"></div><figcaption></figcaption><div class="gal-lb-c"></div></figure>';
 document.body.appendChild(LB);
 LB.querySelector(".gal-lb-x").onclick=closeLightbox;
 LB.querySelector(".gal-lb-p").onclick=function(e){e.stopPropagation();lbStep(-1)};
 LB.querySelector(".gal-lb-n").onclick=function(e){e.stopPropagation();lbStep(1)};
 LB.onclick=function(e){if(e.target===LB)closeLightbox()};
 document.addEventListener("keydown",function(e){
  if(!LB||!LB.classList.contains("on"))return;
  if(e.key==="Escape")closeLightbox();
  else if(e.key==="ArrowRight")lbStep(1);
  else if(e.key==="ArrowLeft")lbStep(-1);
 });
 return LB;
}
function lbPaint(){
 var list=getGallery(),g=list[lbIdx];if(!g)return;
 var cap=(g.cap&&(g.cap[lang]||g.cap.fi))||"";
 var old=LB.querySelector("video");if(old){try{old.pause()}catch(e){}}
 if(g.vid){LB.querySelector(".gal-lb-img").innerHTML='<video src="'+g2html(g.vid)+'"'+(g.img?' poster="'+g2html(g.img)+'"':"")+' controls autoplay loop playsinline preload="auto"></video>'}
 else if(g.img){LB.querySelector(".gal-lb-img").innerHTML='<img src="'+g.img+'" alt="'+g2html(cap)+'">'}
 else{LB.querySelector(".gal-lb-img").innerHTML='<span class="gal-lb-e">'+(g.emoji||"❤️")+'</span>'}
 LB.querySelector("figcaption").textContent=cap;
 LB.querySelector(".gal-lb-c").textContent=(lbIdx+1)+" / "+list.length;
 LB.querySelector(".gal-lb-p").hidden=list.length<2;
 LB.querySelector(".gal-lb-n").hidden=list.length<2;
}
function openLightbox(i){
 getLb();lbIdx=i;lbPaint();LB.classList.add("on");document.body.classList.add("lb-open");
}
function closeLightbox(){if(!LB)return;var v=LB.querySelector("video");if(v){try{v.pause()}catch(e){}}LB.classList.remove("on");document.body.classList.remove("lb-open");}
function lbStep(d){var n=getGallery().length;if(!n)return;lbIdx=(lbIdx+d+n)%n;lbPaint();}

/* ---------- i18n wrapper + boot ---------- */
var _origApply2=applyI18n;
applyI18n=function(){
 _origApply2();
 var t=T();
 var sb=document.getElementById("shareBtn");if(sb)sb.textContent=t.shareBtn;
 renderGallery();
 decorateLikes();decorateLikesRefresh();
};

wireShare();
decorateLikes();
renderGallery();
applyI18n();
window.addEventListener("load",restoreBingo);
restoreBingo();
})();
