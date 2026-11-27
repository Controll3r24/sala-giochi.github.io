const C=['#d97757','#6a9bcc','#788c5d','#c46686','#bcae8a','#8f7ee0','#e0a458'];
const M=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]]];
G.tetris=c=>{const W=10,H=20,S=26,x=c.getContext('2d');c.width=W*S+110;c.height=H*S;
let b=[...Array(H)].map(_=>Array(W).fill(0)),p,sc=0,t=0,over=0;
const hit=(m,a,d)=>m.some((r,j)=>r.some((v,i)=>v&&(a+i<0||a+i>=W||d+j>=H||(b[d+j]&&b[d+j][a+i]))));
const nw=()=>{const i=Math.random()*7|0;p={m:M[i],c:i+1,x:3,y:0};if(hit(p.m,p.x,p.y))over=1};
const mv=(dx,dy)=>{if(!hit(p.m,p.x+dx,p.y+dy)){p.x+=dx;p.y+=dy;return 1}};
const lock=()=>{p.m.forEach((r,j)=>r.forEach((v,i)=>v&&(b[p.y+j][p.x+i]=p.c)));b=b.filter(r=>r.some(v=>!v));sc+=[0,100,300,500,800][H-b.length];while(b.length<H)b.unshift(Array(W).fill(0));nw()};
kd=e=>{if(over){if(e.code=='Enter'){b.forEach(r=>r.fill(0));sc=0;over=0;nw()}return}
if(e.code=='ArrowLeft')mv(-1,0);if(e.code=='ArrowRight')mv(1,0);if(e.code=='ArrowDown')mv(0,1);
if(e.code=='ArrowUp'){const r=p.m[0].map((_,i)=>p.m.map(q=>q[i]).reverse());if(!hit(r,p.x,p.y))p.m=r}
if(e.code=='Space'){while(mv(0,1));lock()}};
nw();
return loop(d=>{t+=d;if(!over&&t>.5){t=0;if(!mv(0,1))lock()}
x.fillStyle=cs('--card');x.fillRect(0,0,c.width,c.height);
const bl=(i,j,v)=>{x.fillStyle=C[v-1];x.fillRect(i*S+1,j*S+1,S-2,S-2)};
b.forEach((r,j)=>r.forEach((v,i)=>v&&bl(i,j,v)));
if(!over)p.m.forEach((r,j)=>r.forEach((v,i)=>v&&bl(p.x+i,p.y+j,p.c)));
txt(x,'Punti '+sc,W*S+10,30);if(over)txt(x,'Fine – premi Invio',10,H*S/2)})};

G.keeper=c=>{c.width=480;c.height=320;const x=c.getContext('2d');let k=240,s=0,g=0,sp=170,bl;
const nb=()=>{const tx=90+Math.random()*300;bl={x:240,y:300,vx:(tx-240)/260*sp,vy:-sp}};nb();
kd=e=>{if(e.code=='Enter'&&g>=5){s=0;g=0;sp=170;nb()}};
return loop(d=>{if(g<5){k=Math.max(40,Math.min(440,k+((K.ArrowRight|0)-(K.ArrowLeft|0))*320*d));bl.x+=bl.vx*d;bl.y+=bl.vy*d;
if(bl.y<=70){if(Math.abs(bl.x-k)<40){s++;sp+=10}else g++;nb()}}
x.fillStyle=cs('--ok');x.fillRect(0,0,480,320);x.strokeStyle='#fff';x.lineWidth=4;x.strokeRect(60,20,360,50);
x.fillStyle='rgba(255,255,255,.2)';x.fillRect(60,20,360,50);
x.fillStyle=cs('--acc');x.fillRect(k-34,50,68,18);x.beginPath();x.arc(k,50,12,0,7);x.fill();
x.fillStyle='#fff';x.beginPath();x.arc(bl.x,bl.y,9,0,7);x.fill();
x.fillStyle='#fff';x.font='600 15px system-ui,sans-serif';x.fillText('Parate '+s+'   Gol subiti '+g+'/5',12,310);
if(g>=5)x.fillText('Fine – premi Invio',170,170)})};

G.hole=c=>{c.width=480;c.height=340;const x=c.getContext('2d');let mx=240,my=170,H,O,T;
const mk=bot=>({x:Math.random()*480,y:Math.random()*340,r:14,bot,s:0});
const ob=()=>({x:Math.random()*480,y:Math.random()*340,r:4+Math.random()*Math.random()*30,c:Math.random()*360|0});
const rs=()=>{H=[mk(0),mk(1),mk(1)];O=Array.from({length:45},ob);T=60};rs();
c.onpointermove=e=>{const b=c.getBoundingClientRect();mx=(e.clientX-b.left)*480/b.width;my=(e.clientY-b.top)*340/b.height};
kd=e=>{if(e.code=='Enter'&&T<=0)rs()};
return loop(d=>{if(T>0){T-=d;H.forEach(h=>{let tx=mx,ty=my;
if(h.bot){let m=1e9;O.forEach(o=>{const q=Math.hypot(o.x-h.x,o.y-h.y);if(o.r<h.r*.9&&q<m){m=q;tx=o.x;ty=o.y}})}
else{const kx=(K.ArrowRight|0)-(K.ArrowLeft|0),ky=(K.ArrowDown|0)-(K.ArrowUp|0);if(kx||ky){tx=h.x+kx*50;ty=h.y+ky*50}}
const q=Math.hypot(tx-h.x,ty-h.y)||1,v=Math.min(q*4,Math.max(60,150-h.r*1.5));h.x+=(tx-h.x)/q*v*d;h.y+=(ty-h.y)/q*v*d;
O=O.filter(o=>{if(o.r<h.r*.9&&Math.hypot(o.x-h.x,o.y-h.y)<h.r*.8){h.r=Math.min(70,h.r+o.r*.1);h.s+=o.r|0;return 0}return 1});
H.forEach(g=>{if(g!=h&&h.r>g.r*1.25&&Math.hypot(g.x-h.x,g.y-h.y)<h.r*.6){h.s+=50;h.r=Math.min(70,h.r+g.r*.2);g.r=14;g.x=Math.random()*480;g.y=Math.random()*340}})});
while(O.length<45)O.push(ob())}
x.fillStyle=cs('--card');x.fillRect(0,0,480,340);
O.forEach(o=>{x.fillStyle=`hsl(${o.c},50%,58%)`;x.beginPath();x.arc(o.x,o.y,o.r,0,7);x.fill()});
H.forEach((h,i)=>{x.fillStyle='#141413';x.beginPath();x.arc(h.x,h.y,h.r,0,7);x.fill();x.strokeStyle=i?cs('--mut'):cs('--acc');x.lineWidth=3;x.stroke()});
txt(x,'Tu '+H[0].s+'  ·  Bot '+H[1].s+'  ·  Bot '+H[2].s+'  ·  '+Math.max(0,T|0)+'s',10,22);
if(T<=0)txt(x,'Fine – premi Invio',170,170)})};

G.mario=c=>{c.width=480;c.height=270;const x=c.getContext('2d');
const gr=[[0,500],[580,900],[980,1500],[1580,2000]],pl=[[200,160,80],[340,120,80],[700,150,100],[1100,160,80],[1250,120,80]];
const sol=[...gr.map(a=>[a[0],220,a[1]-a[0],60]),...pl.map(a=>[a[0],a[1],a[2],14])];
const hit=(X,Y,w,h)=>sol.find(r=>X<r[0]+r[2]&&X+w>r[0]&&Y<r[1]+r[3]&&Y+h>r[1]);
let p,co,en,sc,st;
const rs=()=>{p={x:40,y:100,vx:0,vy:0,g:0};co=[[220,130],[360,90],[740,120],[1120,130],[1270,90],[1300,90],[1700,190]].map(a=>({x:a[0],y:a[1],on:1}));en=[400,800,1050,1400,1700].map(a=>({x:a,y:204,d:-1,on:1}));sc=0;st=0};rs();
kd=e=>{if(e.code=='Enter')rs()};
return loop(d=>{if(!st){p.vx=((K.ArrowRight|0)-(K.ArrowLeft|0))*150;
if((K.Space||K.ArrowUp)&&p.g){p.vy=-380;p.g=0}
p.vy+=1000*d;p.x+=p.vx*d;if(hit(p.x,p.y,16,22))p.x-=p.vx*d;
p.y+=p.vy*d;p.g=0;const r=hit(p.x,p.y,16,22);if(r){if(p.vy>0){p.y=r[1]-22;p.g=1}else p.y=r[1]+r[3];p.vy=0}
if(p.y>300||p.x<0)rs();
co.forEach(o=>{if(o.on&&Math.abs(p.x+8-o.x)<14&&Math.abs(p.y+11-o.y)<16){o.on=0;sc++}});
en.forEach(e=>{if(!e.on)return;e.x+=e.d*40*d;if(!hit(e.x+e.d*10+6,222,2,2))e.d*=-1;
if(Math.abs(p.x+8-e.x-8)<14&&Math.abs(p.y+11-e.y-8)<18){if(p.vy>0&&p.y+22<e.y+12){e.on=0;p.vy=-250;sc+=2}else rs()}});
if(p.x>1950)st=1}
const cam=Math.max(0,Math.min(1520,p.x-200));
x.fillStyle=cs('--bg');x.fillRect(0,0,480,270);x.save();x.translate(-cam,0);
sol.forEach((r,i)=>{x.fillStyle=i<gr.length?'#bcae8a':cs('--blu');x.fillRect(r[0],r[1],r[2],r[3]);if(i<gr.length){x.fillStyle=cs('--ok');x.fillRect(r[0],r[1],r[2],8)}});
co.forEach(o=>{if(o.on){x.fillStyle='#e0a458';x.beginPath();x.arc(o.x,o.y,6,0,7);x.fill()}});
en.forEach(e=>{if(e.on){x.fillStyle='#8a5a3c';x.fillRect(e.x,e.y,16,16)}});
x.fillStyle=cs('--ink');x.fillRect(1960,120,4,100);x.fillStyle=cs('--acc');x.fillRect(1964,120,28,18);
x.fillStyle=cs('--acc');x.fillRect(p.x,p.y,16,22);x.restore();
txt(x,'Monete '+sc,10,22);if(st)txt(x,'Livello completato! Invio per rigiocare',110,130)})};
const cl=(v,m)=>Math.max(10,Math.min(m-10,v)),drive=(p,d)=>{p.a+=((K.ArrowRight|0)-(K.ArrowLeft|0))*3*d;p.v=(p.v+((K.ArrowUp|0)-(K.ArrowDown|0))*260*d)*Math.pow(.3,d)};
const mpos=(c,f)=>{c.onpointermove=e=>{const b=c.getBoundingClientRect();f((e.clientX-b.left)*c.width/b.width,(e.clientY-b.top)*c.height/b.height)}};

G.payback=c=>{c.width=480;c.height=340;const x=c.getContext('2d');let p,E,B,sc,hp,cd;
const en=()=>({x:Math.random()<.5?0:480,y:Math.random()*340,a:0,hp:3});
const rs=()=>{p={x:240,y:170,a:0,v:0};E=[en(),en(),en()];B=[];sc=0;hp=100;cd=0};rs();
kd=e=>{if(e.code=='Enter'&&hp<=0)rs()};
const car=(o,col)=>{x.save();x.translate(o.x,o.y);x.rotate(o.a);x.fillStyle=col;x.fillRect(-14,-8,28,16);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(4,-6,6,12);x.restore()};
return loop(d=>{if(hp>0){drive(p,d);p.x=cl(p.x+Math.cos(p.a)*p.v*d,480);p.y=cl(p.y+Math.sin(p.a)*p.v*d,340);
cd-=d;if(K.Space&&cd<=0){cd=.25;B.push({x:p.x,y:p.y,vx:Math.cos(p.a)*500,vy:Math.sin(p.a)*500,t:1})}
B=B.filter(b=>{b.x+=b.vx*d;b.y+=b.vy*d;b.t-=d;const e=E.find(e=>Math.hypot(e.x-b.x,e.y-b.y)<16);if(e){if(--e.hp<=0){sc++;Object.assign(e,en())}return 0}return b.t>0});
E.forEach(e=>{e.a=Math.atan2(p.y-e.y,p.x-e.x);e.x+=Math.cos(e.a)*85*d;e.y+=Math.sin(e.a)*85*d;if(Math.hypot(p.x-e.x,p.y-e.y)<20)hp-=40*d})}
x.fillStyle=cs('--card');x.fillRect(0,0,480,340);
B.forEach(b=>{x.fillStyle=cs('--ink');x.fillRect(b.x-2,b.y-2,4,4)});
E.forEach(e=>car(e,cs('--blu')));car(p,cs('--acc'));
txt(x,'Vita '+Math.max(0,hp|0)+'  ·  Distrutte '+sc,10,22);if(hp<=0)txt(x,'Fine – premi Invio',170,170)})};

G.duo=c=>{c.width=480;c.height=340;const x=c.getContext('2d');let P,B,s,mx=240,my=170,cd=0;
const room='Stanza '+Math.random().toString(36).slice(2,6).toUpperCase();
const rs=()=>{P=[[60,100,0],[60,240,0],[420,100,1],[420,240,1]].map(a=>({x:a[0],y:a[1],t:a[2],hp:3,cd:1}));B=[];s=[0,0]};rs();
mpos(c,(a,b)=>{mx=a;my=b});c.onpointerdown=()=>K.Space=1;c.onpointerup=()=>K.Space=0;
const sh=(o,tx,ty)=>{const a=Math.atan2(ty-o.y,tx-o.x);B.push({x:o.x,y:o.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,t:o.t,l:1.2})};
kd=e=>{if(e.code=='Enter'&&(s[0]>=10||s[1]>=10))rs()};
return loop(d=>{cd-=d;if(s[0]<10&&s[1]<10){const me=P[0];
if(me.hp>0){me.x=cl(me.x+((K.ArrowRight|0)-(K.ArrowLeft|0))*140*d,480);me.y=cl(me.y+((K.ArrowDown|0)-(K.ArrowUp|0))*140*d,340);if(K.Space&&cd<=0){sh(me,mx,my);cd=.3}}
P.forEach((o,i)=>{if(o.hp<=0){o.rs=(o.rs||3)-d;if(o.rs<=0){o.hp=3;o.rs=0}return}if(i==0)return;
const f=P.filter(q=>q.t!=o.t&&q.hp>0).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y))[0];if(!f)return;
const q=Math.hypot(f.x-o.x,f.y-o.y)||1;if(q>150){o.x+=(f.x-o.x)/q*70*d;o.y+=(f.y-o.y)/q*70*d}
o.cd-=d;if(o.cd<=0){sh(o,f.x,f.y);o.cd=.9+Math.random()*.6}});
B=B.filter(b=>{b.x+=b.vx*d;b.y+=b.vy*d;b.l-=d;const h=P.find(q=>q.t!=b.t&&q.hp>0&&Math.hypot(q.x-b.x,q.y-b.y)<12);if(h){if(--h.hp<=0)s[b.t]++;return 0}return b.l>0&&b.x>0&&b.x<480&&b.y>0&&b.y<340})}
x.fillStyle=cs('--card');x.fillRect(0,0,480,340);
B.forEach(b=>{x.fillStyle=cs('--ink');x.fillRect(b.x-2,b.y-2,4,4)});
P.forEach((o,i)=>{if(o.hp<=0)return;x.fillStyle=o.t?cs('--blu'):cs('--acc');x.beginPath();x.arc(o.x,o.y,12,0,7);x.fill();if(!i){x.strokeStyle=cs('--ink');x.lineWidth=3;x.stroke()}});
txt(x,room+'  ·  Noi '+s[0]+' – Loro '+s[1],10,22);if(s[0]>=10||s[1]>=10)txt(x,(s[0]>=10?'Squadra vincente: la tua':'Hanno vinto gli avversari')+' – Invio',110,170)})};

G.soccer=c=>{c.width=480;c.height=300;const x=c.getContext('2d');let a,b,ball,s=[0,0];
const rs=()=>{a={x:100,y:150};b={x:380,y:150};ball={x:240,y:150,vx:0,vy:0}};rs();
kd=e=>{if(e.code=='Enter'&&(s[0]>=5||s[1]>=5)){s=[0,0];rs()}};
const mv=(o,l,r,u,dn,d)=>{o.x=cl(o.x+((K[r]|0)-(K[l]|0))*200*d,480);o.y=cl(o.y+((K[dn]|0)-(K[u]|0))*200*d,300)};
return loop(d=>{if(s[0]<5&&s[1]<5){mv(a,'KeyA','KeyD','KeyW','KeyS',d);mv(b,'ArrowLeft','ArrowRight','ArrowUp','ArrowDown',d);
[a,b].forEach(o=>{const dx=ball.x-o.x,dy=ball.y-o.y,q=Math.hypot(dx,dy)||1;if(q<25){ball.vx=dx/q*380;ball.vy=dy/q*380}});
ball.x+=ball.vx*d;ball.y+=ball.vy*d;ball.vx*=Math.pow(.5,d);ball.vy*=Math.pow(.5,d);
if(ball.y<8||ball.y>292){ball.vy*=-1;ball.y=Math.max(8,Math.min(292,ball.y))}
if(ball.x<8||ball.x>472){if(ball.y>100&&ball.y<200){s[ball.x<8?1:0]++;rs()}else{ball.vx*=-1;ball.x=Math.max(8,Math.min(472,ball.x))}}}
x.fillStyle=cs('--ok');x.fillRect(0,0,480,300);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(2,2,476,296);x.beginPath();x.moveTo(240,0);x.lineTo(240,300);x.stroke();x.strokeRect(0,100,10,100);x.strokeRect(470,100,10,100);
x.fillStyle=cs('--acc');x.beginPath();x.arc(a.x,a.y,14,0,7);x.fill();x.fillStyle=cs('--blu');x.beginPath();x.arc(b.x,b.y,14,0,7);x.fill();
x.fillStyle='#fff';x.beginPath();x.arc(ball.x,ball.y,8,0,7);x.fill();
x.font='600 18px system-ui,sans-serif';x.fillText(s[0]+' – '+s[1],218,28);if(s[0]>=5||s[1]>=5)x.fillText('Vince il giocatore '+(s[0]>=5?1:2)+' – Invio',150,150)})};

G.gate=c=>{c.width=468;c.height=216;const x=c.getContext('2d'),S=36;
const L=[["############","#P..a#A...G#","#....#.....#","#....#.....#","############"],["#############","#P.a#A.b#B.G#","#...#.K.#...#","#############"]];
let l=0,g,px,py,key,need,win=0;
const ld=()=>{g=L[l].map(r=>r.split(''));key=0;need=L[l].join('').includes('K');g.forEach((r,j)=>r.forEach((v,i)=>{if(v=='P'){px=i;py=j;r[i]='.'}}))};ld();
kd=e=>{if(e.code=='Enter'){l=0;win=0;ld();return}if(win)return;
const dx=(e.code=='ArrowRight')-(e.code=='ArrowLeft'),dy=(e.code=='ArrowDown')-(e.code=='ArrowUp');if(!dx&&!dy)return;
let nx=px+dx,ny=py+dy,v=g[ny][nx];if(v=='#'||(v=='G'&&need&&!key))return;
if(v=='K'){key=1;g[ny][nx]='.'}
if('aAbB'.includes(v))g.forEach((r,j)=>r.forEach((w,i)=>{if(w.toLowerCase()==v.toLowerCase()&&(i!=nx||j!=ny)){nx=i;ny=j}}));
px=nx;py=ny;if(v=='G'){l++;if(l>=L.length){l=L.length-1;win=1}else ld()}};
return loop(d=>{x.fillStyle=cs('--card');x.fillRect(0,0,468,216);const ox=(468-g[0].length*S)/2,oy=(216-g.length*S)/2;
g.forEach((r,j)=>r.forEach((v,i)=>{const X=ox+i*S,Y=oy+j*S;if(v=='#'){x.fillStyle=cs('--mut');x.fillRect(X,Y,S,S)}
else if('aAbB'.includes(v)){x.fillStyle=v.toLowerCase()=='a'?cs('--blu'):cs('--acc');x.beginPath();x.arc(X+18,Y+18,14,0,7);x.fill()}
else if(v=='G'||v=='K'){x.font='24px serif';x.fillText(v=='G'?'🏁':'🔑',X+6,Y+27)}}));
x.fillStyle=cs('--ink');x.beginPath();x.arc(ox+px*S+18,oy+py*S+18,10,0,7);x.fill();
txt(x,'Livello '+(l+1)+(need?(key?'  ·  chiave presa':'  ·  serve la chiave'):''),8,18);if(win)txt(x,'Hai finito tutti i livelli! Invio per rigiocare',60,110)})};

G.mmo=c=>{c.width=480;c.height=340;const x=c.getContext('2d'),WD=1200,HT=900;let mx=240,my=170,P,O;
const N=['Aria','Luca','Zed','Nina','Kai','Maya','Ravi','Sofi','Teo','Ula','Vik','Wen'];
const pl=(n,b)=>({n,b,x:Math.random()*WD,y:Math.random()*HT,r:12,h:Math.random()*360|0}),orb=()=>({x:Math.random()*WD,y:Math.random()*HT,h:Math.random()*360|0});
P=[pl('Tu',0),...N.map(n=>pl(n,1))];O=Array.from({length:150},orb);mpos(c,(a,b)=>{mx=a;my=b});
return loop(d=>{P.forEach(p=>{let dx,dy;if(p.b){let m=1e9;dx=dy=0;O.forEach(o=>{const q=Math.hypot(o.x-p.x,o.y-p.y);if(q<m){m=q;dx=o.x-p.x;dy=o.y-p.y}})}
else{dx=mx-240;dy=my-170;const kx=(K.ArrowRight|0)-(K.ArrowLeft|0),ky=(K.ArrowDown|0)-(K.ArrowUp|0);if(kx||ky){dx=kx;dy=ky}}
const q=Math.hypot(dx,dy);if(q>8){const v=Math.max(50,150-p.r*1.2);p.x=Math.max(0,Math.min(WD,p.x+dx/q*v*d));p.y=Math.max(0,Math.min(HT,p.y+dy/q*v*d))}
O.forEach((o,i)=>{if(Math.hypot(o.x-p.x,o.y-p.y)<p.r){p.r=Math.min(80,p.r+.4);O[i]=orb()}});
P.forEach(q=>{if(q!=p&&p.r>q.r*1.2&&Math.hypot(q.x-p.x,q.y-p.y)<p.r){p.r=Math.min(80,p.r+q.r*.3);q.r=12;q.x=Math.random()*WD;q.y=Math.random()*HT}})});
const me=P[0],cx=me.x-240,cy=me.y-170;x.fillStyle=cs('--card');x.fillRect(0,0,480,340);x.save();x.translate(-cx,-cy);
x.strokeStyle=cs('--line');x.lineWidth=4;x.strokeRect(0,0,WD,HT);O.forEach(o=>{x.fillStyle=`hsl(${o.h},55%,60%)`;x.fillRect(o.x-3,o.y-3,6,6)});
[...P].sort((a,b)=>a.r-b.r).forEach(p=>{x.fillStyle=p.b?`hsl(${p.h},45%,60%)`:cs('--acc');x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();x.fillStyle='#141413';x.font='12px system-ui,sans-serif';x.fillText(p.n,p.x-x.measureText(p.n).width/2,p.y+4)});x.restore();
[...P].sort((a,b)=>b.r-a.r).slice(0,3).forEach((p,i)=>txt(x,(i+1)+'. '+p.n+' '+(p.r|0),370,22+i*20));txt(x,'Mondo online: '+P.length+' giocatori',10,22)})};

G.gta=c=>{c.width=480;c.height=340;const x=c.getContext('2d');let p,tg,ph,sc,T;
const bl=(X,Y)=>{if(X<-30||Y<-30||X>1030||Y>830)return 1;if(X<0||Y<0||X>1000||Y>800)return 0;const a=(X%200+200)%200,b=(Y%200+200)%200;return a>40&&a<160&&b>40&&b<160};
const pt=()=>({x:(Math.random()*6|0)*200,y:(Math.random()*5|0)*200});
const rs=()=>{p={x:200,y:200,a:0,v:0};tg=pt();ph=0;sc=0;T=90};rs();kd=e=>{if(e.code=='Enter'&&T<=0)rs()};
return loop(d=>{if(T>0){T-=d;drive(p,d);const nx=p.x+Math.cos(p.a)*p.v*d,ny=p.y+Math.sin(p.a)*p.v*d;if(!bl(nx,p.y))p.x=nx;else p.v*=-.3;if(!bl(p.x,ny))p.y=ny;else p.v*=-.3;
if(Math.hypot(p.x-tg.x,p.y-tg.y)<28){if(ph)sc+=100;ph^=1;tg=pt()}}
const cx=p.x-240,cy=p.y-170;x.fillStyle=cs('--card');x.fillRect(0,0,480,340);x.save();x.translate(-cx,-cy);
x.fillStyle='#bcae8a';for(let i=0;i<5;i++)for(let j=0;j<4;j++)x.fillRect(i*200+40,j*200+40,120,120);
x.fillStyle=ph?cs('--ok'):cs('--acc');x.beginPath();x.arc(tg.x,tg.y,16,0,7);x.fill();
x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle='#e0a458';x.fillRect(-12,-7,24,14);x.fillStyle='#141413';x.fillRect(2,-6,6,12);x.restore();
txt(x,'Incassi ₹'+sc+'  ·  '+Math.max(0,T|0)+'s  ·  '+(ph?'porta il passeggero':'cerca un passeggero'),10,22);if(T<=0)txt(x,'Tempo scaduto – Invio',170,170)})};

G.ski=c=>{c.width=360;c.height=420;const x=c.getContext('2d');let px,T,sp,ds,over;
const rs=()=>{px=180;sp=180;ds=0;over=0;T=Array.from({length:14},()=>({x:Math.random()*360,y:Math.random()*420}))};rs();
kd=e=>{if(e.code=='Enter'&&over)rs()};
return loop(d=>{if(!over){px=cl(px+((K.ArrowRight|0)-(K.ArrowLeft|0))*190*d,360);sp+=6*d;ds+=sp*d/10;
T.forEach(t=>{t.y-=sp*d;if(t.y<-20){t.y=440;t.x=Math.random()*360}if(Math.abs(t.x-px)<12&&Math.abs(t.y-90)<16)over=1})}
x.fillStyle='#f4f7fa';x.fillRect(0,0,360,420);
T.forEach(t=>{x.fillStyle=cs('--ok');x.beginPath();x.moveTo(t.x,t.y-16);x.lineTo(t.x+11,t.y+12);x.lineTo(t.x-11,t.y+12);x.fill()});
x.fillStyle=cs('--acc');x.beginPath();x.arc(px,90,9,0,7);x.fill();
x.fillStyle='#141413';x.font='600 15px system-ui,sans-serif';x.fillText('Distanza '+(ds|0)+' m',10,22);if(over)x.fillText('Caduto! Premi Invio',105,200)})};
