// ===== DATA =====
const COUNTRIES={US:{n:"États-Unis",gdp:4.3,infl:3.7,rate:4.1,pol:-.1,elec:70,trade:62},CN:{n:"Chine",gdp:4.5,infl:.6,rate:3,pol:-.3,elec:20,trade:80},EU:{n:"Union Européenne",gdp:1.3,infl:3.7,rate:2.75,pol:.1,elec:45,trade:55},JP:{n:"Japon",gdp:-.8,infl:2.6,rate:1.5,pol:.2,elec:30,trade:40},IN:{n:"Inde",gdp:7.9,infl:6.2,rate:6,pol:.15,elec:55,trade:35}};
const ASSETS={AAPL:{n:"Apple Inc.",cur:"$",px:337.76,ch:2.75,sec:"tech",vol:.24,exp:{pol:.7,macro:.6,sup:.95},g:.5,seed:3},TSLA:{n:"Tesla Inc.",cur:"$",px:393.33,ch:4.6,sec:"auto",vol:.52,exp:{pol:.85,macro:.8,sup:.8},g:.6,seed:7},NVDA:{n:"NVIDIA Corp.",cur:"$",px:141.22,ch:2.5,sec:"semi",vol:.44,exp:{pol:.9,macro:.5,sup:1},g:.9,seed:11},MC:{n:"LVMH Moët Hennessy",cur:"€",px:368.05,ch:1.41,sec:"lux",vol:.26,exp:{pol:.5,macro:.9,sup:.4},g:.2,seed:5},TSM:{n:"TSMC (ADR)",cur:"$",px:355.06,ch:-.56,sec:"semi",vol:.36,exp:{pol:1,macro:.55,sup:.9},g:.8,seed:13}};
const PROF={
AAPL:["L’assemblage des iPhone est surtout concentré en Chine et en Inde : un droit de douane se répercute directement sur les marges.","Clientèle premium plutôt résiliente, mais l’inflation renchérit les composants et ralentit les cycles de renouvellement.","Trésorerie massive : la hausse des taux pèse surtout sur la valorisation, car le multiple de Apple est élevé.","Le risque électoral porte sur la fiscalité des profits à l’étranger et les procédures antitrust."],
TSLA:["Gigafactory Shanghai, batteries chinoises et concurrence de BYD : les tarifs sur les VE érodent directement la marge.","Lithium, nickel et rabais forcés compriment la rentabilité automobile quand les coûts montent.","Les ventes dépendent du crédit auto : des taux élevés freinent la demande et la valorisation de croissance.","Crédits d’impôt VE et normes d’émission dépendent des résultats électoraux."],
NVDA:["Les contrôles à l’export vers la Chine visent précisément ses GPU IA : risque direct sur le chiffre d’affaires datacenter.","Demande IA portée par les investissements des hyperscalers, peu sensible à l’inflation courante.","Valorisation à très longue duration : toute remontée des taux comprime fortement le multiple.","Subventions aux puces et politique industrielle dépendent de l’issue des élections."],
MC:["Les représailles tarifaires visent souvent le luxe européen ; la Chine et les États-Unis sont parmi ses plus gros marchés.","Le luxe aspirationnel souffre : la clientèle intermédiaire réduit ses achats quand le coût de la vie monte.","Faible endettement : l’effet passe surtout par la richesse des ménages et les marchés actions.","Risque modéré : fiscalité du luxe et flux touristiques internationaux."],
TSM:["Production avancée concentrée sur une île : tout blocus ou sanction menace la chaîne mondiale des semi-conducteurs.","Coûts d’énergie et de construction d’usines en hausse, répercutés seulement en partie sur les clients.","Investissements lourds financés par dette : le coût du capital pèse sur les nouvelles usines.","Élections à Taïwan et aux États-Unis conditionnent les subventions et la posture de défense."]};
const POOL=[
{h:"Washington ajoute 47 entités à sa liste noire pour détournement de puces IA",s:3,c:"US",i:{semi:-9,tech:-4,auto:-2,lux:0},tg:["Guerre commerciale","Réglementation"]},
{h:"Chine : l’inflation tombe à 0,6 % en novembre, le plus bas depuis juillet",s:1,c:"CN",i:{semi:1,tech:1,auto:2,lux:-3},tg:["Inflation","PIB"]},
{h:"La Fed relève ses taux à 4,00–4,25 % pour la deuxième fois en 2026",s:2,c:"US",i:{semi:-4,tech:-3,auto:-4,lux:-2},tg:["Taux d'intérêt"]},
{h:"Tensions en mer de Chine méridionale : routes maritimes perturbées",s:3,c:"CN",i:{semi:-8,tech:-6,auto:-4,lux:-2},tg:["Chaîne d’approvisionnement","Géopolitique"]},
{h:"Zone euro : l’inflation recule à 3,7 % en novembre, contre 4,0 % en octobre",s:1,c:"EU",i:{semi:1,tech:2,auto:2,lux:4},tg:["Inflation"]},
{h:"La BCE relève son taux de dépôt à 2,75 %, troisième hausse de 2026",s:2,c:"EU",i:{semi:-2,tech:-2,auto:-4,lux:-3},tg:["Taux d'intérêt"]},
{h:"Élections : le camp pro-industrie en tête dans les sondages",s:2,c:"US",i:{semi:3,tech:2,auto:4,lux:1},tg:["Élections"]},
{h:"La BoJ relève son taux à 1,50 %, plus haut niveau depuis 31 ans",s:2,c:"JP",i:{semi:-3,tech:-3,auto:-5,lux:-4},tg:["Taux d'intérêt","Devises"]},
{h:"TSMC annonce 22,6 Md$ d’investissement au Texas",s:1,c:"US",i:{semi:4,tech:2,auto:1,lux:0},tg:["Chaîne d’approvisionnement"]},
{h:"Inde : la banque centrale relève son taux de 50 pb à 6,00 %, inflation à 6,2 %",s:2,c:"IN",i:{semi:-1,tech:-1,auto:-2,lux:-1},tg:["Taux d'intérêt","Inflation"]},
{h:"Le PIB américain accélère à +4,3 % au T3 (2e estimation)",s:1,c:"US",i:{semi:4,tech:4,auto:3,lux:4},tg:["PIB"]},
{h:"Nouvelle loi IA : obligations de conformité renforcées pour les géants tech",s:2,c:"EU",i:{semi:-1,tech:-5,auto:-1,lux:0},tg:["Réglementation"]}];
const RISKS=[{k:"Guerre commerciale",ic:"⚔",f:c=>c.trade},{k:"Inflation",ic:"🔥",f:c=>Math.min(100,c.infl*14)},{k:"Taux d'intérêt",ic:"％",f:c=>Math.min(100,c.rate*12)},{k:"Élections",ic:"🗳",f:c=>c.elec}];
const SECSENS={tech:[1,.9,1],auto:[1.1,1,.9],semi:[1.3,.7,1.2],lux:[.6,1.2,.4]};
const SEVN=["Tous","Modéré","Élevé","Critique"];
// ===== STATE =====
const S={a:"AAPL",c:"US",sev:0,r:0,feed:[],yaw:.6,pitch:.95,drag:false,t:0};
const $=id=>document.getElementById(id),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const col=v=>v>=58?"up":v<45?"dn":"ne";
// ===== ENGINE =====
function seedFeed(){S.feed=POOL.slice().sort(()=>Math.random()-.5).slice(0,6).map((n,i)=>({...n,t:i*7+2}))}
const relevant=()=>S.feed.filter(n=>n.s>=Math.max(1,S.sev)&&(n.c===S.c||n.s>=3));
function engine(){
 const a=ASSETS[S.a],c=COUNTRIES[S.c],sv=SECSENS[a.sec];
 const net=relevant().reduce((s,n)=>s+n.i[a.sec]*n.s*.5,0);
 const pol=cl(50+net*1.6+c.pol*25*a.exp.pol,3,97);
 const macro=cl(50+(c.gdp-2)*7-(c.infl-2)*4.5-(c.rate-3)*2.6+a.g*6,3,97);
 const sup=cl(100-c.trade*.55*a.exp.sup*sv[2]+(relevant().filter(n=>n.tg.includes("Chaîne d'approvisionnement")).reduce((s,n)=>s+n.i[a.sec],0))*1.4,3,97);
 const W=[[.6,.2,.2],[.3,.4,.3],[.15,.45,.4]],lab=["Court terme","Moyen terme","Long terme"],sub=["jours / semaines","mois","années"];
 const spread=Math.max(pol,macro,sup)-Math.min(pol,macro,sup);
 const hz=W.map((w,i)=>{let sc=pol*w[0]+macro*w[1]+sup*w[2]+(i===2?a.g*8-3:0);sc=cl(sc,0,100);
  const conf=cl(Math.round(93-a.vol*100*[.55,.8,1.15][i]-spread*.22-i*3),31,94);
  return{lab:lab[i],sub:sub[i],sc,conf,dir:sc>=58?1:sc<45?-1:0}});
 const health=Math.round(pol*.35+macro*.35+sup*.3);
 return{pol,macro,sup,hz,health,risk:RISKS.map(r=>Math.round(cl(r.f(c)*(.7+S.sev*.12)*(.6+a.exp.macro*.5),4,98)))};
}
// ===== RENDER =====
function gauge(v,size,label,bad){const r=size/2-8,C=Math.PI*r,p=v/100;const cc=bad?(v>66?"var(--dn)":v>40?"var(--ne)":"var(--up)"):`var(--${col(v)})`;
 return`<svg width="${size}" height="${size/2+16}" viewBox="0 0 ${size} ${size/2+16}"><path d="M8 ${size/2} A${r} ${r} 0 0 1 ${size-8} ${size/2}" fill="none" stroke="#1c1c22" stroke-width="9" stroke-linecap="round"/><path d="M8 ${size/2} A${r} ${r} 0 0 1 ${size-8} ${size/2}" fill="none" stroke="${cc}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" style="filter:drop-shadow(0 0 6px ${cc});transition:stroke-dasharray .8s"/><text x="${size/2}" y="${size/2-2}" text-anchor="middle" fill="${cc}" font-size="${size/4.2}" font-weight="700">${Math.round(v)}</text>${label?`<text x="${size/2}" y="${size/2+14}" text-anchor="middle" fill="#71717a" font-size="10">${label}</text>`:""}</svg>`}
function renderAssets(){const q=$("q").value.toLowerCase();$("assets").innerHTML=Object.entries(ASSETS).filter(([k,a])=>(k+a.n).toLowerCase().includes(q)).map(([k,a])=>`<div class="asset ${k===S.a?"on":""}" data-k="${k}"><span><b>${k}</b> <span class="mu">${a.n.split(" ")[0]}</span></span><span class="${a.ch>=0?"up":"dn"}">${a.ch>=0?"+":""}${a.ch}%</span></div>`).join("")||'<div class="mu">Aucun résultat</div>'}
function renderSpark(){const a=ASSETS[S.a];let v=100,pts=[],s=a.seed;for(let i=0;i<40;i++){s=(s*9301+49297)%233280;v+=(s/233280-.47)*4*a.vol*3;pts.push(v)}
 const mn=Math.min(...pts),mx=Math.max(...pts),up=pts[39]>=pts[0],c=up?"#10f2a0":"#ff2e56";
 const d=pts.map((p,i)=>`${i?"L":"M"}${i*7.7} ${46-(p-mn)/(mx-mn)*42}`).join("");
 $("spark").innerHTML=`<defs><linearGradient id="gr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${d}L300 50L0 50Z" fill="url(#gr)"/><path d="${d}" fill="none" stroke="${c}" stroke-width="1.8" style="filter:drop-shadow(0 0 4px ${c})"/>`}
function render(){
 const a=ASSETS[S.a],E=engine();renderAssets();
 $("nm").textContent=`${a.n} · ${S.a} · ${COUNTRIES[S.c].n}`;
 $("px").innerHTML=`${a.cur}${a.px.toFixed(2)}`;
 $("chg").innerHTML=`<span class="${a.ch>=0?"up":"dn"}">${a.ch>=0?"▲":"▼"} ${Math.abs(a.ch)}% ${window.LIVE&&LIVE.on?(LIVE.label||"en direct"):"clôture du 18 déc. 2026"}</span>`;
 renderSpark();
 $("health").innerHTML=gauge(E.health,170,"score macro");
 $("mods").innerHTML=[["Politique",E.pol],["Macro",E.macro],["Supply",E.sup]].map(([l,v])=>`<div>${gauge(v,64,"")}<div class="mu" style="font-size:10px;margin-top:-4px">${l}</div></div>`).join("");
 $("hz").innerHTML=E.hz.map(h=>{const k=h.dir>0?"up":h.dir<0?"dn":"ne";return`<div class="hc"><div class="mu" style="font-size:11px">${h.lab}</div><div class="mu" style="font-size:10px">${h.sub}</div><div class="arr ${k}">${h.dir>0?"▲":h.dir<0?"▼":"▬"}</div><b class="${k}">${h.dir>0?"HAUSSE":h.dir<0?"BAISSE":"NEUTRE"}</b><div class="bar"><i style="width:${h.conf}%;background:var(--${k})"></i></div><div class="mu" style="font-size:11px;margin-top:4px">Confiance ${h.conf}%</div></div>`}).join("");
 $("rkn").textContent=SEVN[S.sev];
 $("rk").innerHTML=RISKS.map((r,i)=>`<div class="${i===S.r?"on":""}" data-r="${i}">${gauge(E.risk[i],86,"")}<div style="font-size:11px">${r.ic} ${r.k}</div></div>`).join("");
 $("rkd").innerHTML=why(E);
 renderStream();
}
function why(E){
 const a=ASSETS[S.a],c=COUNTRIES[S.c],r=RISKS[S.r],v=E.risk[S.r],lvl=v>66?"élevée":v>40?"modérée":"faible",k=v>66?"dn":v>40?"ne":"up";
 const rel=relevant().map(n=>({n,d:n.i[a.sec]})).filter(x=>x.d!==0).sort((p,q)=>Math.abs(q.d)*q.n.s-Math.abs(p.d)*p.n.s);
 const linked=rel.filter(x=>x.n.tg.includes(r.k)),top=(linked.length?linked:rel).slice(0,3);
 const drv=[["le sentiment politique",E.pol],["l'analyse macro mondiale",E.macro],["la chaîne d'approvisionnement",E.sup]].sort((p,q)=>q[1]-p[1]);
 const h=E.hz[0],dir=h.dir>0?"orientée à la hausse":h.dir<0?"orientée à la baisse":"neutre";
 const ctxt={0:`Barrières commerciales estimées à ${c.trade}/100 en ${c.n}.`,1:`Inflation à ${c.infl} % en ${c.n}.`,2:`Taux directeur à ${c.rate} % en ${c.n}.`,3:`Tension électorale estimée à ${c.elec}/100 en ${c.n}.`}[S.r];
 return`<div style="margin-top:12px;padding:12px;border:1px solid var(--bd);border-radius:12px;background:rgba(0,0,0,.28);color:var(--tx);font-size:12.5px;line-height:1.55">
 <div style="font-weight:700;margin-bottom:6px">Pourquoi ${a.n.split(" ")[0]} · ${r.k} <span class="${k}">exposition ${lvl} (${v}/100)</span></div>
 <div>${PROF[S.a][S.r]}</div>
 <div class="mu" style="margin-top:4px">${ctxt}</div>
 <div style="margin-top:8px"><b>Événements qui influencent ${S.a} en ce moment :</b></div>
 ${top.length?top.map(x=>`<div style="margin-top:3px"><span class="${x.d>0?"up":"dn"}">${x.d>0?"▲ +":"▼ "}${x.d} pts</span> ${x.n.h}${x.n.t<=4?' <span class="tag p" style="margin:0 0 0 4px">⚡ nouveau</span>':""}</div>`).join(""):'<div class="mu" style="margin-top:3px">Aucun signal actif à ce niveau de gravité.</div>'}
 <div style="margin-top:8px">Verdict court terme : tendance <b class="${col(h.sc)}">${dir}</b> (confiance ${h.conf} %). Moteur dominant : ${drv[0][0]} (${Math.round(drv[0][1])}). Point faible : ${drv[2][0]} (${Math.round(drv[2][1])}).</div></div>`}
function renderStream(){const a=ASSETS[S.a],list=S.feed.filter(n=>n.s>=Math.max(1,S.sev));$("sc").innerHTML=`<span><span class="live"></span>${list.length} signaux</span>`;
 $("st").innerHTML=list.map(n=>{const d=n.i[a.sec],k=d>1?"p":d<-1?"n":"z";const sevc=["","var(--up)","var(--ne)","var(--dn)"][n.s];
  return`<div class="nw" style="border-color:${sevc}"><div style="font-weight:500">${n.h}</div><div class="mu" style="font-size:11px">${COUNTRIES[n.c].n} · il y a ${ago(n.t)} · gravité ${"●".repeat(n.s)}</div><span class="tag ${k}">${S.a} ${d>0?"+":""}${d} pts</span>${n.tg.map(t=>`<span class="tag z">${t}</span>`).join("")}</div>`}).join("")||'<div class="mu">Aucun événement à ce niveau de gravité.</div>'}
// ===== 3D =====
const cv=$("cv"),ctx=cv.getContext("2d");
function draw3d(){
 const dpr=devicePixelRatio||1,w=cv.clientWidth,h=360;if(!w){requestAnimationFrame(draw3d);return}if(cv.width!==w*dpr){cv.width=w*dpr;cv.height=h*dpr}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,"#0b0b10");g.addColorStop(1,"#06060a");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 const a=ASSETS[S.a],E=engine(),N=20,sc=Math.min(w/3.1,h/2.1),cy=Math.cos(S.yaw),sy=Math.sin(S.yaw),cp=Math.cos(S.pitch),sp=Math.sin(S.pitch);
 const P=(x,y,z)=>{const xr=x*cy-y*sy,yr=x*sy+y*cy;return[w/2+xr*sc,h*.56+(yr*sp-z*cp*1.1)*sc,yr*cp+z*sp]};
 const f=(x,y)=>(a.exp.pol*x+a.exp.macro*y+.45*x*y*(a.g>.5?1:-1))*.5+.1*Math.sin(3*x+S.t)*Math.cos(3*y-S.t*.7);
 const quads=[];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x0=i/N*2-1,x1=(i+1)/N*2-1,y0=j/N*2-1,y1=(j+1)/N*2-1;
  const pts=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>P(x,y,f(x,y)));
  const z=f((x0+x1)/2,(y0+y1)/2);quads.push({pts,z,d:pts.reduce((s,p)=>s+p[2],0)})}
 quads.sort((p,q)=>p.d-q.d);
 for(const q of quads){const t=cl((q.z+.7)/1.4,0,1),r=Math.round(255*(1-t)),gg=Math.round(60+182*t),b=Math.round(86+74*t);
  ctx.beginPath();q.pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
  ctx.fillStyle=`rgba(${r},${gg},${b},.2)`;ctx.fill();ctx.strokeStyle=`rgba(${r},${gg},${b},.55)`;ctx.lineWidth=.6;ctx.stroke()}
 // axes
 ctx.font="11px system-ui";ctx.fillStyle="#71717a";
 [["Politique →",1.05,-1.05],["PIB →",-1.05,1.05]].forEach(([l,x,y])=>{const p=P(x,y,-.7);ctx.fillText(l,p[0]-20,p[1])});
 // marker
 const X=(E.pol-50)/50,Y=(E.macro-50)/50,Z=f(X,Y),m=P(X,Y,Z),b=P(X,Y,-.7),top=P(X,Y,Z+.25);
 ctx.strokeStyle="rgba(34,211,238,.6)";ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(m[0],m[1]);ctx.stroke();ctx.setLineDash([]);
 const k=col(E.health)==="up"?"#10f2a0":col(E.health)==="dn"?"#ff2e56":"#f5c542";
 ctx.shadowColor=k;ctx.shadowBlur=22;ctx.fillStyle=k;ctx.beginPath();ctx.arc(m[0],m[1],6+Math.sin(S.t*4)*1.5,0,7);ctx.fill();ctx.shadowBlur=0;
 ctx.fillStyle="#e4e4e7";ctx.font="bold 12px system-ui";ctx.fillText(`${S.a} · Pol ${Math.round(E.pol)} / PIB ${Math.round(E.macro)}`,top[0]-50,top[1]-6);
 if(!S.drag)S.yaw+=.003;S.t+=.012;requestAnimationFrame(draw3d);
}
// ===== EVENTS =====
$("ctry").innerHTML=Object.entries(COUNTRIES).map(([k,c])=>`<option value="${k}">${c.n}</option>`).join("");
$("sev").innerHTML=SEVN.map((s,i)=>`<button data-s="${i}" class="${i?"":"on"}">${s}</button>`).join("");
$("ctry").onchange=e=>{S.c=e.target.value;render()};
$("q").oninput=renderAssets;
$("assets").onclick=e=>{const d=e.target.closest("[data-k]");if(d){S.a=d.dataset.k;render()}};
$("rk").onclick=e=>{const d=e.target.closest("[data-r]");if(d){S.r=+d.dataset.r;render()}};
$("sev").onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;S.sev=+b.dataset.s;document.querySelectorAll("#sev button").forEach(x=>x.classList.toggle("on",x===b));render()};
let lx=0,ly=0;
cv.onpointerdown=e=>{S.drag=true;lx=e.clientX;ly=e.clientY;cv.setPointerCapture(e.pointerId);cv.style.cursor="grabbing"};
cv.onpointermove=e=>{if(!S.drag)return;S.yaw+=(e.clientX-lx)*.01;S.pitch=cl(S.pitch+(e.clientY-ly)*.006,.25,1.45);lx=e.clientX;ly=e.clientY};
cv.onpointerup=()=>{S.drag=false;cv.style.cursor="grab"};
// live stream + ticking prices
setInterval(()=>{S.feed.forEach(n=>n.t+=4);if(!(window.LIVE&&LIVE.on)){const fresh=POOL.filter(x=>!S.feed.some(f=>f.h===x.h)),src=fresh.length?fresh:POOL,n=src[Math.floor(Math.random()*src.length)];
 S.feed=S.feed.filter(f=>f.h!==n.h);S.feed.unshift({...n,t:1});S.feed.length=Math.min(S.feed.length,8);}
 render()},5000);
// ===== FX : GSAP + Lenis + effets inspirés de React Bits =====
const FX=(()=>{
 const ok=!!(window.gsap&&window.Lenis&&window.ScrollTrigger)&&!matchMedia("(prefers-reduced-motion:reduce)").matches;
 let key="",pv=null,rk="",lh="";
 const $$=s=>document.querySelectorAll(s);
 const num=(el,f,t,fmt,d)=>{if(!el)return;const o={v:f};gsap.to(o,{v:t,duration:d||1,ease:"power3.out",onUpdate:()=>{el.textContent=fmt(o.v)}})};
 const scramble=el=>{const t=el.textContent,ch="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&",o={p:0};gsap.to(o,{p:1,duration:.9,ease:"none",onUpdate:()=>{const n=Math.floor(o.p*t.length);el.textContent=t.slice(0,n)+t.slice(n).replace(/[^\s·.]/g,()=>ch[Math.random()*ch.length|0])}})};
 const split=el=>{el.innerHTML=el.textContent.split(" ").map(w=>`<span style="display:inline-block">${w}&nbsp;</span>`).join("");return el.children};
 function after(){
  if(!ok)return;
  const a=ASSETS[S.a],k=S.a+S.c+S.sev,ctx=k!==key;key=k;
  num($("px"),pv===null?a.px*.96:pv,a.px,v=>a.cur+v.toFixed(2),.8);pv=a.px;
  if(ctx){
   scramble($("nm"));
   $$("svg path[stroke-dasharray]").forEach(p=>gsap.from(p,{attr:{"stroke-dasharray":"0 999"},duration:1.2,ease:"power3.out"}));
   $$("#health text[font-weight='700'],#mods text[font-weight='700'],#rk text[font-weight='700']").forEach(t=>num(t,0,+t.textContent,v=>Math.round(v),1.1));
   gsap.from(".arr",{scale:.3,opacity:0,stagger:.12,duration:.7,ease:"back.out(2.2)"});
   const gs=$$("#v-dashboard .grid>.g");if(gs.length)gsap.fromTo(gs,{opacity:.35,y:12},{opacity:1,y:0,duration:.6,stagger:.07,ease:"power3.out",clearProps:"transform"});
  }
  const w=$("rkd"),h=w.textContent.replace("⚡ nouveau","");
  if(h!==rk){const first=rk==="";rk=h;const p=w.querySelector("div>div:nth-child(2)");
   if(p&&!first){gsap.from(split(p),{opacity:0,y:8,stagger:.015,duration:.4,ease:"power2.out"});
    gsap.fromTo("#rkd>div",{boxShadow:"0 0 0 1px rgba(34,211,238,.9),0 0 24px rgba(34,211,238,.35)"},{boxShadow:"0 0 0 1px rgba(34,211,238,0),0 0 0 rgba(34,211,238,0)",duration:1.5,ease:"power2.out"});
    gsap.from("#rkd>div>div:nth-child(n+4)",{opacity:0,x:-12,stagger:.08,duration:.45})}}
  const top=S.feed[0],f=$("st").firstElementChild;
  if(top&&top.h!==lh&&top.t<=4){lh=top.h;if(f&&f.textContent.includes(top.h))gsap.fromTo(f,{backgroundColor:"rgba(34,211,238,.3)",x:-24,opacity:0},{backgroundColor:"rgba(0,0,0,.25)",x:0,opacity:1,duration:1.4,ease:"power3.out"})}
 }
 function init(){
  document.body.insertAdjacentHTML("afterbegin",'<div class="aur"><i></i><i></i><i></i></div><div class="fxbar" id="fxbar"></div>');
  document.addEventListener("pointermove",e=>{const g=e.target.closest&&e.target.closest(".g");if(g){const r=g.getBoundingClientRect();g.style.setProperty("--mx",e.clientX-r.left+"px");g.style.setProperty("--my",e.clientY-r.top+"px")}});
  if(!ok)return;
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({lerp:.09,allowNestedScroll:true,autoRaf:false});window.__lenis=lenis;
  lenis.on("scroll",e=>{ScrollTrigger.update();gsap.set("#fxbar",{scaleX:e.progress||0})});
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
  gsap.to(".aur i",{x:"random(-120,120)",y:"random(-80,80)",duration:8,repeat:-1,yoyo:true,repeatRefresh:true,ease:"sine.inOut",stagger:1.5});
     }
 return{init,after}})();
const _render=render;render=function(){_render();FX.after()};
const PG={home:{a:0,r:1,h:0},dashboard:{a:.9,r:.85,h:.5},markets:{a:2.1,r:.9,h:1},news:{a:3.3,r:.9,h:.3},how:{a:4.4,r:.8,h:.8}};
// ===== HERO 3D (Three.js) =====
const HERO=(()=>{
 let ren,scene,cam,core,ref,fl,hero,cvs,vis=true,mx=0,my=0,sp=0,gp=0,bz=7.5,pg=PG.home;const rings=[],bubs=[];
 const fres=(c,a)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(c)},a:{value:a}},
  vertexShader:"varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;gl_Position=projectionMatrix*m;}",
  fragmentShader:"uniform vec3 c;uniform float a;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);gl_FragColor=vec4(c*(.15+f*1.6),(.12+f)*a);}"});
 const mkCore=a=>{const g=new THREE.Group();
  g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,2),fres(0x10f2a0,a)));
  g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,1),new THREE.MeshBasicMaterial({color:0x22d3ee,wireframe:true,transparent:true,opacity:.35*a})));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(.45,24,24),new THREE.MeshBasicMaterial({color:0x10f2a0,transparent:true,opacity:.9*a})));return g};
 function build(){
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(48,1,.1,100);cam.position.set(0,1.1,bz);
  core=mkCore(1);core.position.y=.4;scene.add(core);
  ref=mkCore(.3);ref.scale.y=-1;ref.position.y=-4.8;scene.add(ref);
  [[0x10f2a0,2.5,.6,0,.22],[0x22d3ee,2.9,1.1,.5,-.17],[0xff2e56,3.3,.3,1,.13]].forEach(([c,r,rx,ry,s])=>{
   const h=new THREE.Group(),g=new THREE.Group();h.rotation.set(rx,ry,0);h.position.y=.4;
   g.add(new THREE.Mesh(new THREE.TorusGeometry(r,.012,8,200),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.7})));
   const o=new THREE.Mesh(new THREE.SphereGeometry(.1,16,16),new THREE.MeshBasicMaterial({color:c}));o.position.x=r;g.add(o);h.add(g);scene.add(h);rings.push({g,s})});
  [[-4.2,.6,-1,.7],[4.4,1.4,-2,.55],[-2.8,-1,2,.3],[3.2,-.8,1.5,.25],[-5.5,2.2,-4,.9],[5.8,-.2,-3,.6],[1.2,2.6,-1.5,.2]].forEach(([x,y,z,r],i)=>{
   const m=new THREE.Mesh(new THREE.SphereGeometry(r,32,32),fres(i%3===2?0x10f2a0:0x22d3ee,.9));m.position.set(x,y,z);m.userData={y,i};scene.add(m);bubs.push(m)});
  fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60,120,120),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},
   vertexShader:"uniform float t;varying vec3 vp;void main(){vec3 p=position;p.z+=sin(p.x*.5+t)*.3+cos(p.y*.45+t*.8)*.3;vp=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",
   fragmentShader:"varying vec3 vp;void main(){vec2 g=abs(fract(vp.xy*.5)-.5);float l=smoothstep(.45,.5,max(g.x,g.y));float d=clamp(length(vp.xy)/28.,0.,1.);float f=1.-d;vec3 c=mix(vec3(.06,.95,.63),vec3(1.,.18,.34),smoothstep(.35,.95,d));gl_FragColor=vec4(c*(.25+l*1.4)*f,(.06+l*.85)*f);}"}));
  fl.rotation.x=-Math.PI/2;fl.position.y=-2.2;scene.add(fl);
  const N=600,a=new Float32Array(N*3);for(let i=0;i<N;i++){a[i*3]=(Math.random()-.5)*30;a[i*3+1]=Math.random()*8-1.5;a[i*3+2]=(Math.random()-.5)*30}
  const pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(a,3));
  scene.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0x22d3ee,size:.045,transparent:true,opacity:.7,depthWrite:false,blending:THREE.AdditiveBlending})))}
 function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();bz=w/h<1?11:7.5}
 function draw(t,dt){
  core.rotation.y=t*.25;core.rotation.x=Math.sin(t*.3)*.15;core.scale.setScalar(1+Math.sin(t*2)*.025);ref.rotation.y=core.rotation.y;
  rings.forEach(r=>{r.g.rotation.z+=r.s*dt});
  bubs.forEach(b=>{b.position.y=b.userData.y+Math.sin(t*.8+b.userData.i*1.7)*.25});
  fl.material.uniforms.t.value=t;
  const R=(bz-sp*3.2)*pg.r,ang=pg.a+gp*Math.PI*.8+mx*.25,tx=Math.sin(ang)*R,tz=Math.cos(ang)*R,ty=1.1+my*.5+pg.h-sp*.8+gp*.8;
  cam.position.x+=(tx-cam.position.x)*.05;cam.position.y+=(ty-cam.position.y)*.05;cam.position.z+=(tz-cam.position.z)*.05;
  cam.lookAt(0,.4,0);ren.render(scene,cam)}
 function init(){
  hero=document.getElementById("hero");cvs=document.getElementById("c3");
  
  document.getElementById("go").onclick=()=>{location.hash="dashboard"};document.getElementById("go2").onclick=()=>{location.hash="markets"};
  document.querySelectorAll(".main .g").forEach(el=>{const k=el.classList.contains("full")?2.5:6;el.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const r=el.getBoundingClientRect();el.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*k+"deg");el.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*k+"deg")});el.addEventListener("pointerleave",()=>{el.style.setProperty("--rx","0deg");el.style.setProperty("--ry","0deg")})});
  try{if(!window.THREE)throw 0;build()}catch(e){hero.classList.add("nogl");return}
  try{ren=new THREE.WebGLRenderer({canvas:cvs,antialias:true,alpha:true});ren.setClearColor(0x000000,0);ren.setPixelRatio(Math.min(devicePixelRatio||1,2))}catch(e){hero.classList.add("nogl");return}
  document.body.classList.add("gl");size();addEventListener("resize",size);
  addEventListener("pointermove",e=>{mx=e.clientX/innerWidth*2-1;my=-(e.clientY/innerHeight*2-1)});
  const txt=hero.querySelector(".h3t");
  addEventListener("scroll",()=>{sp=Math.min(1,Math.max(0,scrollY/innerHeight));gp=Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)));cvs.style.opacity=1-.5*sp;txt.style.opacity=Math.max(0,1-sp*1.5);txt.style.transform="translateY("+(-sp*70)+"px)"},{passive:true});
    if(window.gsap&&!matchMedia("(prefers-reduced-motion:reduce)").matches)gsap.fromTo(".h3t .kick,.h3t h2,.h3t p,.h3t .btnrow",{opacity:0,y:40},{opacity:1,y:0,duration:1,stagger:.12,delay:.2,ease:"power3.out"});
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){draw(0,0);return}
  const clock=new THREE.Clock();(function loop(){requestAnimationFrame(loop);const dt=clock.getDelta();if(vis)draw(clock.elapsedTime,dt)})()}
 return{init,setPage:n=>{pg=PG[n]||PG.home},dbg:()=>scene?scene.children.length:0}})();
// ===== PAGES : router, trading, news =====
const ROUTES=Object.keys(PG),ROUTE={cur:"home"};
const M={tf:0,mode:"2d",hover:-1,yaw:.5,pitch:.6,drag:false,lx:0,ly:0,key:"",bars:[]};
const TFS=[["1J",78,"5 min"],["1S",70,"1 h"],["1M",90,"1 j"],["1A",120,"1 sem"]];
const OB={b:[],a:[]},N={c:"all",s:0,sel:null,evs:[],selE:null,hov:null,yaw:-1.7,pitch:.45,ty:null,tp:0,hold:0,drag:false,moved:0,lx:0,ly:0,rings:[],last:null},HM=[["Tech",1.4],["Semi-cond.",2.1],["Auto",-1.8],["Luxe",-.6],["Énergie",.7],["Banques",.3],["Santé",-.2],["Défense",1.1]];
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const ago=t=>t<60?t+" s":t<3600?Math.round(t/60)+" min":Math.round(t/3600)+" h";
const fmt=v=>v>=1000?v.toFixed(0):v.toFixed(2);
const sma=(B,i,n)=>{if(i<n-1)return null;let t=0;for(let k=i-n+1;k<=i;k++)t+=B[k].c;return t/n};
function rsiArr(B,n=14){const r=[];let g=0,l=0;for(let i=0;i<B.length;i++){if(i===0){r.push(null);continue}const d=B[i].c-B[i-1].c;if(i<=n){g+=Math.max(d,0);l+=Math.max(-d,0);if(i<n){r.push(null);continue}g/=n;l/=n}else{g=(g*(n-1)+Math.max(d,0))/n;l=(l*(n-1)+Math.max(-d,0))/n}r.push(l===0?100:100-100/(1+g/l))}return r}
function genBars(){const a=ASSETS[S.a],n=TFS[M.tf][1],r=rng(a.seed*131+M.tf*17+7),b=[];let p=100;
 for(let i=0;i<n;i++){const o=p,v=a.vol*[.05,.09,.18,.34][M.tf],d=(r()-.48)*v*50;p=Math.max(10,o*(1+d/100));const c=p,hh=Math.max(o,c)*(1+r()*v*.003),l=Math.min(o,c)*(1-r()*v*.003);b.push({o,h:hh,l,c,v:Math.round(40+r()*100*(1+Math.abs(d)))})}
 const k=a.px/b[n-1].c;b.forEach(x=>{x.o*=k;x.h*=k;x.l*=k;x.c*=k});M.bars=b}
function draw2d(ctx,w,h){
 const B=M.bars,n=B.length,P={l:10,r:66,t:12,b:20},gap=12,us=h-P.t-P.b-gap*2,mH=us*.6,vH=us*.15,rH=us*.25,y1=P.t+mH+gap,y2=y1+vH+gap,bw=(w-P.l-P.r)/n;
 let hi=-1e9,lo=1e9,mv=0;B.forEach(x=>{hi=Math.max(hi,x.h);lo=Math.min(lo,x.l);mv=Math.max(mv,x.v)});const pd=(hi-lo)*.06||1;hi+=pd;lo-=pd;
 const yP=v=>P.t+(hi-v)/(hi-lo)*mH,xC=i=>P.l+i*bw+bw/2;ctx.font="11px system-ui";ctx.lineWidth=1;
 for(let k=0;k<=5;k++){const v=lo+(hi-lo)*k/5,y=yP(v);ctx.strokeStyle="rgba(255,255,255,.06)";ctx.beginPath();ctx.moveTo(P.l,y);ctx.lineTo(w-P.r,y);ctx.stroke();ctx.fillStyle="#71717a";ctx.fillText(fmt(v),w-P.r+6,y+4)}
 B.forEach((x,i)=>{const c=x.c>=x.o?"#10f2a0":"#ff2e56",cx=xC(i);ctx.strokeStyle=c;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(cx,yP(x.h));ctx.lineTo(cx,yP(x.l));ctx.stroke();
  ctx.fillRect(cx-bw*.31,yP(Math.max(x.o,x.c)),bw*.62,Math.max(1,Math.abs(yP(x.o)-yP(x.c))));ctx.globalAlpha=.45;ctx.fillRect(cx-bw*.31,y1+vH*(1-x.v/mv),bw*.62,vH*x.v/mv);ctx.globalAlpha=1});
 [[20,"#22d3ee"],[50,"#f5c542"]].forEach(([p,c])=>{ctx.strokeStyle=c;ctx.lineWidth=1.5;ctx.beginPath();let st=false;B.forEach((_,i)=>{const m=sma(B,i,p);if(m==null)return;st?ctx.lineTo(xC(i),yP(m)):ctx.moveTo(xC(i),yP(m));st=true});ctx.stroke()});
 const R=rsiArr(B),yR=v=>y2+rH*(1-v/100);ctx.lineWidth=1;ctx.strokeStyle="rgba(255,255,255,.1)";
 [30,70].forEach(v=>{ctx.beginPath();ctx.moveTo(P.l,yR(v));ctx.lineTo(w-P.r,yR(v));ctx.stroke();ctx.fillStyle="#52525b";ctx.fillText(String(v),w-P.r+6,yR(v)+4)});
 ctx.strokeStyle="#a78bfa";ctx.lineWidth=1.5;ctx.beginPath();let st2=false;R.forEach((v,i)=>{if(v==null)return;st2?ctx.lineTo(xC(i),yR(v)):ctx.moveTo(xC(i),yR(v));st2=true});ctx.stroke();
 const L=B[n-1],lc=L.c>=L.o?"#10f2a0":"#ff2e56",ly=yP(L.c);ctx.setLineDash([4,4]);ctx.lineWidth=1;ctx.strokeStyle=lc;ctx.beginPath();ctx.moveTo(P.l,ly);ctx.lineTo(w-P.r,ly);ctx.stroke();ctx.setLineDash([]);
 ctx.fillStyle=lc;ctx.fillRect(w-P.r,ly-9,P.r-2,18);ctx.fillStyle="#000";ctx.fillText(fmt(L.c),w-P.r+5,ly+4);
 ctx.fillStyle="#22d3ee";ctx.fillText("MA20",P.l+2,P.t+10);ctx.fillStyle="#f5c542";ctx.fillText("MA50",P.l+40,P.t+10);ctx.fillStyle="#71717a";ctx.fillText("Volume",P.l+2,y1+11);ctx.fillText("RSI 14",P.l+2,y2+11);ctx.fillText(TFS[M.tf][2]+" / bougie",w-P.r-90,h-5);
 if(M.hover>=0&&M.hover<n){const x=B[M.hover],cx=xC(M.hover);ctx.strokeStyle="rgba(255,255,255,.35)";ctx.setLineDash([3,3]);ctx.beginPath();ctx.moveTo(cx,P.t);ctx.lineTo(cx,h-P.b);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#e4e4e7";ctx.fillText("O "+fmt(x.o)+"   H "+fmt(x.h)+"   L "+fmt(x.l)+"   C "+fmt(x.c)+"   Vol "+x.v+"k",P.l+90,P.t+10)}}
function drawC3(ctx,w,h){
 const B=M.bars,n=B.length;let hi=-1e9,lo=1e9;B.forEach(x=>{hi=Math.max(hi,x.h);lo=Math.min(lo,x.l)});
 const cy=Math.cos(M.yaw),sy=Math.sin(M.yaw),cp=Math.cos(M.pitch),sp=Math.sin(M.pitch),S2=Math.min(w/3.4,h/1.7);
 const Pj=(X,Y,Z)=>{const x1=X*cy-Z*sy,z1=X*sy+Z*cy,y2=Y*cp-z1*sp,z2=Y*sp+z1*cp,k=1/(1-z2*.1);return[w/2+x1*S2*k,h*.58-y2*S2*k,z2]};
 const Y=v=>(v-lo)/(hi-lo||1)*1.2-.3;ctx.lineWidth=1;ctx.strokeStyle="rgba(16,242,160,.18)";
 const ln=(a,b)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()};
 for(let i=0;i<=10;i++){const t=i/10*3-1.5;ln(Pj(t,-.3,-.5),Pj(t,-.3,.5))}for(let j=0;j<=4;j++){const z=j/4-.5;ln(Pj(-1.5,-.3,z),Pj(1.5,-.3,z))}
 const F=[],bw=3/n*.34,bd=.09;
 B.forEach((x,i)=>{const X=(i/n-.5)*3,c=x.c>=x.o?[16,242,160]:[255,46,86],y0=Y(Math.min(x.o,x.c)),y1=Math.max(Y(Math.max(x.o,x.c)),y0+.012);
  const V=[[X-bw,y0,-bd],[X+bw,y0,-bd],[X+bw,y0,bd],[X-bw,y0,bd],[X-bw,y1,-bd],[X+bw,y1,-bd],[X+bw,y1,bd],[X-bw,y1,bd]].map(v=>Pj(v[0],v[1],v[2]));
  [[0,1,2,3,.4],[4,5,6,7,1],[0,1,5,4,.8],[1,2,6,5,.6],[2,3,7,6,.8],[3,0,4,7,.6]].forEach(f=>{const q=[V[f[0]],V[f[1]],V[f[2]],V[f[3]]];F.push({q,d:(q[0][2]+q[1][2]+q[2][2]+q[3][2])/4,c,s:f[4]})});
  const wa=Pj(X,Y(x.l),0),wb=Pj(X,Y(x.h),0);F.push({w:[wa,wb],d:(wa[2]+wb[2])/2,c,s:1})});
 F.sort((p,q)=>p.d-q.d);
 F.forEach(f=>{const c=f.c.join(",");if(f.w){ctx.strokeStyle="rgba("+c+",.9)";ln(f.w[0],f.w[1]);return}
  ctx.beginPath();ctx.moveTo(f.q[0][0],f.q[0][1]);for(let k=1;k<4;k++)ctx.lineTo(f.q[k][0],f.q[k][1]);ctx.closePath();ctx.fillStyle="rgba("+c+","+(.18+.5*f.s)+")";ctx.fill();ctx.strokeStyle="rgba("+c+",.75)";ctx.stroke()});
 ctx.strokeStyle="#22d3ee";ctx.lineWidth=2;ctx.beginPath();let st=false;B.forEach((_,i)=>{const m=sma(B,i,20);if(m==null)return;const p=Pj((i/n-.5)*3,Y(m),0);st?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);st=true});ctx.stroke();
 ctx.fillStyle="#71717a";ctx.font="12px system-ui";ctx.fillText(S.a+" · bougies 3D · MA20 en cyan · glissez pour pivoter",14,22)}
function genOB(){const a=ASSETS[S.a],r=rng(a.seed*977+Math.floor(Date.now()/1200));OB.b=[];OB.a=[];let cb=0,ca=0;for(let i=0;i<40;i++){cb+=20+r()*100*(1+i/20);ca+=20+r()*100*(1+i/20);OB.b.push([a.px*(1-.0004*(i+1)),cb]);OB.a.push([a.px*(1+.0004*(i+1)),ca])}}
function drawOB(){const c=$("obc"),dpr=devicePixelRatio||1,w=c.clientWidth,h=200;if(!w)return;c.width=Math.round(w*dpr);c.height=h*dpr;const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);
 const mx=Math.max(OB.b[39][1],OB.a[39][1]),area=(arr,col,dir)=>{x.beginPath();x.moveTo(w/2,h);arr.forEach((p,i)=>{x.lineTo(w/2+dir*(i+1)/40*(w/2-4),h-p[1]/mx*(h-16))});x.lineTo(w/2+dir*(w/2-4),h);x.closePath();x.fillStyle=col+"33";x.fill();x.strokeStyle=col;x.lineWidth=1.5;x.stroke()};
 area(OB.b,"#10f2a0",-1);area(OB.a,"#ff2e56",1);x.fillStyle="#71717a";x.font="11px system-ui";x.fillText("Achats",8,14);x.fillText("Ventes",w-46,14);x.fillStyle="#e4e4e7";x.fillText(fmt(ASSETS[S.a].px),w/2-18,h-4)}
function spark(k){const a=ASSETS[k],r=rng(a.seed*53+3);let v=100;const p=[];for(let i=0;i<24;i++){v+=(r()-.47)*a.vol*9;p.push(v)}const mn=Math.min(...p),mx=Math.max(...p);
 return'<svg width="64" height="22" viewBox="0 0 64 22"><polyline fill="none" stroke="'+(p[23]>=p[0]?"#10f2a0":"#ff2e56")+'" stroke-width="1.6" points="'+p.map((y,i)=>(i*2.78)+","+(20-(y-mn)/(mx-mn||1)*18)).join(" ")+'"/></svg>'}
function renderWL(){$("wl").innerHTML="<thead><tr><th>ACTIF</th><th>PRIX</th><th>VAR.</th><th></th><th>SIGNAL</th></tr></thead><tbody>"+Object.keys(ASSETS).map(k=>{const a=ASSETS[k],keep=S.a;S.a=k;const d=engine().hz[0].dir;S.a=keep;
  return'<tr class="'+(k===S.a?"sel":"")+'" data-k="'+k+'"><td><b>'+k+'</b></td><td>'+a.cur+a.px.toFixed(2)+'</td><td class="'+(a.ch>=0?"up":"dn")+'">'+(a.ch>=0?"+":"")+a.ch+'%</td><td>'+spark(k)+'</td><td><span class="tag '+(d>0?"p":d<0?"n":"z")+'">'+(d>0?"ACHAT":d<0?"VENTE":"NEUTRE")+'</span></td></tr>'}).join("")+"</tbody>"}
function renderHM(){$("hm").innerHTML=HM.map(([n,v])=>{const al=(.14+Math.min(1,Math.abs(v)/3)*.5).toFixed(2);return'<div class="tile" style="background:rgba('+(v>=0?"16,242,160":"255,46,86")+","+al+')">'+n+"<small>"+(v>=0?"+":"")+v.toFixed(1)+"%</small></div>"}).join("")}
function mkHead(){const a=ASSETS[S.a];$("mk-title").innerHTML=a.n+' <span class="mu">'+S.a+'</span> &nbsp; '+a.cur+a.px.toFixed(2)+' <span class="'+(a.ch>=0?"up":"dn")+'" style="font-size:18px">'+(a.ch>=0?"▲":"▼")+" "+Math.abs(a.ch)+"%</span>";$("mk-a").value=S.a}
// ----- Actualités : globe 3D interactif -----
const LOC={US:[38,-97],CN:[35,103],EU:[50,10],JP:[36,138],IN:[21,78]},HOME={AAPL:[37.3,-122],TSLA:[30.2,-97.7],NVDA:[37.4,-121.9],MC:[48.8,2.3],TSM:[24.8,121]};
const LAND=[[[70,-165],[60,-140],[50,-128],[35,-120],[25,-110],[15,-95],[8,-80],[18,-88],[25,-97],[30,-85],[25,-80],[40,-70],[47,-60],[55,-60],[60,-75],[68,-90],[72,-110],[70,-140]],
[[12,-72],[8,-60],[-5,-35],[-23,-42],[-35,-55],[-55,-68],[-50,-75],[-30,-71],[-15,-76],[-5,-81],[5,-77]],
[[36,-9],[43,-9],[48,-5],[51,2],[58,5],[70,20],[70,30],[60,30],[55,25],[45,30],[40,25],[36,15],[38,0]],
[[35,-6],[37,10],[31,32],[12,43],[-2,42],[-15,40],[-26,33],[-35,20],[-30,16],[-17,12],[4,9],[5,-8],[14,-17],[27,-13]],
[[41,28],[45,40],[55,60],[70,70],[75,100],[72,140],[65,170],[55,160],[45,140],[35,130],[30,122],[22,114],[10,108],[1,104],[8,98],[16,95],[21,90],[10,80],[8,77],[20,72],[25,62],[27,56],[22,59],[13,45],[28,34],[37,36]],
[[-11,132],[-12,142],[-25,153],[-38,147],[-35,137],[-32,115],[-22,114],[-14,126]],[[45,142],[35,140],[31,131],[34,131],[40,140]]];
let DOTS=null;
const v3=(la,lo)=>{const p=la*Math.PI/180,l=lo*Math.PI/180;return[Math.cos(p)*Math.sin(l),Math.sin(p),Math.cos(p)*Math.cos(l)]};
function initDots(){DOTS=[];const inP=(la,lo,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const yi=poly[i][0],xi=poly[i][1],yj=poly[j][0],xj=poly[j][1];if((yi>la)!==(yj>la)&&lo<(xj-xi)*(la-yi)/(yj-yi)+xi)c=!c}return c};
 for(let la=-58;la<=78;la+=3){const st=3/Math.max(.25,Math.cos(la*Math.PI/180));for(let lo=-170;lo<=180;lo+=st)if(LAND.some(p=>inP(la,lo,p)))DOTS.push(v3(la,lo))}}
function nwEvents(){const a=ASSETS[S.a];return S.feed.filter(n=>n.s>=Math.max(1,N.s)&&(N.c==="all"||n.c===N.c)).map(n=>{const h=[...n.h].reduce((s,ch)=>(s*31+ch.charCodeAt(0))|0,7),b=LOC[n.c];return{n,d:n.i[a.sec],lat:b[0]+(((h>>>0)%100)/100-.5)*14,lon:b[1]+(((h>>>7)%100)/100-.5)*18}})}
const ecol=d=>d>1?"16,242,160":d<-1?"255,46,86":"245,197,66";
function nwSelect(e){N.sel=e.n.h;N.ty=e.lon*Math.PI/180;N.tp=cl(e.lat*Math.PI/180,-1.1,1.1);N.hold=performance.now()+5000;renderNews();
 if(window.gsap&&!matchMedia("(prefers-reduced-motion:reduce)").matches)gsap.fromTo("#nw-d",{opacity:.2,rotationY:-22,transformPerspective:900},{opacity:1,rotationY:0,duration:.6,ease:"power3.out",clearProps:"transform,opacity"})}
function renderNews(){N.evs=nwEvents();const a=ASSETS[S.a],sel=N.evs.find(e=>e.n.h===N.sel)||N.evs[0],cv2=d=>"var(--"+(d>1?"up":d<-1?"dn":"ne")+")";$("nw-a").value=S.a;$("nw-n").textContent=N.evs.length+" signaux";
 $("nw-l").innerHTML=N.evs.map((e,i)=>'<div class="ev'+(e===sel?" on":"")+'" data-i="'+i+'"><i style="background:'+cv2(e.d)+'"></i><span>'+e.n.h+'</span><b class="'+(e.d>0?"up":e.d<0?"dn":"mu")+'">'+(e.d>0?"+":"")+e.d+"</b></div>").join("")||'<div class="mu">Aucun événement.</div>';
 if(sel){const n=sel.n,cat={sup:0,mac:0,pol:0};n.tg.forEach(t=>{if(/approvisionnement/i.test(t))cat.sup++;else if(/PIB|Inflation|Taux|Stimulus|Devises/i.test(t))cat.mac++;else cat.pol++});const tot=cat.sup+cat.mac+cat.pol||1,f=Math.abs(sel.d);
  const row=(l,k,c)=>{const v=f*cat[k]/tot;return'<div class="sp"><span>'+l+'</span><div><i style="width:'+Math.min(100,v*10)+'%;background:var(--'+c+')"></i></div><b>'+v.toFixed(1)+"</b></div>"};
  $("nw-d").innerHTML='<div class="kick" style="margin:0">'+COUNTRIES[n.c].n.toUpperCase()+" · GRAVITÉ "+"●".repeat(n.s)+'</div><div class="dh">'+n.h+'</div><div class="di" style="color:'+cv2(sel.d)+'">'+(sel.d>0?"+":"")+sel.d+' pts <span class="mu" style="font-size:14px;font-weight:500">sur '+S.a+"</span></div>"+row("Politique","pol","up")+row("Macro","mac","cy")+row("Chaîne d’appro.","sup","ne")+n.tg.map(t=>'<span class="tag z">'+t+"</span>").join("")+(n.url?'<div style="margin-top:8px"><a href="'+n.url+'" target="_blank" rel="noopener noreferrer" style="color:var(--cy)">Source : '+n.src+' ↗</a></div>':"")+'<div class="mu" style="font-size:12px;margin-top:8px">Effet '+(sel.d>0?"positif":sel.d<0?"négatif":"neutre")+" "+(f>=6?"fort":f>=3?"modéré":"léger")+" pour "+a.n+".</div>"}
 else $("nw-d").innerHTML='<div class="mu">Aucun événement.</div>';
 const secs=[["Tech","tech"],["Semi-cond.","semi"],["Auto","auto"],["Luxe","lux"]],v=secs.map(([,k])=>N.evs.reduce((t,e)=>t+e.n.i[k]*e.n.s*.5,0)),mx=Math.max(1,...v.map(Math.abs));
 $("nw-b").innerHTML=secs.map(([l],i)=>'<div class="ib"><span>'+l+'</span><div><i style="'+(v[i]>=0?"left:50%":"right:50%")+";width:"+Math.abs(v[i])/mx*50+"%;background:var(--"+(v[i]>=0?"up":"dn")+')"></i></div><b class="'+(v[i]>=0?"up":"dn")+'">'+(v[i]>=0?"+":"")+v[i].toFixed(1)+"</b></div>").join("")}
function drawGlobe(ctx,w,h,t){
 const R=Math.min(w*.42,h*.42),cx=w/2,cy=h/2,cw=Math.cos(N.yaw),sw=Math.sin(N.yaw),cp=Math.cos(N.pitch),sp=Math.sin(N.pitch);
 const pr=(v,k)=>{k=k||1;const x=v[0]*k,y=v[1]*k,z=v[2]*k,x1=x*cw-z*sw,z1=x*sw+z*cw;return[cx+x1*R,cy-(y*cp-z1*sp)*R,y*sp+z1*cp]};
 const gl=ctx.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.35);gl.addColorStop(0,"rgba(16,242,160,.22)");gl.addColorStop(1,"rgba(16,242,160,0)");ctx.fillStyle=gl;ctx.beginPath();ctx.arc(cx,cy,R*1.35,0,7);ctx.fill();
 const sg=ctx.createRadialGradient(cx-R*.35,cy-R*.35,R*.1,cx,cy,R);sg.addColorStop(0,"rgba(24,44,44,.95)");sg.addColorStop(1,"rgba(4,8,10,.97)");ctx.fillStyle=sg;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.fill();
 ctx.strokeStyle="rgba(34,211,238,.4)";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,cy,R,0,7);ctx.stroke();
 ctx.strokeStyle="rgba(255,255,255,.07)";ctx.lineWidth=1;
 const line=pts=>{let pen=false;ctx.beginPath();pts.forEach(v=>{const p=pr(v);if(p[2]>0){pen?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);pen=true}else pen=false});ctx.stroke()};
 for(let la=-60;la<=60;la+=30){const a=[];for(let lo=0;lo<=360;lo+=6)a.push(v3(la,lo));line(a)}
 for(let lo=0;lo<360;lo+=30){const a=[];for(let la=-85;la<=85;la+=5)a.push(v3(la,lo));line(a)}
 const bins=[[],[],[],[]];DOTS.forEach(v=>{const p=pr(v);if(p[2]>0)bins[Math.min(3,p[2]*4|0)].push(p)});
 bins.forEach((b,i)=>{ctx.fillStyle="rgba(16,242,160,"+(.12+i*.17)+")";b.forEach(p=>ctx.fillRect(p[0]-.8,p[1]-.8,1.7,1.7))});
 const sel=N.selE,home=HOME[S.a];
 if(sel){const A=v3(sel.lat,sel.lon),B=v3(home[0],home[1]),om=Math.acos(Math.min(1,Math.max(-1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])));
  if(om>.03){const sn=Math.sin(om),col=ecol(sel.d),pt=u=>{const s1=Math.sin((1-u)*om)/sn,s2=Math.sin(u*om)/sn,k=1+.3*Math.sin(Math.PI*u)*(om/Math.PI+.25);return pr([A[0]*s1+B[0]*s2,A[1]*s1+B[1]*s2,A[2]*s1+B[2]*s2],k)};
   ctx.strokeStyle="rgba("+col+",.9)";ctx.lineWidth=2;ctx.shadowColor="rgb("+col+")";ctx.shadowBlur=12;ctx.beginPath();let pen=false;for(let i=0;i<=48;i++){const p=pt(i/48);if(p[2]>-.05){pen?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);pen=true}else pen=false}ctx.stroke();ctx.shadowBlur=0;
   const q=pt((t*.4)%1);if(q[2]>-.05){ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(q[0],q[1],3.5,0,7);ctx.fill()}}}
 const hp=pr(v3(home[0],home[1]));if(hp[2]>0){ctx.strokeStyle="#fff";ctx.lineWidth=2;ctx.beginPath();ctx.arc(hp[0],hp[1],7,0,7);ctx.stroke();ctx.fillStyle="#fff";ctx.font="bold 11px system-ui";ctx.fillText(S.a+" · siège",hp[0]+11,hp[1]+4)}
 N.evs.forEach((e,i)=>{const u=v3(e.lat,e.lon),b=pr(u),isS=e===sel;e.vis=b[2]>0;if(!e.vis)return;const tp=pr(u,1.05+.025*Math.abs(e.d)),col=ecol(e.d);e.sx=tp[0];e.sy=tp[1];
  ctx.strokeStyle="rgba("+col+",.95)";ctx.lineWidth=isS?4:2.5;ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(tp[0],tp[1]);ctx.stroke();
  ctx.fillStyle="rgb("+col+")";ctx.shadowColor="rgb("+col+")";ctx.shadowBlur=14;ctx.beginPath();ctx.arc(tp[0],tp[1],(isS?6:4)+e.n.s,0,7);ctx.fill();ctx.shadowBlur=0;
  const ph=(t*.8+i*.37)%1;ctx.strokeStyle="rgba("+col+","+((1-ph)*.6).toFixed(2)+")";ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(b[0],b[1],4+ph*22,0,7);ctx.stroke();
  if(isS||e===N.hov){ctx.font="12px system-ui";const hh=e.n.hr||e.n.h,tx=hh.length>46?hh.slice(0,44)+"…":hh,m=ctx.measureText(tx),tw=m&&m.width?m.width:tx.length*6;ctx.fillStyle="rgba(9,9,11,.85)";ctx.fillRect(tp[0]+10,tp[1]-26,tw+14,22);ctx.fillStyle="#e4e4e7";ctx.fillText(tx,tp[0]+17,tp[1]-11)}});
 N.rings=N.rings.filter(r=>t-r.t<2.2);
 N.rings.forEach(r=>{const age=(t-r.t)/2.2,rho=age*.7,u=r.u,a0=Math.hypot(u[2],u[0])||1,a=[-u[2]/a0,0,u[0]/a0],b=[u[1]*a[2]-u[2]*a[1],u[2]*a[0]-u[0]*a[2],u[0]*a[1]-u[1]*a[0]],cr=Math.cos(rho),sr=Math.sin(rho);
  ctx.strokeStyle="rgba("+r.c+","+((1-age)*.9).toFixed(2)+")";ctx.lineWidth=3*(1-age)+1;ctx.beginPath();let pen=false;
  for(let k=0;k<=40;k++){const th=k/40*Math.PI*2,c1=Math.cos(th),s1=Math.sin(th),p=pr([u[0]*cr+(a[0]*c1+b[0]*s1)*sr,u[1]*cr+(a[1]*c1+b[1]*s1)*sr,u[2]*cr+(a[2]*c1+b[2]*s1)*sr]);if(p[2]>0){pen?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);pen=true}else pen=false}ctx.stroke()});
 ctx.fillStyle="#71717a";ctx.font="12px system-ui";ctx.fillText("Glissez pour tourner · cliquez une balise · la hauteur = l’impact sur "+S.a,14,h-14)}
function nwLoop(){requestAnimationFrame(nwLoop);if(ROUTE.cur!=="news")return;const c=$("nwg"),w=c.clientWidth;if(!w)return;if(!DOTS)initDots();
 const h=innerWidth<700?420:540,dpr=devicePixelRatio||1;if(c.width!==Math.round(w*dpr)||c.height!==h*dpr){c.width=Math.round(w*dpr);c.height=h*dpr}
 const x=c.getContext("2d"),t=performance.now()/1000;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);
 N.evs=nwEvents();N.selE=N.evs.find(e=>e.n.h===N.sel)||N.evs[0]||null;
 const top=N.evs[0];if(top){if(N.last&&top.n.h!==N.last&&top.n.t<=4){N.sel=top.n.h;N.selE=top;N.ty=top.lon*Math.PI/180;N.tp=cl(top.lat*Math.PI/180,-1.1,1.1);N.hold=performance.now()+5000;N.rings.push({u:v3(top.lat,top.lon),t,c:ecol(top.d)});renderNews()}N.last=top.n.h}
 if(N.ty!=null){let dy=N.ty-N.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));N.yaw+=dy*.07;N.pitch+=(N.tp-N.pitch)*.07;if(Math.abs(dy)<.01&&Math.abs(N.tp-N.pitch)<.01)N.ty=null}else if(!N.drag&&performance.now()>N.hold)N.yaw+=.0022;
 drawGlobe(x,w,h,t)}
function nwInit(){const c=$("nwg");$("nw-a").innerHTML=Object.keys(ASSETS).map(k=>'<option value="'+k+'">'+k+" · "+ASSETS[k].n+"</option>").join("");$("nw-a").onchange=e=>{S.a=e.target.value;render()};
 const hit=e=>{const r=c.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;let best=null,bd=18;N.evs.forEach(ev=>{if(!ev.vis)return;const d=Math.hypot(ev.sx-mx,ev.sy-my);if(d<bd){bd=d;best=ev}});return best};
 c.addEventListener("pointerdown",e=>{N.drag=true;N.moved=0;N.lx=e.clientX;N.ly=e.clientY;N.ty=null;try{c.setPointerCapture(e.pointerId)}catch(_){}});
 c.addEventListener("pointermove",e=>{if(N.drag){const dx=e.clientX-N.lx,dy=e.clientY-N.ly;N.moved+=Math.abs(dx)+Math.abs(dy);N.yaw+=dx*.008;N.pitch=cl(N.pitch+dy*.006,-1.2,1.2);N.lx=e.clientX;N.ly=e.clientY;return}N.hov=hit(e);c.style.cursor=N.hov?"pointer":"grab"});
 c.addEventListener("pointerup",e=>{N.drag=false;const b=hit(e);if(N.moved<5&&b)nwSelect(b)});c.addEventListener("pointerleave",()=>{N.hov=null});
 $("nw-l").onclick=e=>{const r=e.target.closest("[data-i]");if(r&&N.evs[+r.dataset.i])nwSelect(N.evs[+r.dataset.i])}}
function mkSync(){M.key="";genBars();genOB();mkHead();renderWL();renderHM();drawOB()}
function mkLoop(){requestAnimationFrame(mkLoop);if(ROUTE.cur!=="markets")return;const c=$("mkc"),w=c.clientWidth;if(!w)return;
 if(M.key!==S.a+M.tf){M.key=S.a+M.tf;genBars()}
 const h=innerWidth<700?380:480,dpr=devicePixelRatio||1;if(c.width!==Math.round(w*dpr)||c.height!==h*dpr){c.width=Math.round(w*dpr);c.height=h*dpr}
 const x=c.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(12,12,16,.9)");g.addColorStop(1,"rgba(6,6,10,.9)");x.fillStyle=g;x.fillRect(0,0,w,h);
 if(M.mode==="2d")draw2d(x,w,h);else{if(!M.drag)M.yaw+=.004;drawC3(x,w,h)}}
const PAGES=(()=>{
 function tick(){if(ROUTE.cur==="news")renderNews();if(ROUTE.cur==="markets"){mkHead();renderWL()}}
 function route(){let r=location.hash.slice(1);if(!ROUTES.includes(r))r="home";ROUTE.cur=r;
  document.querySelectorAll(".view").forEach(v=>{v.hidden=v.id!=="v-"+r});
  document.querySelectorAll("#nav .links a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+r));
  window.__lenis?window.__lenis.scrollTo(0,{immediate:true}):scrollTo(0,0);HERO.setPage(r);
  if(window.gsap&&!matchMedia("(prefers-reduced-motion:reduce)").matches)gsap.fromTo($("v-"+r),{opacity:0,y:40,rotationX:-8,transformPerspective:1200},{opacity:1,y:0,rotationX:0,duration:.8,ease:"power3.out",clearProps:"transform,opacity"});
  if(r==="markets")mkSync();if(r==="news")renderNews()}
 function init(){
  $("mk-a").innerHTML=Object.keys(ASSETS).map(k=>'<option value="'+k+'">'+k+" · "+ASSETS[k].n+"</option>").join("");
  $("mk-a").onchange=e=>{S.a=e.target.value;render();mkSync()};
  $("mk-tf").innerHTML=TFS.map((t,i)=>'<button data-t="'+i+'" class="'+(i?"":"on")+'">'+t[0]+"</button>").join("");
  $("mk-tf").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;M.tf=+b.dataset.t;document.querySelectorAll("#mk-tf button").forEach(x=>x.classList.toggle("on",x===b))};
  $("mk-mode").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;M.mode=b.dataset.m;$("mkc").style.cursor=M.mode==="2d"?"crosshair":"grab";document.querySelectorAll("#mk-mode button").forEach(x=>x.classList.toggle("on",x===b))};
  $("wl").onclick=e=>{const r=e.target.closest("[data-k]");if(r){S.a=r.dataset.k;render();mkSync()}};
  const c=$("mkc");
  c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();if(M.mode==="2d")M.hover=Math.floor((e.clientX-r.left-10)/((r.width-76)/M.bars.length));else if(M.drag){M.yaw+=(e.clientX-M.lx)*.01;M.pitch=cl(M.pitch+(e.clientY-M.ly)*.006,.1,1.4);M.lx=e.clientX;M.ly=e.clientY}});
  c.addEventListener("pointerleave",()=>{M.hover=-1});c.addEventListener("pointerdown",e=>{M.drag=true;M.lx=e.clientX;M.ly=e.clientY;try{c.setPointerCapture(e.pointerId)}catch(_){}});c.addEventListener("pointerup",()=>{M.drag=false});
  $("nw-c").innerHTML='<option value="all">Tous les pays</option>'+Object.entries(COUNTRIES).map(([k,v])=>'<option value="'+k+'">'+v.n+"</option>").join("");
  $("nw-c").onchange=e=>{N.c=e.target.value;renderNews()};
  $("nw-s").innerHTML=SEVN.map((t,i)=>'<button data-s="'+i+'" class="'+(i?"":"on")+'">'+t+"</button>").join("");
  $("nw-s").onclick=e=>{const b=e.target.closest("[data-s]");if(!b)return;N.s=+b.dataset.s;document.querySelectorAll("#nw-s button").forEach(x=>x.classList.toggle("on",x===b));renderNews()};
  let tc=null;document.addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const el=e.target.closest&&e.target.closest(".page .g,.tile");
   if(tc&&tc!==el){tc.style.setProperty("--rx","0deg");tc.style.setProperty("--ry","0deg")}tc=el;if(!el)return;
   const k=el.classList.contains("wide")?2:6,r=el.getBoundingClientRect();el.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*k+"deg");el.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*k+"deg")});
  const r0=render;render=function(){r0();tick()};
  setInterval(()=>{if(ROUTE.cur!=="markets")return;HM.forEach(h=>{h[1]=cl(h[1]+(Math.random()-.5)*.12,-3.5,3.5)});genOB();drawOB();mkHead();renderHM();renderWL()},1200);
  nwInit();addEventListener("hashchange",route);mkLoop();nwLoop();route()}
 return{init,tick}})();
seedFeed();render();draw3d();FX.init();HERO.init();PAGES.init();
