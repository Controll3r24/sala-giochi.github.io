import * as THREE from 'three';

const mat=c=>new THREE.MeshStandardMaterial({color:c,flatShading:true});
const box=(w,h,d,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.castShadow=true;return m};
const floor=(w,h,c,x=0,z=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat(c));m.rotation.x=-Math.PI/2;m.position.set(x,0,z);m.receiveShadow=true;return m};

function base(c,bg,fog){
const r=new THREE.WebGLRenderer({canvas:c,antialias:true});r.setSize(480,340,false);r.shadowMap.enabled=true;
const s=new THREE.Scene();s.background=new THREE.Color(bg);if(fog)s.fog=new THREE.Fog(bg,fog[0],fog[1]);
const cam=new THREE.PerspectiveCamera(60,480/340,.1,400);
s.add(new THREE.HemisphereLight(0xffffff,0x998877,1.2));
const L=new THREE.DirectionalLight(0xffffff,1.5);L.position.set(30,60,20);L.castShadow=true;
const q=L.shadow.camera;q.left=q.bottom=-60;q.right=q.top=60;q.far=200;s.add(L);
return{s,cam,run:f=>{const st=loop(d=>{f(d);r.render(s,cam)});return()=>{st();r.dispose()}}}}

const car=col=>{const g=new THREE.Group(),b=box(2.6,.8,1.4,col),t=box(1.2,.6,1.2,0xfaf9f5);b.position.y=.7;t.position.set(-.2,1.4,0);g.add(b,t);
[[-.9,-.8],[-.9,.8],[.9,-.8],[.9,.8]].forEach(a=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.3,12),mat(0x141413));w.rotation.x=Math.PI/2;w.position.set(a[0],.35,a[1]);g.add(w)});return g};
const place=(m,p)=>{m.position.set(p.x,0,p.y);m.rotation.y=-p.a};
const chase=(cam,p)=>{cam.position.set(p.x-Math.cos(p.a)*9,5,p.y-Math.sin(p.a)*9);cam.lookAt(p.x,1,p.y)};

G3.hole=c=>{const b=base(c,0xf4f1ea,[40,140]);b.s.add(floor(130,130,0xbcae8a));
const hm=new THREE.Mesh(new THREE.CylinderGeometry(1,1,.15,40),new THREE.MeshBasicMaterial({color:0x141413}));
const ring=new THREE.Mesh(new THREE.TorusGeometry(1,.08,8,40),new THREE.MeshBasicMaterial({color:0xd97757}));ring.rotation.x=Math.PI/2;b.s.add(hm,ring);
const cols=[0xd97757,0x6a9bcc,0x788c5d,0xc46686,0xe0a458],lim=v=>Math.max(-58,Math.min(58,v));
let O,h,rad,sc,T,mx=240,my=170;mpos(c,(a,q)=>{mx=a;my=q});
const init=()=>{(O||[]).forEach(m=>b.s.remove(m));O=[];h={x:0,z:0};rad=2;sc=0;T=60;
for(let i=0;i<90;i++){const w=.8+Math.random()*Math.random()*7,m=box(w,w*(.5+Math.random()*1.5),w,cols[i%5]);m.position.set((Math.random()-.5)*118,m.geometry.parameters.height/2,(Math.random()-.5)*118);m.userData={w,s:0};b.s.add(m);O.push(m)}};init();
kd=e=>{if(e.code=='Enter'&&T<=0)init()};
return b.run(d=>{if(T>0){T-=d;let dx=mx-240,dz=my-170;const kx=(K.ArrowRight|0)-(K.ArrowLeft|0),kz=(K.ArrowDown|0)-(K.ArrowUp|0);if(kx||kz){dx=kx;dz=kz}
const q=Math.hypot(dx,dz);if(q>10||kx||kz){const v=Math.max(8,22-rad*.8);h.x=lim(h.x+dx/q*v*d);h.z=lim(h.z+dz/q*v*d)}
O.forEach(m=>{const u=m.userData;if(!u.s){if(u.w<rad*1.7&&Math.hypot(m.position.x-h.x,m.position.z-h.z)<rad*.7)u.s=1}
else{m.position.y-=d*8;m.scale.multiplyScalar(1-d*1.2);if(m.position.y<-4){b.s.remove(m);u.s=2;rad=Math.min(14,rad+u.w*.05);sc++}}});O=O.filter(m=>m.userData.s!=2)}
hm.scale.set(rad,1,rad);hm.position.set(h.x,.08,h.z);ring.scale.set(rad,rad,1);ring.position.set(h.x,.16,h.z);
b.cam.position.set(h.x,16+rad*3.2,h.z+11+rad*2.2);b.cam.lookAt(h.x,0,h.z);
hud('Mangiati '+sc+'  ·  '+Math.max(0,T|0)+'s'+(T<=0?'  ·  Fine, premi Invio per rigiocare':''))})};

G3.gta=c=>{const b=base(c,0xf0d9b5,[40,130]);b.s.add(floor(150,130,0x55534e,50,40));
const cols=[0xbcae8a,0xd97757,0x6a9bcc,0xe8e6dc,0xc46686];
for(let i=0;i<5;i++)for(let j=0;j<4;j++){const h=5+Math.random()*12,m=box(12,h,12,cols[(i+j)%5]);m.position.set(i*20+10,h/2,j*20+10);b.s.add(m)}
const me=car(0xe0a458),mk=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,14,16),new THREE.MeshBasicMaterial({color:0xd97757,transparent:true,opacity:.55}));b.s.add(me,mk);
const bl=(X,Y)=>{if(X<-3||Y<-3||X>103||Y>83)return 1;if(X<0||Y<0||X>100||Y>80)return 0;const a=(X%20+20)%20,q=(Y%20+20)%20;return a>4&&a<16&&q>4&&q<16};
const pt=()=>({x:(Math.random()*6|0)*20,y:(Math.random()*5|0)*20});
let p,tg,ph,sc,T;const rs=()=>{p={x:20,y:20,a:0,v:0};tg=pt();ph=0;sc=0;T=90};rs();kd=e=>{if(e.code=='Enter'&&T<=0)rs()};
return b.run(d=>{if(T>0){T-=d;drive(p,d);const s=p.v/10,nx=p.x+Math.cos(p.a)*s*d,ny=p.y+Math.sin(p.a)*s*d;
if(!bl(nx,p.y))p.x=nx;else p.v*=-.3;if(!bl(p.x,ny))p.y=ny;else p.v*=-.3;
if(Math.hypot(p.x-tg.x,p.y-tg.y)<2.8){if(ph)sc+=100;ph^=1;tg=pt()}}
place(me,p);chase(b.cam,p);mk.position.set(tg.x,7,tg.y);mk.material.color.set(ph?0x788c5d:0xd97757);
hud('Incassi ₹'+sc+'  ·  '+Math.max(0,T|0)+'s  ·  '+(T<=0?'Tempo scaduto, premi Invio':ph?'porta il passeggero alla colonna verde':'raggiungi la colonna arancione'))})};

G3.payback=c=>{const b=base(c,0xe8e6dc,[50,150]);b.s.add(floor(80,60,0x6b6a63));
[[0,-30,80,1],[0,30,80,1],[-40,0,1,60],[40,0,1,60]].forEach(a=>{const w=box(a[2],2,a[3],0xd97757);w.position.set(a[0],1,a[1]);b.s.add(w)});
const me=car(0xd97757);b.s.add(me);const bm=new THREE.SphereGeometry(.35),bt=new THREE.MeshBasicMaterial({color:0x141413});let p,E,B,sc,hp,cd;
const en=()=>{const o={x:Math.random()<.5?-35:35,y:(Math.random()-.5)*50,a:0,hp:3,m:car(0x6a9bcc)};b.s.add(o.m);return o};
const rs=()=>{(E||[]).forEach(e=>b.s.remove(e.m));(B||[]).forEach(q=>b.s.remove(q.m));p={x:0,y:0,a:0,v:0};E=[en(),en(),en()];B=[];sc=0;hp=100;cd=0};rs();
kd=e=>{if(e.code=='Enter'&&hp<=0)rs()};
return b.run(d=>{if(hp>0){drive(p,d);const s=p.v/10;p.x=Math.max(-37,Math.min(37,p.x+Math.cos(p.a)*s*d));p.y=Math.max(-27,Math.min(27,p.y+Math.sin(p.a)*s*d));
cd-=d;if(K.Space&&cd<=0){cd=.25;const m=new THREE.Mesh(bm,bt);m.position.set(p.x,1,p.y);b.s.add(m);B.push({m,x:p.x,y:p.y,vx:Math.cos(p.a)*50,vy:Math.sin(p.a)*50,t:1})}
B=B.filter(q=>{q.x+=q.vx*d;q.y+=q.vy*d;q.t-=d;q.m.position.set(q.x,1,q.y);const e=E.find(e=>Math.hypot(e.x-q.x,e.y-q.y)<2);
if(e&&--e.hp<=0){sc++;b.s.remove(e.m);E[E.indexOf(e)]=en()}if(e||q.t<=0){b.s.remove(q.m);return 0}return 1});
E.forEach(e=>{e.a=Math.atan2(p.y-e.y,p.x-e.x);e.x+=Math.cos(e.a)*8.5*d;e.y+=Math.sin(e.a)*8.5*d;place(e.m,e);if(Math.hypot(p.x-e.x,p.y-e.y)<2.4)hp-=40*d})}
place(me,p);chase(b.cam,p);hud('Vita '+Math.max(0,hp|0)+'  ·  Distrutte '+sc+(hp<=0?'  ·  Fine, premi Invio':''))})};

G3.ski=c=>{const b=base(c,0xdbe7ef,[30,110]);b.s.add(floor(80,300,0xf4f7fa,0,-90));
const tr=[];for(let i=0;i<40;i++){const g=new THREE.Group(),k=box(.5,1.2,.5,0x7a5a3c),t=new THREE.Mesh(new THREE.ConeGeometry(1.4,4,7),mat(0x788c5d));k.position.y=.6;t.position.y=3;t.castShadow=true;g.add(k,t);b.s.add(g);tr.push(g)}
const sk=new THREE.Group(),bd=box(.8,1.4,.5,0xd97757),hd=new THREE.Mesh(new THREE.SphereGeometry(.4),mat(0xfaf9f5)),sx=box(.5,.1,2.6,0x141413);bd.position.y=1.2;hd.position.y=2.2;sx.position.y=.1;sk.add(bd,hd,sx);b.s.add(sk);
let px,sp,ds,over;const rs=()=>{px=0;sp=18;ds=0;over=0;tr.forEach(t=>t.position.set((Math.random()-.5)*36,0,-10-Math.random()*110))};rs();
kd=e=>{if(e.code=='Enter'&&over)rs()};
return b.run(d=>{if(!over){const st=(K.ArrowRight|0)-(K.ArrowLeft|0);px=Math.max(-16,Math.min(16,px+st*14*d));sp+=.6*d;ds+=sp*d;sk.rotation.z=-st*.3;
tr.forEach(t=>{t.position.z+=sp*d;if(t.position.z>12)t.position.set((Math.random()-.5)*36,0,-110);if(Math.abs(t.position.x-px)<1.3&&Math.abs(t.position.z)<1.2)over=1})}
sk.position.x=px;b.cam.position.set(px*.6,5,9);b.cam.lookAt(px,1.5,-12);hud('Distanza '+(ds|0)+' m'+(over?'  ·  Caduto! Premi Invio':''))})};
