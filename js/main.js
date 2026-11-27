
const $=i=>document.getElementById(i),cs=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const txt=(x,s,a,b)=>{x.fillStyle=cs('--ink');x.font='600 15px system-ui,sans-serif';x.fillText(s,a,b)};
const GAMES=[
{id:'tetris',n:'Tetris',i:'🧱',d:`Incastra i blocchi e completa le righe.`,h:`← → muovi · ↑ ruota · ↓ scendi · Spazio lascia cadere`},
{id:'mario',n:'Super Mario',i:'🍄',d:`Platform a scorrimento: monete, nemici da saltare e bandiera finale.`,h:`← → muovi · Spazio salta sopra i nemici`},
{id:'keeper',n:'Goalkeeper simulator',i:'🧤',d:`Para i tiri sempre più veloci. Cinque gol e hai perso.`,h:`← → muovi il portiere · Invio riparte`},
{id:'hole',n:'hole.io',i:'🕳️',d:`Ingoia la città pezzo per pezzo: più cresci, più grandi sono gli oggetti che mangi. 60 secondi.`,h:`Muovi il mouse o il dito (o le frecce) · Invio riparte`},
{id:'payback',n:'Payback 2',i:'💥',d:`Arena di auto armate: sparali prima che ti speronino.`,h:`↑ ↓ acceleri · ← → sterzi · Spazio spara · Invio riparte`},
{id:'duo',n:'2v2.io',i:'🔫',d:`Stanza con codice: tu e un alleato contro due avversari. Vince chi arriva a 10.`,h:`Frecce muovi · mouse mira · clic o Spazio spara · Invio riparte`},
{id:'soccer',n:'Soccer multiplayer',i:'⚽',d:`Due giocatori sulla stessa tastiera. Vince chi segna 5 gol.`,h:`Giocatore 1: W A S D · Giocatore 2: frecce · Invio riparte`},
{id:'gate',n:'Gateway 2',i:'🚪',d:`Usa i portali, prendi la chiave e raggiungi l’uscita.`,h:`Frecce per muoverti · Invio ricomincia`},
{id:'mmo',n:'MMO',i:'🌍',d:`Un mondo con dodici giocatori: mangia sfere e chi è più piccolo di te.`,h:`Mouse o frecce per muoverti`},
{id:'gta',n:'Grand Theft India',i:'🛺',d:`Guida il risciò per la città e porta i passeggeri a destinazione.`,h:`↑ ↓ acceleri · ← → sterzi · segui i cerchi · Invio riparte`},
{id:'ski',n:'Grand Mountain',i:'🎿',d:`Scendi dalla montagna schivando gli alberi.`,h:`← → per sterzare · Invio riparte`}];
$('grid').innerHTML=GAMES.map((g,k)=>{const b=`<span class="ico">${g.i}</span><h2>${g.n}</h2><p>${g.d}</p><span class="tag">${g.id?'Gioca in '+(T3.includes(g.id)?'3D':'2D'):g.w}</span>`;
return g.id?`<button class="card" data-k="${k}">${b}</button>`:`<div class="card off">${b}</div>`}).join('');
let run=0,K={},kd=()=>{},stop;
addEventListener('keydown',e=>{K[e.code]=1;if(run){if(e.code.startsWith('Arrow')||e.code=='Space')e.preventDefault();kd(e)}});
addEventListener('keyup',e=>K[e.code]=0);
function loop(f){let id,l=performance.now();const s=t=>{f(Math.min(.05,(t-l)/1000));l=t;id=requestAnimationFrame(s)};id=requestAnimationFrame(s);return()=>cancelAnimationFrame(id)}
let cv=$('cv');const dlg=$('dlg'),G={},G3={},T3=['hole','gta','payback','ski'];const hud=t=>{$('hud').textContent=t};
$('grid').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const g=GAMES[b.dataset.k];$('gt').textContent=g.n;$('gh').textContent=g.h;hud('');const n=document.createElement('canvas');n.id='cv';cv.replaceWith(n);cv=n;dlg.showModal();run=1;stop=(G3[g.id]||G[g.id])(cv)};
$('cl').onclick=()=>dlg.close();
dlg.onclose=()=>{run=0;stop&&stop();K={};cv.onpointermove=null;kd=()=>{}};

