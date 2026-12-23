// 자동 풀이: 능력별로 각 구간이 통과 가능한지/막혀 있는지 확인
import {Sim,movePlayer,hazardTile,newPlayer,laserOn,pressBox,moverPos,PW,PH,K} from '../site/js/sim.js';
const sim=new Sim();const W=sim.W;
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
export function solve(from,goal,abil,o={}){const rooms=o.rooms.map(r=>W.rooms[r]),E=rooms.flatMap(r=>r.ents);
 const sol=E.filter(e=>e.stomp&&e.type!=='tnt'&&!(o.noCrates!==false&&e.type==='crate')||(e.type==='door'&&(o.doors||false))),mov=E.filter(e=>e.type==='mover'),fal=E.filter(e=>e.type==='fall').map(e=>({...e,type:'f',y:e.y0,dx:0,dy:0})),las=E.filter(e=>e.type==='laser'),pre=E.filter(e=>e.type==='press');
 const movs=mov.map(e=>({...e,b:{x:e.x0,y:e.y0,x2:e.x2,y2:e.y2,per:e.per},type:'m'}));const plats=[...movs,...fal];
 const env={W,abil,sol,plats};const inR=(x,y)=>rooms.includes(W.roomAt(x,y+.5));
 const acts=[];for(const d of[0,1,-1])for(const j of[0,1])acts.push({r:d>0,l:d<0,jump:!!j});const base=acts.length;for(const d of[1,-1])if(abil.dash)acts.push({r:d>0,l:d<0,dash:1});acts.push({d:1,jump:true});
 const start={p:Object.assign(newPlayer(...from)),t:0,prev:null,a:null};const seen=new Set();let q=[start],n=0;const STEP=6;
 while(q.length&&n<(o.max||900000)){const nq=[];for(const s of q){for(let ai=0;ai<acts.length;ai++){const A=acts[ai];
   // jump held needs fresh press variant
   for(const press of (A.jump?[0,1]:[0])){if(!press&&A.jump&&!s.p.jumping&&!(s.p.vy>0))continue;if(ai>=base&&abil.dash&&A.dash&&(s.p.dashCd>0||(!s.p.ground&&!s.p.airDash)))continue;
   const p={...s.p};let t=s.t,ok=true;
   for(let i=0;i<STEP;i++){t+=1/60;for(const m of movs){const[x,y]=moverPos(m.b,t);const[x0,y0]=moverPos(m.b,t-1/60);m.dx=x-x0;m.dy=y-y0;m.x=x;m.y=y}
    movePlayer(env,p,{r:A.r,l:A.l,d:A.d,jump:A.jump,jumpP:press&&i==0,dashP:A.dash&&i==0},1/60,null);n++;
    const b={x:p.x-PW/2,y:p.y,w:PW,h:PH};
    if(hazardTile(W,p)||!inR(p.x,p.y)){ok=false;if(goal(p,t)){ok=true}break}
    if(p.dashT<=0&&!p.inNoise&&(las.some(e=>laserOn(e,t)&&hit({x:e.x+.36,y:e.y,w:.28,h:e.h},b))||pre.some(e=>hit(pressBox(e,t),b)))){ok=false;break}
    if(goal(p,t))break}
   if(!ok)continue;const S={p,t,prev:s,a:[A,press]};if(goal(p,t)){return{t:t,n,path:S}}
   const phase=(mov.length||las.length||pre.length)?Math.floor(t*2.5)%40:0;
   const key=[Math.round(p.x*2.2),Math.round(p.y*2.2),Math.round(p.vx/4.1),Math.round(p.vy/5),p.ground?1:0,p.airDash?1:0,p.djump?1:0,p.dashCd>0?1:0,phase].join();if(seen.has(key))continue;seen.add(key);nq.push(S)}}}q=nq}
 const m={};for(const k of seen){const a=k.split(',');if(a[4]=='1'){const X=Math.round(a[0]/2.2)-rooms[0].x,Y=Math.round(a[1]/2.2)-rooms[0].y;(m[Y]??=new Set()).add(X)}}globalThis.reach=(n>=(o.max||0)?'[한도 초과] ':'')+Object.entries(m).map(([y,x])=>{x=[...x].sort((a,b)=>a-b);let o=[],s=x[0],l=s;for(const v of x.slice(1).concat(1e9)){if(v>l+1){o.push(s+'-'+l);s=v}l=v}return 'y'+y+':'+o.join(' ')}).join(' | ');
 return null}
const C=30,H=17,g=(x,y,r=1)=>p=>Math.abs(p.x-x)<r&&Math.abs(p.y-y)<1.2;const pos=(r,x,y)=>[W.rooms[r].x+x,W.rooms[r].y+y];const G=(r,x,y,d)=>g(...pos(r,x,y),d);
const N={},R={rew:1},D={rew:1,dash:1},B={rew:1,dash:1,dbl:1};
const tests=[
 ['dock 시작→출구',pos('dock',4,3),G('deck1',2,3),N,['dock','deck1'],1],
 ['deck1→belt',pos('deck1',2,3),G('belt',2,3),N,['deck1','belt'],1],
 ['belt 통과',pos('belt',2,3),G('archive',2,3),N,['belt','archive'],1],
 ['archive 스위치',pos('archive',12,3),G('archive',3,9),N,['archive'],1],
 ['archive 문→샤프트',pos('archive',21,3),G('shaft',22,2),N,['archive','shaft'],1],
 ['shaft→deck2 (기본)',pos('shaft',22,2),G('deck2',27,3),N,['shaft','deck2'],1],
 ['shaft→deck3 (기본, 막혀야 함)',pos('shaft',22,2),G('deck3',12,3),N,['shaft','deck3'],0],
 ['shaft→deck3 (대시만, 막혀야 함)',pos('shaft',4,20),G('deck3',12,3),D,['shaft','deck3'],0],
 ['shaft→twin (기본, 막혀야 함)',pos('shaft',22,2),G('twin',27,8),N,['shaft','twin'],0],
 ['deck2→server',pos('deck2',27,3),G('server',57,3),N,['deck2','server'],1],
 ['server→arena',pos('server',57,3),G('arena',27,3),N,['server','arena'],1],
 ['arena→drop (기본, 막혀야 함)',pos('arena',27,3),G('drop',3,11),N,['arena','drop'],0],
 ['arena→drop',pos('arena',18,3),G('drop',3,11),D,['arena','drop'],1],
 ['drop→tunnel',pos('drop',3,11),G('tunnel',2,3),D,['drop','tunnel'],1],
 ['drop→secret1',pos('drop',3,11),G('secret1',3,9),D,['drop','secret1'],null],
 ['drop→secret1 (더블)',pos('drop',3,11),G('secret1',3,9),B,['drop','secret1'],1],
 ['secret1 복귀',pos('secret1',3,9),G('drop',3,11),B,['drop','secret1'],1],
 ['tunnel→twin',pos('tunnel',2,3),G('twin',2,3),D,['tunnel','twin'],1],
 ['tunnel→deck1 지름길',pos('tunnel',2,3),G('deck1',21,10),D,['tunnel','deck1'],1],
 ['deck1→tunnel (대시만, 막혀야 함)',pos('deck1',10,3),G('tunnel',18,3),D,['tunnel','deck1'],0],
 ['deck1→tunnel (더블)',pos('deck1',10,3),G('tunnel',18,3),B,['tunnel','deck1'],1],
 ['twin 탈출 (대시만, 막혀야 함)',pos('twin',14,3),G('shaft',4,8),D,['twin','shaft'],0],
 ['twin→shaft',pos('twin',14,3),G('shaft',4,8),B,['twin','shaft'],1],
 ['샤프트→상단 턱',pos('shaft',4,8),G('shaft',22,23),B,['shaft'],1],
 ['상단 턱→deck3',pos('shaft',22,23),G('deck3',12,3),B,['shaft','deck3'],1],
 ['shaft→secret2',pos('shaft',26,10),G('secret2',3,10),D,['shaft','secret2'],1],
 ['secret2 통과',pos('secret2',3,10),G('secret2',26.5,9),D,['secret2'],1],
 ['secret2 복귀',pos('secret2',26.5,9),G('shaft',26,10),D,['secret2','shaft'],1],
 ['deck3→metal',pos('deck3',8,3),G('metal',58.4,3),B,['deck3','metal'],1],
 ['metal 1: 입구→가운데 턱',pos('metal',58.4,3),G('metal',41.5,9,1.6),B,['metal'],1],
 ['metal 2: 가운데 턱→두 번째 턱',pos('metal',41.5,9),G('metal',30.5,7,1.5),B,['metal'],1],
 ['metal 3: 두 번째 턱→끝 턱',pos('metal',30.5,7),G('metal',9.5,5,1.5),B,['metal'],1],
 ['metal 4: 끝 턱→boss',pos('metal',9.5,5),G('boss',27,3),B,['metal','boss'],1],
 ['deck3→외벽 끝',pos('deck3',20,3),G('dish',3,20),B,['deck3','hull','dish'],1],
 ['접시 아래로',pos('dish',3,20),G('dish',26,3),B,['dish'],1],
 ['접시에서 복귀',pos('dish',26,3),G('hull',57,3),B,['dish','hull'],1],
 ['metal→boss (더블 없이)',pos('metal',58.4,3),G('boss',27,3),D,['metal','boss'],null],
];
if(process.argv[1].endsWith('solve.mjs')){const f=process.argv[2];for(const[n,a,b,ab,rooms,want]of tests){if(f&&!n.includes(f))continue;const T0=Date.now(),r=solve(a,b,ab,{rooms,max:want===0?8e6:+(process.argv[3]||25e6)});if(!r&&want)console.log('  도달 범위',globalThis.reach);if(want!==null&&!!r!==!!want)process.exitCode=1;console.log(want===null?'정보':(!!r===!!want?'OK  ':'FAIL'),n,r?r.t.toFixed(1)+'s':'불가',(Date.now()-T0)+'ms')}}
