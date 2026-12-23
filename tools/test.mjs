import {Sim,K} from '../site/js/sim.js';import {solve} from './solve.mjs';
const I={l:0,r:0,u:0,d:0,jump:0,jumpP:0,spinP:0,dashP:0,useP:0,rew:0};const N0=o=>({...I,...o});
const log={};let sim=new Sim();const run=(o,n=1)=>{for(let i=0;i<n;i++){const q=typeof o==='function'?o(i):o;sim.jumpHeld=q.jump;sim.step(N0(q));for(const e of sim.events)log[e.type]=(log[e.type]||0)+1}};
const tp=(r,x,y)=>{const R=sim.W.rooms[r];sim.p.x=R.x+x;sim.p.y=R.y+y;sim.p.vx=sim.p.vy=0;sim.p.safe=[sim.p.x,sim.p.y];sim.hist=[]};let bad=0;const L=(n,v)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n)};
run({},30);L('바닥에 섬',sim.p.ground&&Math.abs(sim.p.y-3)<.01);
tp('dock',17.4,3);run({},5);run({spinP:1});run({},20);L('스핀으로 상자',log.crate>=1);run({r:1},22);run({spinP:1},1);run({},30);run({r:1},30);console.log('   상자',log.crate,sim.p.x.toFixed(2),sim.room.ents.filter(e=>e.type==='crate'&&!sim.got(e.id)).slice(0,3).map(e=>[e.x,e.y].join()).join(' '));L('상자 벽이 뚫림',log.crate>=3&&sim.p.x>19);
tp('dock',28,3);run({},3);const w=sim.room.ents.find(e=>e.type==='walker');sim.p.x=w.x+.5;sim.p.y=w.y+2.5;run({},40);L('밟아서 처치',w.dead&&log.stomp===1);
tp('dock',47,3);run({},5);const c=sim.room.ents.find(e=>e.type==='tnt');sim.p.x=c.x+.5;sim.p.y=c.y+3;run({},60);L('배터리 카운트다운',c.fuse>0);sim.p.x-=6;run({},200);L('폭발',c.dead&&log.boom===1);
tp('dock',23,4);sim.p.hp=4;run({},110);console.log('   ',sim.p.hp,log.safe);L('가시 피해 후 복귀',log.safe>=1);
tp('dock',24,4);sim.p.hp=1;run({},260);L('사망→부활',log.dead===1&&log.respawn===1&&sim.p.hp===4&&sim.save.deaths===1);
// 되감기 문
tp('archive',12,3);run({},40);L('되감기 획득',sim.abil.rew);tp('archive',16.6,3);run({},60);
const s=solve([sim.p.x,sim.p.y],p=>p.x<153.4&&Math.abs(p.y-9)<.3&&p.ground,{rew:1},{rooms:['archive']});const acts=[];for(let q=s.path;q.a;q=q.prev)acts.unshift(q.a);for(const[A,pr]of acts)run(i=>({l:A.l,r:A.r,jump:A.jump,jumpP:pr&&i==0}),6);
run({spinP:1});run({},3);const d=sim.room.ents.find(e=>e.type==='door');L('스위치로 문 열림',!d.closed);const x0=sim.p.x;run(()=>({rew:sim.p.state==='rew'||sim.hist.length>12&&!sim._r}),1);sim._r=1;{let n=0;while(sim.p.state==='rew'&&n++<400)run({rew:1});console.log('   되감기에 걸린 시간',(n/60).toFixed(2)+'s')}console.log('   되감은 뒤 x',(sim.p.x-150).toFixed(1),'남은 문 시간',d.openT.toFixed(2),'테이프',sim.p.tape.toFixed(0));run({r:1},25);L('되감기로 문 통과',sim.p.x>169.5);
// 피해 되돌리기
sim.p.tape=100;run({},60);sim.p.inv=0;const h=sim.p.hp;sim.hurt(sim.p.x+1);run({},5);run({rew:1},12);run({},3);L('되감기로 체력 회복',sim.p.hp===h);
// 전투방
tp('arena',26,3);run({},10);let t=0;while(!sim.save.got['arena:ff']&&t++<4000){sim.p.hp=4;for(const m of sim.live)if(t%30===0&&!m.dead){sim.kill(m);break}run({})}L('전투방 클리어',sim.save.got['arena:ff']);run({},30);tp('arena',18.5,3);run({},40);L('빨리감기 획득',sim.abil.dash);
tp('arena',10.5,3);run({},3);run({l:1,dashP:1});run({l:1},25);L('노이즈 통과',sim.p.x<30+7);
tp('twin',14.2,3);run({},40);L('더블 덱 획득',sim.abil.dbl);
tp('deck1',9,3);run({},5);run({useP:1});run({},70);L('저장',sim.save.deck?.room==='deck1');
tp('dock',34.5,8.1);sim.p.vy=0;run({},60);L('상자 위에 서기(NaN 없음)',Number.isFinite(sim.p.x));
// 이동 발판 위에서 버티기
tp('shaft',22,2);run({},1);const m=sim.room.ents.find(e=>e.type==='mover');for(const q of sim.room.ents)if(['flutter','hiss','laser'].includes(q.type))q.dead=true;sim.p.x=m.x+1.3;sim.p.y=m.y+.6;sim.p.inv=99;run({},300);L('이동 발판에 탑승',sim.p.on===m);
// 보스 봇
const bot=(lvl)=>{sim=new Sim();sim.save.abil={rew:1,dash:1,dbl:1};for(const k in log)delete log[k];tp('boss',26,3);const b=sim.boss;let f=0;while(!b.dead&&sim.p.state!=='dead'&&f++<60*240){const p=sim.p,dx=b.x-p.x,o={};const stuck=b.mode==='slam'&&b.k;
 if(b.mode==='intro'||!b.on)o.l=p.x>sim.room.x+16;
 else if(stuck){if(Math.abs(dx)>1.6){o.r=dx>0;o.l=dx<0}if(Math.abs(dx)<2.6&&p.spinT<=0&&p.spinCd<=0)o.spinP=1}
 else if(b.mode==='slam'){o.r=dx<0;o.l=dx>0;if(p.x>sim.room.x+27)o.l=1,o.r=0;if(p.x<sim.room.x+3)o.r=1,o.l=0}
 else if(b.mode==='beam'){if(Math.abs(dx)<3.2&&Math.sign(-dx)===b.dir&&p.dashCd<=0){o.dashP=1;o.r=dx>0;o.l=dx<0}}
 if(sim.shots.some(s=>!s.ref&&Math.hypot(s.x-p.x,s.y-p.y-.6)<2.1)&&p.spinT<=0)o.spinP=1;
 if((b.bombs||[]).some(c=>!c.dead&&!c.ref&&Math.hypot(c.x-p.x,c.y-p.y)<2)&&p.spinT<=0)o.spinP=1;
 for(const w of b.waves)if(Math.abs(w.x-p.x)<2&&Math.sign(p.x-w.x)===w.d){o.jump=1;o.jumpP=p.ground}
 if(!p.ground&&p.vy>0)o.jump=1;run(o)}console.log('   보스 봇:',b.dead?'승리':'패배','시간',(f/60).toFixed(0)+'s','남은 체력',sim.p.hp,'보스',b.hp,'피격',log.hurt||0);return b.dead};
L('보스 처치 가능',bot());run({},300);L('보스 후 진행',sim.save.done);
// ---- 믹스테이프와 장치
{sim=new Sim();for(const k in log)delete log[k];L('새 게임은 메뉴 장치가 없음',Object.keys(sim.save.mods).length===0);
tp('deck1',15.5,3);run({r:1},25);L('믹서를 줍고 첫 곡 얻음',sim.save.mods.mixer&&sim.has('up'));
const spd=()=>{tp('deck1',6,3);run({r:1},14);return sim.p.vx};sim.mixT=1;run({},2);const v1=spd();sim.mixT=20;run({},2);const v2=spd();console.log('   업템포 재생 중',v1.toFixed(1),'빈 구간',v2.toFixed(1));L('재생 중 효과가 더 강함',v1>v2);
sim.save.abil.rew=1;tp('deck1',6,3);sim.mixT=10;run({r:1},60);const t1=sim.mixT;run({rew:1},40);run({},2);L('되감으면 재생 위치도 되감김',sim.mixT<t1);
sim.save.mix.own.cancel=1;L('노이즈 캔슬 장착',sim.mixToggle('cancel')==='in');L('길이 초과는 거절',sim.mixToggle('lull')==='full');
sim.mixT=9;run({},3);sim.p.inv=0;const h0=sim.p.hp;sim.hurt(sim.p.x+1);L('첫 피해 방어',sim.p.hp===h0);sim.p.inv=0;sim.hurt(sim.p.x+1);L('두 번째 피해는 받음',sim.p.hp===h0-1);
sim.save.mix.order=['bass'];sim.mixT=1;sim.p.hp=4;tp('belt',51.5,3);run({},3);const dd=sim.room.ents.find(e=>e.type==='dropout');sim.p.x=dd.x-1.2;sim.p.inv=9;run({spinP:1});run({},6);L('베이스 재생 중 드롭아웃 격파',dd.dead);L('도감 처치 기록',sim.save.codex.dropout===1);
sim.save.mix.order=['echo'];sim.mixT=1;tp('dock',28,3);run({},3);const w2=sim.room.ents.find(e=>e.type==='walker'&&!e.dead);sim.p.x=w2.x-2.4;sim.p.inv=9;run({spinP:1});w2.still=1;const a0=w2.dead;w2.x=sim.p.x+.6;run({},40);L('에코 타격',w2.dead);
const old=JSON.parse(JSON.stringify(sim.save));delete old.mods;delete old.mix;delete old.codex;delete old.seen;old.time=100;const s2=new Sim(old);L('예전 저장 호환 (지도와 믹서 유지)',s2.save.mods.map&&s2.save.mods.mixer&&s2.has('up'));for(let i=0;i<30;i++)s2.step(N0({}));L('예전 저장으로 진행',Number.isFinite(s2.p.x));}

{ const {ENEMIES}=await import('../site/js/data.js');const s2=new Sim();const wrong=[];for(const r of s2.W.list)for(const e of [...r.ents,...r.ents.flatMap(e=>(e.waves||[]).flat().map(q=>({type:q[0]})))])if(ENEMIES[e.type]&&e.type!=='boss'&&ENEMIES[e.type].zone!==r.zone)wrong.push(r.id+':'+e.type);
L('적은 자기 구역에만 산다 '+wrong.join(' '),!wrong.length);
const kinds=z=>new Set(s2.W.list.filter(r=>r.zone===z).flatMap(r=>[...r.ents,...r.ents.flatMap(e=>(e.waves||[]).flat().map(q=>({type:q[0]})))]).map(e=>e.type).filter(t=>ENEMIES[t]&&t!=='boss'));L('구역마다 전용 적 두 종류 이상',[1,2,4,5].every(z=>kinds(z).size>=2));L('표지판 없음',!s2.W.list.some(r=>r.ents.some(e=>e.type==='sign')));
// 구역별 저중력
const j=(room,x,y)=>{const q=new Sim();q.save.used={move:1};const R=q.W.rooms[room];q.p.x=R.x+x;q.p.y=R.y+y;let top=0;for(let i=0;i<150;i++){q.jumpHeld=1;q.step(N0({jump:1,jumpP:i===3?1:0}));top=Math.max(top,q.p.y-R.y-y)}return top};const a=j('dock',30,3),b=j('hull',5,3);console.log('   점프 높이',a.toFixed(1),b.toFixed(1));L('외벽은 중력이 약하다',b>a*1.8);
const f=new Sim();f.addFlow(24,'a');f.addFlow(24,'b');f.addFlow(24,'c');const l3=f.flow;L('녹음 레벨 상승',f.flowLv()>=2);f.p.inv=0;f.hurt(f.p.x+1);L('맞으면 레벨 0',f.flow===0&&l3>0); }

console.log(bad?`실패 ${bad}건`:'모두 통과');process.exitCode=bad?1:0;
