/* Réglages d'affichage : taille du texte et thème. Mémorisés sur l'appareil, communs aux deux sites. */
(function(){
if(window.__reglages)return;window.__reglages=1;
var R=document.documentElement,K1="affichage-theme",K2="affichage-taille",T=[.85,1,1.15,1.3,1.5];
function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var th=get(K1,"auto"),tz=parseFloat(get(K2,"1"))||1,orig=new Map(),RE=/\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)/g;
var MQ=window.matchMedia?matchMedia("(prefers-color-scheme: dark)"):null;
function walk(rs){for(var i=0;i<rs.length;i++){var r=rs[i];if(r.media&&r.cssRules){var t=orig.get(r)||r.media.mediaText;RE.lastIndex=0;if(RE.test(t)){orig.set(r,t);
 r.media.mediaText=th==="auto"?t:t.replace(RE,function(_,m){return m===th?"(min-width: 0px)":"(max-width: 0px)"})}}
 if(r.cssRules)try{walk(r.cssRules)}catch(e){}}}
function theme(){
 if(th==="auto"){R.removeAttribute("data-theme");R.style.removeProperty("color-scheme")}
 else{R.setAttribute("data-theme",th);R.style.setProperty("color-scheme",th,"important")}
 for(var i=0;i<document.styleSheets.length;i++){try{walk(document.styleSheets[i].cssRules)}catch(e){}}}
function size(){if(document.body)document.body.style.zoom=tz===1?"":tz}
function all(){theme();size();ui()}
var SRC=(document.currentScript||{}).src||"",HOME=SRC.replace(/reglages\.js.*$/,"index.html");
/* bouton Accueil : seulement si la page n'a pas déjà un lien vers l'accueil du site */
function needHome(){
 if(!SRC||window.top!==window)return false;
 var n=function(u){return u.replace(/[?#].*$/,"").replace(/index\.html$/,"")},h=n(HOME);
 if(n(location.href)===h)return false;
 return ![].some.call(document.querySelectorAll("a[href]"),function(a){return n(a.href)===h})}
var box;
function ui(){
 if(!document.body)return;
 if(!box){box=document.createElement("div");box.id="rgl";var s=box.attachShadow({mode:"open"});
  s.innerHTML='<style>:host{position:fixed;left:12px;bottom:12px;transition:transform .2s,opacity .2s;z-index:2147483000;font:600 15px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif}@media print{:host{display:none}}'+
  '*{box-sizing:border-box}button{font:inherit;color:inherit;cursor:pointer;border:1px solid var(--b);background:var(--c);border-radius:10px;min-height:44px;min-width:44px;padding:0 12px}'+
  'button:focus-visible{outline:3px solid #3b82f6;outline-offset:2px}button[aria-pressed=true]{background:#1d4ed8;border-color:#1d4ed8;color:#fff}button:disabled{opacity:.4;cursor:default}'+
  ':host(.off){transform:translateY(72px);opacity:0;pointer-events:none}@media (prefers-reduced-motion:reduce){:host{transition:none}}.w{display:flex;gap:8px;align-items:center;--c:#fff;--b:#c3ccd8;color:#1b2430}.w.n{--c:#1a2430;--b:#3b4a5e;color:#e6ecf3}#o{border-radius:50%;padding:0;box-shadow:0 2px 10px #0004;opacity:.88}'+
  '#p{position:absolute;left:0;bottom:54px;width:264px;padding:14px;border-radius:14px;border:1px solid var(--b);background:var(--c);box-shadow:0 8px 30px #0005}#p[hidden]{display:none}'+
  '.l{font-size:13px;margin:0 0 6px}.r{display:flex;gap:6px;align-items:center;margin-bottom:12px}.r:last-child{margin:0}.r>*{flex:1}#h{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:1px solid var(--b);background:var(--c);color:inherit;box-shadow:0 2px 10px #0004;opacity:.88}#h[hidden]{display:none}#h:focus-visible{outline:3px solid #3b82f6;outline-offset:2px}#v{text-align:center;font-variant-numeric:tabular-nums}.t button{padding:0 4px;font-size:14px}</style>'+
  '<div class="w"><div id="p" role="dialog" aria-label="Réglages d\'affichage" hidden><p class="l">Taille du texte</p><div class="r"><button id="m" aria-label="Réduire le texte">A−</button><span id="v" aria-live="polite"></span><button id="g" aria-label="Agrandir le texte">A+</button></div>'+
  '<p class="l">Thème</p><div class="r t"><button data-t="light">Clair</button><button data-t="dark">Sombre</button><button data-t="auto">Auto</button></div></div>'+
    '<button id="o" aria-label="Réglages d\'affichage : taille du texte et thème" aria-expanded="false">Aa</button>'+
  '<a id="h" aria-label="Retour à l\'accueil du site" title="Accueil" hidden><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8M5.5 9.5V20h13V9.5"/></svg></a>'+'</div>';
  R.appendChild(box);
  var q=function(x){return s.querySelector(x)};
  if(needHome()){q("#h").href=HOME;q("#h").hidden=false}
  q("#o").onclick=function(){var p=q("#p");p.hidden=!p.hidden;this.setAttribute("aria-expanded",String(!p.hidden))};
  var step=function(d){var i=T.indexOf(tz);if(i<0)i=1;tz=T[Math.max(0,Math.min(T.length-1,i+d))];set(K2,tz);all()};
  q("#m").onclick=function(){step(-1)};q("#g").onclick=function(){step(1)};
  s.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){th=b.dataset.t;set(K1,th);all()}});
  document.addEventListener("click",function(e){if(e.composedPath().indexOf(box)<0){q("#p").hidden=true;q("#o").setAttribute("aria-expanded","false")}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){q("#p").hidden=true;q("#o").setAttribute("aria-expanded","false")}})}
 var s=box.shadowRoot,d=th==="dark"||(th==="auto"&&MQ&&MQ.matches);
 s.querySelector(".w").className="w"+(d?" n":"");s.querySelector("#v").textContent=Math.round(tz*100)+" %";
 s.querySelector("#m").disabled=tz<=T[0];s.querySelector("#g").disabled=tz>=T[T.length-1];
 s.querySelectorAll("[data-t]").forEach(function(b){b.setAttribute("aria-pressed",String(b.dataset.t===th))})}
/* cibles plus faciles à toucher au doigt */
var st=document.createElement("style");st.textContent="@media (pointer:coarse){summary{padding-top:.6em;padding-bottom:.6em}}";(document.head||R).appendChild(st);
theme();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",all);else all();
/* s'efface quand on descend, revient quand on remonte */
var ly=0;addEventListener("scroll",function(){var y=window.scrollY,d=y-ly;if(Math.abs(d)<12)return;ly=y;if(!box||!box.shadowRoot.querySelector("#p").hidden)return;
 var fin=y+innerHeight>R.scrollHeight-60;box.classList.toggle("off",d>0&&y>80&&!fin)},{passive:true});
addEventListener("load",all);if(MQ&&MQ.addEventListener)MQ.addEventListener("change",ui);
addEventListener("storage",function(e){if(e.key===K1||e.key===K2){th=get(K1,"auto");tz=parseFloat(get(K2,"1"))||1;all()}});
})();
