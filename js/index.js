(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={rew:{name:`되감기`,keyName:`REW`,act:`rew`,quote:`“넘어지면 되감아.”`,col:`#ffb23c`,desc:`목도리에 감긴 테이프만큼 돌아간다. 감아 둔 길이가 3초라서 3초다.`,tips:[`되감기는 것은 목에 감긴 테이프, 곧 데키 자신이다. 세계는 그대로 흐른다`,`쓰러지는 순간에도 쓸 수 있다`,`맞아서 깎인 녹음 레벨도 함께 돌아온다`]},dash:{name:`빨리감기`,keyName:`FF`,act:`dash`,quote:`“지루한 부분은 넘겨도 돼.”`,col:`#7fe6ff`,desc:`짧게 돌진한다. 공중에서는 한 번.`,tips:[`돌진하는 동안 레이저와 노이즈 장벽을 통과한다`,`적이나 상자를 밟으면 공중에서 다시 쓸 수 있다`]},dbl:{name:`더블 덱`,keyName:`DUB`,act:`jump`,quote:`“덱이 두 개면, 한 번 더.”`,col:`#ff8adf`,desc:`공중에서 한 번 더 뛴다.`,tips:[`떨어지기 시작한 뒤에 쓰면 더 멀리 간다`,`빨리감기와 번갈아 쓰면 넓은 가시밭도 건넌다`,`적을 밟으면 다시 채워진다`]},wire:{name:`목도리 와이어`,keyName:`WIRE`,act:`spin`,quote:`“풀어서 걸면 돼.”`,col:`#e7ab3c`,desc:`공중에서 휘두른 목도리가 캡스턴에 감긴다. 흔들리다 뛰면 그 속도로 날아간다.`,tips:[`위아래로 테이프를 감고 푼다. 짧게 감으면 빨리 흔들린다`,`흔들리는 몸에 부딪힌 적은 부서진다`,`젖은 테이프는 미끄러진다. 휘둘러서 물을 턴다`,`셔터의 손잡이에도 걸린다`]},pause:{name:`일시정지`,keyName:`PAUSE`,act:`rew`,quote:`“잠깐만.”`,col:`#9fd0ff`,desc:`설계 중. 지금은 하늘색 문을 연다.`,tips:[],planned:!0},mag:{name:`자기화`,keyName:`BIAS`,act:`dash`,quote:`“끌리는 대로.”`,col:`#ff6a4a`,desc:`설계 중. 지금은 붉은 문을 연다.`,tips:[],planned:!0}},t=()=>({v:2,abil:{},cells:4,got:{},visited:{},deck:null,time:0,deaths:0,reels:0,bank:0,kills:0,rewinds:0,done:!1,mods:{},mix:{own:{},order:[],cap:30},codex:{},seen:{},used:{},skill:{},hard:{},scarf:0}),n={"dock:log@54,6":`log:0`,"deck2:log@12.5,9":`log:1`,"server:log@10,9":`log:2`,"deck3:log@27,8":`log:3`,"secret2:log@28,9":`log:4`,"dish:log@2,3":`log:5`,"dock:mod@57.6,3":`mod:map`,"deck1:mod@17,3":`mod:mixer`,"belt:mod@58.2,3":`mod:scope`,"archive:mod@9.4,3":`mod:manual`,"deck2:mod@8,3":`mod:slides`,"belt:track@35,10":`track:bass`,"archive:track@26,9":`track:magnet`,"deck2:track@11.3,9":`track:blank`,"server:track@31.2,6":`track:cancel`,"tunnel:track@39.2,7":`track:echo`,"deck3:track@26,8":`track:lull`,"deck1:spool@25,10":`spool:a`,"shaft:spool@24.3,10":`spool:b`,"secret1:cell@3,9":`cell:a`,"secret2:cell@26.5,9":`cell:b`,"dish:scarf@26,3":`scarf:a`,"arena:ff":`arena:ff`};function r(e){let r=t();if(!e||typeof e!=`object`)return r;if(e.v===2)return{...r,...e,mix:{...r.mix,...e.mix}};let i=r;for(let t of[`cells`,`time`,`deaths`,`reels`,`bank`,`kills`,`rewinds`,`done`,`codex`,`seen`,`used`,`skill`,`hard`,`scarf`])e[t]!==void 0&&(i[t]=e[t]);for(let t of[`rew`,`dash`,`dbl`])e.abil?.[t]&&(i.abil[t]=1);for(let t of Object.keys(e.got??{}))n[t]&&(i.got[n[t]]=1);return i.visited={...e.visited},i.deck=e.deck?.room??null,e.mix&&(i.mix={own:{...e.mix.own},order:[...e.mix.order??[]],cap:e.mix.cap??30}),e.mods?i.mods={...e.mods}:i.time>5&&(i.mods={map:1,mixer:1},i.mix.own.up=1,i.mix.order.includes(`up`)||i.mix.order.unshift(`up`)),i}var i=`rewind-c90-save`,a=`rewind-c90-opt`,o=e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}},s=(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}},c={sim:null,ren:null,mode:`boot`,overlay:null,opt:{music:!0,sound:!0,shake:!0,rumble:!0,...o(a)}},l=()=>{let e=o(i);return e?.got?r(e):null},u=()=>s(i,c.sim.save),d=()=>{try{localStorage.removeItem(i)}catch{}},f=()=>s(a,c.opt),p=e=>document.querySelector(e),m=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function h(e){c.mode=e,document.body.className=e}var g={id:`anechoic`,name:`무향 녹음실`,tag:`DEAD ROOM`,mapColor:`#54658f`,enemies:[],rooms:[{id:`quiet`,name:`방음문`,size:[2,2],gray:!0},{id:`wedge`,name:`흡음 회랑`,size:[2,1],gray:!0},{id:`hall`,name:`잔향 없는 홀`,size:[2,2],gray:!0},{id:`deck5`,name:`중계 덱 E`,size:[2,1],gray:!0,ents:[[`deck`,28,3]]},{id:`mics`,name:`마이크 숲`,size:[2,2],gray:!0},{id:`still`,name:`정지의 방`,size:[2,2],gray:!0,ents:[[`ability`,28,3,{a:`pause`}]]},{id:`console`,name:`믹싱 콘솔`,size:[2,2],gray:!0}],palette:{wall:`#7d86a0`,wall2:`#69718a`,deep:`#0c0e16`,lip:`#c3cfee`,lip2:`#2c3248`,bg:`#23283a`,bg2:`#1a1e2d`,fog:`#0a0c14`,amb:`#b9c6ea`,gnd:`#171b2c`,acc:`#9fc0ff`,acc2:`#5d6fa8`,key:`#eef2ff`,sun:1.9,hemi:1},song:{bpm:60,ch:[[33,57,60,64],[33,57,60,64],[29,57,60,65],[31,55,59,62]],drums:0,arp:0,mel:[76,,,,,,,,,,,,,,,,72,,,,,,,,,,,,,,,,]}},_={AIR:0,SOLID:1,ONEWAY:2,SPIKE_U:3,SPIKE_D:4,CONV_R:5,CONV_L:6,NOISE:7},v=.72,y=1.25,b={run:8.2,acc:85,airAcc:58,fric:95,airFric:26,gUp:54,gDown:66,gCut:130,maxFall:21,jump:19.2,djump:17.2,coyote:.09,buffer:.13,dash:21,dashT:.18,dashCd:.32,spinT:.36,spinCd:.16,bounce:26,stomp:14,stompHi:20,conv:4.2,hookR:4.6,ropeMin:1.6,ropeMax:4,ropeMid:2.8,ropeV:9,swingG:48,swingPush:17,swingMax:15,swingArc:1.9,flingUp:12.5,flingMax:21,wet:2.6,shake:1.7,hist:192,rewSlow:1,rewFast:1.7,rewWorld:3.6,rewCost:11,rewBase:7,regenTo:48,regen:7,reelsPerCell:40},x={kill:17,deflect:17,crate:4,dash:2.5,djump:2.5,hit:40,repeat:.5},S=(e,t)=>e.x<t.x+t.w&&e.x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,C=(e,t,n)=>e<t?t:e>n?n:e,w=e=>({x:e.x-v/2,y:e.y,w:v,h:y}),T=(e,t)=>e===_.SOLID||e===_.CONV_L||e===_.CONV_R||e===_.NOISE&&!(t.dashT>0||t.inNoise),E=(e,t)=>({x:e,y:t,vx:0,vy:0,face:1,ground:!0,coy:0,buf:0,dashT:0,dashCd:0,dashDir:1,airDash:!0,djump:!0,spinT:0,spinCd:0,inNoise:!1,conv:0,on:null,oneway:!1,jumping:!1,drop:0,hook:null,rope:0,reel:0,hookOff:null,hookCd:0,fling:!1,wet:0});function D(e,t,n,r){let i=Math.floor(t-v/2+1e-4),a=Math.floor(t+v/2-1e-4),o=Math.floor(n+1e-4),s=Math.floor(n+y-1e-4);for(let t=o;t<=s;t++)for(let n=i;n<=a;n++)if(T(e.at(n,t),r))return!0;return!1}function O(e,t,n){let r={x:t-v/2+1e-4,y:n+1e-4,w:v-2e-4,h:y-2e-4};for(let t of e)if(S(r,t))return t;return null}var k=.95;function A(e,t){let n=null,r=1e9;for(let i of e??[]){if(i===t.hookOff&&t.hookCd>0)continue;let e=i.x+.5-t.x,a=i.y+.5-t.y-k,o=Math.hypot(e,a);if(o>b.hookR||a<-.3)continue;let s=o-(e*t.face>0?1.6:0);s<r&&(r=s,n=i)}return n}function ee(e,t,n){let r=e.x-t.x-.5,i=e.y+k-t.y-.5,a=Math.hypot(r,i)||1,o=(e.vx*-i+e.vy*r)/a,s=Math.max(Math.abs(o),5)*(Math.abs(o)>1?Math.sign(o):e.face);Object.assign(e,{hook:t,rope:C(a,b.ropeMin,b.hookR),reel:t.len??b.ropeMid,spinT:0,spinCd:0,dashT:0,buf:0,coy:0,jumping:!1}),e.vx=s*-i/a,e.vy=s*r/a,n?.ev?.(`hook`,{x:t.x+.5,y:t.y+.5})}function j(e){e.hookOff=e.hook,e.hookCd=.35,e.hook=null,e.airDash=e.djump=!0}function M(e,t,n,r,i,a){t.reel=C(t.reel+(+!!r.d-!!r.u)*5*a,b.ropeMin,b.ropeMax);let o=n.x+.5,s=n.y+.5,c=t.rope+C(t.reel-t.rope,-b.ropeV*a,b.ropeV*a),l=Math.atan2(t.x-o+(n.dx||0),s-t.y-k-(n.dy||0)),u=t.vx*Math.cos(l)+t.vy*Math.sin(l);u=C((u+(i*b.swingPush-Math.sin(l)*b.swingG)*a)*(1-.3*a),-b.swingMax,b.swingMax),l+=u/c*a,Math.abs(l)>b.swingArc&&(l=Math.sign(l)*b.swingArc,u=0);let d=e=>[o+Math.sin(l)*e,s-Math.cos(l)*e-k],f=([n,r])=>!D(e.W,n,r,t)&&!O(e.sol,n,r),p=d(c);f(p)?t.rope=c:f(p=d(t.rope))||(u*=-.4,p=[t.x,t.y]),[t.x,t.y]=p,t.vx=u*Math.cos(l),t.vy=u*Math.sin(l),t.ground=t.oneway=!1,t.on=null,t.conv=0}function te(e,t,n,r,i){let a=e.W,o=a.roomAt(t.x,t.y+.5)?.gravity??1,s=+!!n.r-!!n.l;if(t.dashCd-=r,t.spinCd-=r,t.buf=n.jumpP?b.buffer:t.buf-r,t.hookCd-=r,t.wet-=r,t.ground&&(t.fling=!1),t.spinT>0&&(t.spinT-=r,t.spinT<=0&&(t.spinCd=b.spinCd)),n.spinP&&t.spinT<=0&&t.spinCd<=0){t.spinT=b.spinT,i?.ev?.(`spin`);let n=t.ground?null:A(e.hooks,t);n&&(!e.abil.wire||t.wet>0)&&i?.ev?.(`slip`,{x:n.x+.5,y:n.y+.5,wet:t.wet>0}),t.wet>0&&(t.wet-=b.shake,i?.ev?.(`shake`)),!t.ground&&t.vy<-4&&(t.vy=-4)}if(s&&t.dashT<=0&&(t.face=s),t.hook){let a=t.hook;if(t.buf>0)t.vx=C(t.vx*1.12+(a.dx||0)/r,-b.swingMax,b.swingMax),t.vy=Math.min(b.flingMax,b.flingUp+Math.max(0,t.vy)*.8),t.buf=0,t.fling=t.jumping=!0,j(t),i?.ev?.(`letgo`);else if(n.dashP&&e.abil.dash)j(t);else return M(e,t,a,n,s,r)}else if(t.spinT>0&&!t.ground&&e.abil.wire&&!(t.wet>0)){let n=A(e.hooks,t);if(n)return ee(t,n,i)}if(t.on&&t.ground){let e=t.x+(t.on.dx||0),n=t.y+(t.on.dy||0);D(a,e,t.y,t)||(t.x=e),D(a,t.x,n,t)||(t.y=n)}if(n.dashP&&e.abil.dash&&t.dashT<=0&&t.dashCd<=0&&(t.ground||t.airDash)&&(t.dashT=b.dashT,t.dashCd=b.dashT+b.dashCd,t.ground||(t.airDash=!1),t.dashDir=s||t.face,t.face=t.dashDir,i?.ev?.(`dash`)),t.dashT>0)t.dashT-=r,t.vx=t.dashDir*(t.dashT<=0?b.run:b.dash),t.vy=0;else if(t.inNoise)t.vx=t.dashDir*b.dash,t.vy=0;else{let i=t.fling&&Math.abs(t.vx)>b.run&&s*t.vx>=0,a=t.ground?s?b.acc:b.fric:i?5:s?b.airAcc:b.airFric,c=s*b.run*(e.mod?.run??1);t.vx+=C(c-t.vx,-a*r,a*r);let l=(t.vy>0?t.jumping&&!n.jump?b.gCut:b.gUp:b.gDown)*o;t.vy=Math.max(t.vy-l*r,-b.maxFall*(o<1?.6:1))}t.buf>0&&t.dashT<=b.dashT*.5&&(t.ground||t.coy>0?(n.d&&t.oneway?t.drop=.16:(t.vy=b.jump,t.jumping=!0,i?.ev?.(`jump`)),t.buf=t.coy=t.dashT=0,t.ground=!1,t.on=null):e.abil.dbl&&t.djump&&(t.vy=b.djump,t.jumping=!0,t.djump=!1,t.buf=t.dashT=0,i?.ev?.(`djump`))),t.drop-=r,t.coy-=r,ne(e,t,r,i),re(e,t,n,r,i)}function ne(e,t,n,r){let i=e.W,a=(t.vx+(t.ground?t.conv:0))*n,o=t.x+a;if(D(i,o,t.y,t)){if(t.ground||Math.abs(t.vy)<3||t.dashT>0){for(let e of[.12,.25,.38])if(!D(i,o,t.y+e,t)&&!D(i,t.x,t.y+e,t)){t.y+=e;break}}D(i,o,t.y,t)&&(o=a>0?Math.floor(o+v/2)-v/2-.001:Math.ceil(o-v/2)+v/2+.001,Math.abs(o-t.x)>Math.abs(a)+.02&&(o=t.x),t.vx=0,t.dashT>0&&(t.dashT=0))}let s=O(e.sol,o,t.y);s&&!O([s],t.x,t.y)&&(t.dashT>0&&r?.ram?.(s),o=t.x,t.vx=0),t.x=o,t.inNoise=!1;let c=Math.floor(t.x-v/2),l=Math.floor(t.x+v/2),u=Math.floor(t.y+.01),d=Math.floor(t.y+y-.01);for(let e=u;e<=d;e++)for(let n=c;n<=l;n++)i.at(n,e)===_.NOISE&&(t.inNoise=!0)}function re(e,t,n,r,i){let a=e.W,o=t.ground,s=t.vy,c=t.on,l=t.y+t.vy*r;if(t.ground=t.oneway=!1,t.on=null,t.conv=0,t.vy<=0){let r=-1,u=null,d=!1;if(D(a,t.x,l,t)&&!D(a,t.x,t.y,t)&&(r=Math.floor(l+1e-4)+1),t.drop<=0){let n=Math.floor(l+1e-4);if(l<=n+1&&t.y>=n+1-.001)for(let e of[t.x-v/2+.02,t.x,t.x+v/2-.02])a.at(e,n)===_.ONEWAY&&n+1>r&&(r=n+1,d=!0);for(let n of e.plats){let e=n.y+n.h;t.x+.36>n.x&&t.x-.36<n.x+n.w&&t.y>=e-.12-Math.max(0,n.dy)-(c===n?.3:0)&&l<=e+.02&&e>r&&(r=e,u=n,d=!0)}}let f=O(e.sol,t.x,l);if(f&&!O([f],t.x,t.y)&&f.y+f.h>r&&(r=f.y+f.h,u=f,d=!1),r>=0){l=r;let e=0,c=u?.type===`bounce`||u?.type===`bouncepad`;if(u?.stomp&&(s<-3||c)&&(e=i?.stomp?i.stomp(u,n):c?b.bounce:n.jump?b.stompHi:b.stomp),e)t.vy=e,t.jumping=!1,t.airDash=t.djump=!0;else{if(t.vy=0,t.ground=t.airDash=t.djump=!0,t.coy=b.coyote,t.jumping=!1,t.oneway=d,u)t.on=u,i?.land?.(u);else{let e=a.at(t.x,l-.5);t.conv=e===_.CONV_R?b.conv:e===_.CONV_L?-b.conv:0}o||i?.ev?.(`land`,{v:-s})}}}else{let n=D(a,t.x,l,t);if(n){for(let e of[.1,-.1,.2,-.2,.32,-.32])if(!D(a,t.x+e,l,t)){t.x+=e,n=!1;break}}n&&((l=Math.floor(l+y)-y-.001)<t.y&&(l=t.y),t.vy=0);let r=O(e.sol,t.x,l);r&&!O([r],t.x,t.y)&&(i?.head?.(r),l=t.y,t.vy=Math.min(t.vy,0))}t.y=l}function ie(e,t){for(let n of[t.x-v/2+.12,t.x,t.x+v/2-.12])if(e.at(n,t.y+.05)===_.SPIKE_U&&t.y%1<.62||e.at(n,t.y+1.25-.05)===_.SPIKE_D&&(t.y+1.25)%1>.4)return!0;return!1}var ae=(e,t)=>(t+e.ph)%(e.on+e.off)<e.on,oe=(e,t)=>(t+e.ph)%(e.on+e.off)>e.on+e.off-.35;function se(e,t){let n=(t+e.ph)%e.per/e.per;return n<.12?n/.12:n<.34?1:n<.72?1-(n-.34)/.38:0}function ce(e,t){let n=.8+(e.h-.8)*se(e,t);return{x:e.x+.1,y:e.y+e.h-n,w:e.w-.2,h:n}}function le(e,t){let n=(1-Math.cos(t/e.per*Math.PI*2))/2;return[e.x+(e.x2-e.x)*n,e.y+(e.y2-e.y)*n]}var ue=(e,t,n,r)=>{let i=r.x-n.x,a=r.y-n.y,o=C(((e-n.x)*i+(t-n.y)*a)/(i*i+a*a||1),0,1);return Math.hypot(e-n.x-i*o,t-n.y-a*o)},de={type:`crosstalk`,zone:`antenna`,size:[.8,.8],text:{name:`크로스토크`,def:`옆 트랙의 소리가 새어 섞이는 현상`,weak:[`spin`,`jump`],desc:`신호로 이어진 위성 한 쌍. 하나만 부숴도 연결이 끊긴다.`,more:`서로 다른 두 사람의 통화가 섞인 뒤로 둘은 한 번도 떨어지지 않았다.`},step({sim:e,e:t,ghost:n,spin:r,body:i}){let a=e.p,o={x:t.x0+.4,y:t.y0+.4},s=[0,Math.PI].map(e=>({x:o.x+Math.cos(t.t*1.1+e)*2.5,y:o.y+Math.sin(t.t*1.1+e)*2.5}));if(t.sat=s,n)return!0;for(let n of s){let o={x:n.x-.45,y:n.y-.45,w:.9,h:.9};if(e.dropping(`up`)&&S(o,i)||r&&S(r,o))return t.x=n.x-.4,t.y=n.y-.4,e.kill(t),!0;if(S(o,i))return a.vy<-1&&a.y>n.y-.05?(e.stompBounce(.3),t.x=n.x-.4,t.y=n.y-.4,e.kill(t)):e.hurt(n.x,1,t.type),!0}return ue(a.x,a.y+.6,s[0],s[1])<.42&&e.hurt(o.x,1,t.type),!0}},fe=1,pe=.45,me=.8,N={type:`preecho`,zone:`antenna`,size:[.9,.9],text:{name:`프리에코`,def:`감긴 테이프의 자국이 옮아 소리보다 메아리가 먼저 들리는 현상`,weak:[`spin`],desc:`희미한 유령이 먼저 지나간다. 같은 길로 곧 실체가 온다.`,more:`언제나 자기보다 조금 먼저 도착한다. 그래서 아무도 놀라게 하지 못한다.`},step({sim:e,e:t,ghost:n,spin:r,body:i}){let a=e.p;if(t.st===0){if(t.real=t.ghost=null,t.t>1.5&&Math.hypot(a.x-t.x0,a.y-t.y0)<15&&!n&&!e.atDoor){let n=a.x>t.x0?-1:1;t.g={x0:a.x+n*11,y0:a.y+9,x1:a.x-n*5,y1:a.y-3.4},t.st=1,t.t=0,e.ev(`ghost`,{x:a.x,y:a.y})}return!0}let o=t.g,s=e=>({x:o.x0+(o.x1-o.x0)*e,y:o.y0+(o.y1-o.y0)*e}),c=(t.t-fe-pe)/me;if(t.ghost=t.t<fe?s(t.t/fe):null,t.real=c>=0&&c<1?s(c):null,t.real&&!t.snd&&(t.snd=1,e.ev(`comet`,{x:t.real.x,y:t.real.y})),c>=1)return t.st=t.t=t.snd=0,!0;if(!t.real||n)return!0;let l={x:t.real.x-.45,y:t.real.y-.45,w:.9,h:.9},u=S(l,i);return r&&S(r,l)||u&&e.dropping(`up`)?(t.x=t.real.x-.45,t.y=t.real.y-.45,e.kill(t)):u&&e.hurt(t.real.x+o.x0-o.x1,1,t.type),!0}},P=(e,t)=>[[0,0,e,3],[0,t-3,e,3],[0,0,1,t],[e-1,0,1,t]],he=.45,ge=[{id:`airlock`,name:`에어록`,size:[2,1],gray:!0},{id:`deck6`,name:`중계 덱 F`,size:[2,1],gray:!0,ents:[[`deck`,24,3]]},{id:`twin`,name:`더블 덱 제단`,size:[2,2],solids:[...P(60,34),[0,0,8,9],[44,3,8,5],[40,16,8,1],[28,19,8,1],[16,19,8,1],[1,17,9,3],[53,17,6,3]],oneway:[[52,12,6,1]],windows:[[12,8,28,8],[20,23,26,6]],ents:[[`ability`,26,3,{a:`dbl`}],[`crosstalk`,36,9],[`crosstalk`,26,25],[`crate`,46,8],[`crate`,47,8],[`crate`,32,20],[`crate`,33,20],[`crate`,10,3],[`crate`,11,3]],reels:[[44.5,10,6,1,0],[16.5,21.6,6,1.2,0],[41,18,5,1,0]]},{id:`hull`,name:`안테나 외벽`,size:[4,2],gravity:he,solids:[[0,0,10,3],[0,0,1,34],[119,0,1,34],[18,0,6,4],[33,0,5,7],[46,0,5,4],[55,0,9,3],[74,0,6,6],[88,0,5,9],[104,0,16,3],[106,17,13,3]],spikesU:[[10,0,8,1],[24,0,9,1],[38,0,8,1],[51,0,4,1],[64,0,10,1],[80,0,8,1],[93,0,11,1]],oneway:[[12,8,3,1],[27,10,3,1],[40,11,4,1],[66,9,4,1],[82,13,4,1],[96,14,5,1],[58,16,5,1],[74,20,5,1]],ents:[[`crosstalk`,21,9.5],[`preecho`,28,13],[`crosstalk`,41.5,7],[`preecho`,52,13],[`crosstalk`,69,14],[`preecho`,84,18],[`crosstalk`,98,7],[`crate`,20,4],[`crate`,21,4],[`crate`,35,7],[`crate`,36,7],[`crate`,41,12],[`crate`,42,12],[`crate`,58,3],[`crate`,76,6],[`crate`,77,6],[`crate`,75,21],[`crate`,76,21],[`crate`,77,21],[`crate`,89,9]],reels:[[11,5,6,1.1,.5],[25,7,7,1.1,.35],[39,9,6,1.1,-.4],[64,5.5,8,1.2,.4],[80,9,6,1.2,.6],[94,12,6,1.4,.5],[59,18,4,1,0]]},{id:`dish`,name:`접시 아래`,size:[2,3],gravity:he,solids:[[0,0,60,3],[0,0,1,51],[59,0,1,51],[0,17,9,3],[0,34,8,3],[36,48,12,3]],spikesU:[[12,3,11,1],[42,3,9,1]],oneway:[[13,14,5,1],[22,10,5,1],[33,8,5,1],[46,11,5,1],[50,18,5,1],[39,22,5,1],[25,24,5,1],[12,28,5,1],[20,34,5,1],[33,38,5,1],[45,42,5,1],[38,45,4,1]],ents:[[`crosstalk`,30,16],[`crosstalk`,45,28],[`preecho`,30,30],[`crosstalk`,26,40],[`scarf`,54,3,{key:`a`}],[`log`,4,3,{n:5}],[`crate`,23,11],[`crate`,24,11],[`crate`,47,12],[`crate`,48,12],[`crate`,51,19],[`crate`,52,19],[`crate`,13,29],[`crate`,14,29],[`crate`,53,3]],reels:[[9,20,5,1.1,-.6],[38,11,6,1.2,.3],[44,24,5,1.1,-.4],[17,31,4,1.1,.8],[38,41,6,1.1,.4]]},{id:`mast`,name:`송신탑`,size:[2,1],gray:!0,gravity:he}],F={id:`antenna`,name:`안테나 외벽`,tag:`OPEN REEL`,mapColor:`#6a55c8`,enemies:[de,N],rooms:ge,palette:{wall:`#e9e6df`,wall2:`#cfccc6`,deep:`#23202c`,lip:`#ffffff`,lip2:`#4c4760`,bg:`#000`,bg2:`#000`,fog:`#07060f`,amb:`#8f8cff`,gnd:`#2a1c4a`,acc:`#a78bff`,acc2:`#e2622b`,key:`#fff6ea`,sun:2.5,hemi:.7,spike:`#ff5a2c`},song:{bpm:72,ch:[[36,55,62,66],[38,57,62,69],[33,55,60,67],[40,59,64,66]],drums:0,arp:1,mel:[78,,,,,,74,,,,,,,,,,81,,,,,,79,,,,74,,,,,,]}},_e={type:`hum`,zone:`core`,size:[1.2,1.2],text:{name:`험`,def:`전기가 흐르는 곳에서 배어드는 낮은 울림`,weak:[`spin`,`jump`],desc:`코일로 데키의 테이프를 끌어당긴다. 버티는 대신 끌려가면 먼 곳까지 닿는다.`,more:`무언가를 붙잡아 두는 일이 원래 임무였다. 놓는 법은 배우지 못했다.`},step({sim:e,e:t,dt:n,ghost:r}){let i=e.p;t.y=t.y0+Math.sin(t.t*1.6)*.25;let a=t.x+.6-i.x,o=t.y-i.y,s=Math.hypot(a,o)||1;if(t.pull=s<6.5?1-s/6.5:0,!(!t.pull||r||i.dashT>0)){if(i.ground){let t=i.x+a/s*1.7*n;D(e.W,t,i.y,i)||(i.x=t)}else i.vx+=a/s*30*n,i.vy+=o/s*26*n}}},I=1.15,ve={type:`click`,zone:`core`,size:[1,1],text:{name:`클릭`,def:`녹음을 끊고 이은 자리에서 나는 딱 소리`,weak:[`spin`,`jump`],desc:`두 자리를 오가며 박자마다 나타난다. 빈자리에서 먼저 기다린다.`,more:`두 자리 사이의 기억은 잘려 나갔다. 본인도 그 사실을 모른다.`},step({sim:e,e:t,ghost:n}){let r=e.p;return t.k=Math.floor(t.t/I)%2,t.ph=t.t%I/I,t.k!==t.lk&&(t.lk=t.k,t.x=t.k?t.room.x+t.x2:t.x0,t.y=t.k?t.room.y+t.y2:t.y0,!n&&Math.hypot(t.x-r.x,t.y-r.y)<13&&e.ev(`clickOn`,{x:t.x+.5,y:t.y+.5})),t.ph<.12}},ye=[{id:`deck3`,name:`중계 덱 C`,size:[2,1],solids:[...P(60,17),[34,7,11,1]],ents:[[`deck`,20,3],[`crate`,35,8],[`crate`,36,8],[`crate`,37,8],[`log`,43,8,{n:3}],[`track`,40,8,{k:`lull`}]],reels:[[35,10,8,1,0]]},{id:`metal`,name:`메탈 회랑`,size:[3,2],solids:[...P(90,34),[14,14,62,3],[68,3,2,2],[55,8,3,1],[44,3,3,4],[23,3,3,2],[52,17,4,2]],carve:[[48,1,19,2],[27,1,16,2]],spikesU:[[48,1,19,1],[27,1,16,1]],spikesD:[[48,13,7,1],[59,13,8,1],[28,13,14,1]],solids2:[[62,1,2,3]],noise:[[39,3,1,10],[31,3,1,10]],oneway:[[8,6,5,1],[2,11,5,1],[16,19,4,1],[23,22,4,1],[16,25,4,1],[21,28,4,1],[78,6,5,1],[84,11,4,1]],ents:[[`laser`,60.2,2,{h:11,on:.8,off:1.2,ph:.2}],[`click`,65.5,7,{x2:61.6,y2:9}],[`fall`,51,7,{w:2}],[`hum`,42.4,8.5],[`mover`,34,6,{w:2.4,x2:36.6,y2:6,per:3}],[`fall`,27.6,5,{w:2}],[`press`,20,3,{h:11,w:2,per:1.9,ph:0}],[`press`,72,3,{h:11,w:2,per:2.1,ph:0}],[`crate`,17,3],[`crate`,56,9],[`crate`,57,9],[`crate`,44,7],[`click`,25,5,{x2:24.4,y2:8}],[`hum`,58.6,10.5],[`hum`,53,23],[`click`,66,17,{x2:60,y2:17}],[`press`,42,17,{h:14,w:2,per:2.2,ph:.5}],[`crate`,70,17],[`crate`,71,17],[`crate`,72,17],[`crate`,53,19],[`crate`,54,19]],reels:[[64,6.6,3,-1,.5],[49,9.5,5,1,-.2],[40,8,3,.9,0],[28,8,3,.9,0],[56,21,8,1.2,0],[28,19,8,1.4,0]]},{id:`furnace`,name:`용해로`,size:[3,2],gray:!0},{id:`mag`,name:`자기화 제단`,size:[3,2],gray:!0,ents:[[`ability`,58,3,{a:`mag`}]]},{id:`press`,name:`압연실`,size:[2,2],gray:!0,ents:[[`deck`,30,3]]},{id:`boss`,name:`소거실`,size:[3,1],solids:[...P(90,17),[28,7,1,7],[67,7,1,7]],oneway:[[34,6,4,1],[58,6,4,1]],windows:[[31,5,34,8]],ents:[[`door`,28,3,{w:1,h:4,key:`in`,open:1}],[`door`,67,3,{w:1,h:4,key:`out`,open:1}],[`boss`,48,9,{x1:29,x2:67}],[`deck`,13,3]]},{id:`flip`,name:`뒤집는 축`,size:[2,3],gray:!0}],be={id:`core`,name:`메탈 코어`,tag:`TYPE IV · METAL`,mapColor:`#c43a30`,enemies:[_e,ve],rooms:ye,palette:{wall:`#4b4346`,wall2:`#3c3538`,deep:`#0c0709`,lip:`#7a6a68`,lip2:`#251c1f`,bg:`#2b1a1a`,bg2:`#1c1114`,fog:`#1a0704`,amb:`#ff9c78`,gnd:`#ff3d0c`,acc:`#ff5a1c`,acc2:`#ff7a1c`,key:`#ffc7a0`,sun:1.7,hemi:1.35},song:{bpm:126,ch:[[40,52,55,59],[40,52,55,59],[36,52,55,60],[39,51,54,59]],drums:2,arp:2,mel:[76,,75,,76,,,,71,,,,,,67,,66,,67,,71,,,,,,,,,,,,]}},xe={type:`walker`,zone:`dock`,size:[1,.85],text:{name:`와우`,def:`테이프 속도가 느리게 출렁이는 결함`,weak:[`spin`,`jump`],desc:`갑판에서 짐을 나르던 운반용 플레이어. 속도 조절기가 고장 난 뒤로 같은 길만 오간다.`,more:`안테나는 아직도 하역 시간표를 받는다. 마지막 하역은 오래전에 끝났다.`},step({walk:e}){e(2.1)}},Se={type:`dropout`,zone:`dock`,size:[1.25,1.15],armored:!0,text:{name:`드롭아웃`,def:`소리가 순간적으로 끊기는 결함`,weak:[`jump`],desc:`앞판이 단단해 스핀을 튕겨 낸다. 돌진이 끝나면 위에서 밟는다.`,more:`앞판 뒤에는 끊긴 소절들이 붙어 있다. 아무에게도 빈틈을 들키고 싶지 않았던 모양이다.`},step({sim:e,e:t,walk:n}){let r=e.p,i=r.x-(t.x+t.w/2),a=Math.abs(r.y-t.y)<2&&Math.abs(i)<9;!t.rush&&a&&t.t>1.2&&(t.rush=1,t.t=0,t.dir=Math.sign(i)||1,e.ev(`growl`,{x:t.x,y:t.y})),t.rush===1?t.t>.45&&(t.rush=2,t.t=0):t.rush===2?(n(7.4),t.t>1.1&&(t.rush=t.t=0)):n(1.3)}},Ce=[{id:`dock`,name:`하역 갑판`,size:[3,2],solids:[...P(90,34),[1,11,17,20],[18,6,2,25],[11,3,3,1],[14,3,3,2],[33,6,5,1],[52,3,4,3],[62,3,6,2],[68,3,6,4],[52,12,12,1],[40,14,9,1],[28,14,10,1],[79,17,10,3]],carve:[[22,1,4,2],[41,1,4,2]],spikesU:[[22,1,4,1],[41,1,4,1]],oneway:[[73,9,5,1],[66,12,5,1],[72,16,5,1],[22,17,4,1],[27,20,4,1],[22,23,4,1],[27,26,4,1],[23,28,4,1]],windows:[[4,5,12,5],[26,6,10,6],[44,17,14,9],[62,18,12,8]],ents:[[`start`,4,3],[`crate`,18,3],[`crate`,18,4],[`crate`,18,5],[`crate`,19,3],[`crate`,19,4],[`crate`,19,5],[`walker`,30,3],[`walker`,37,3],[`crate`,34,7],[`crate`,35,7],[`crate`,36,7],[`tnt`,48,3],[`crate`,49,3],[`crate`,49,4],[`crate`,50,3],[`log`,54,6,{n:0}],[`walker`,71,7],[`walker`,58,13],[`crate`,44,15],[`crate`,45,15],[`crate`,30,15],[`mod`,82,3,{k:`map`}]],reels:[[12,5.5,3,1,.4],[22.3,5.6,4,1.1,0],[33.5,8.6,4,1,0],[41.3,5.6,4,1.1,0],[63,6.6,4,1,0],[74,11.6,3,1,0],[53,14.6,5,1.2,0],[23,20,4,0,2]]},{id:`deck1`,name:`중계 덱 A`,size:[2,1],solids:[...P(60,17),[42,9,9,1]],oneway:[[37,5,3,1]],windows:[[8,6,9,6],[28,6,10,6]],ents:[[`deck`,20,3],[`mod`,30,3,{k:`mixer`}],[`spool`,47,10,{key:`a`}],[`crate`,48,10],[`crate`,49,10],[`crate`,50,10],[`crate`,45,3],[`crate`,46,3]],reels:[[37.3,6.6,3,1,0],[42.3,10.6,4,1,0]]},{id:`crane`,name:`크레인 선로`,size:[2,1],solids:[...P(60,17),[1,9,5,1]],carve:[[14,1,22,2]],spikesU:[[14,1,22,1]],solids2:[[24,1,3,3]],oneway:[[36,11,3,1]],windows:[[14,6,18,6],[47,5,8,6]],ents:[[`mover`,14.5,3,{w:2.6,x2:20.5,y2:3,per:4.4}],[`mover`,27.6,3,{w:2.6,x2:32.6,y2:5,per:4.8}],[`mover`,44.5,3,{w:3,x2:44.5,y2:11.3,per:6}],[`hook`,11,10,{x2:31,y2:10,per:9}],[`scarf`,2,10,{key:`b`}],[`dropout`,25,4],[`walker`,40,3],[`crate`,8,3],[`crate`,9,3],[`crate`,9,4],[`tnt`,50,3],[`crate`,51,3],[`crate`,51,4],[`crate`,36,12],[`crate`,37,12]],reels:[[16,5.4,5,1.2,0],[28.5,5.6,5,1,.4],[45.6,5.5,4,0,1.6]]},{id:`belt`,name:`분류 벨트`,size:[3,2],solids:[...P(90,34),[0,14,62,6],[27,3,4,2],[31,9,5,1],[66,3,5,3],[80,10,8,1],[40,20,3,2]],carve:[[8,1,42,2]],spikesU:[[8,1,42,1]],solids2:[[11,1,6,2],[20,1,5,3],[27,1,4,4],[34,1,11,2],[47,1,13,2]],convL:[[11,2,6,1],[44,19,12,1]],convR:[[20,3,5,1],[34,2,11,1],[14,19,10,1]],oneway:[[74,6,4,1],[74,13,4,1],[65,16,5,1]],windows:[[14,6,10,6],[66,18,16,9],[28,23,10,6]],ents:[[`walker`,14,3,{still:1}],[`laser`,22.5,4,{h:10,on:1.1,off:1.3,ph:0}],[`press`,36,3,{h:11,w:2,per:2.2,ph:0}],[`press`,41,3,{h:11,w:2,per:2.2,ph:1.1}],[`dropout`,53,3],[`walker`,68,6],[`mod`,63,3,{k:`scope`}],[`tnt`,28,5],[`crate`,29,5],[`crate`,73,3],[`crate`,74,3],[`crate`,74,4],[`crate`,32,10],[`crate`,33,10],[`crate`,34,10],[`bounce`,30,5],[`track`,35,10,{k:`bass`}],[`walker`,18,20],[`press`,28,20,{h:11,w:2,per:2.4,ph:.6}],[`dropout`,34,20],[`crate`,40,22],[`crate`,41,22],[`walker`,50,20],[`tnt`,57,20],[`crate`,58,20],[`crate`,59,20],[`crate`,82,11],[`crate`,83,11]],reels:[[11.5,5.8,5,1,0],[25,6.5,2,1,0],[38.4,4.2,3,.6,0],[45,5.4,2,1,0],[74.3,7.6,4,1,0],[14.5,22,8,1.1,0],[44.5,22,8,1.1,0]]},{id:`archive`,name:`테이프 보관소`,size:[2,2],solids:[...P(60,34),[19,11,13,1],[35,11,3,1],[38,3,2,9],[38,16,2,15],[40,11,4,1],[51,14,8,1],[51,23,8,1]],oneway:[[17,5,4,1],[13,8,4,1],[40,5,3,1],[46,8,3,1],[46,14,4,1],[41,17,4,1],[46,20,4,1],[41,23,4,1],[46,26,3,1],[42,28,3,1]],windows:[[21,15,14,9],[3,14,8,9]],ents:[[`door`,38,12,{w:2,h:4,key:`arch`}],[`switch`,33.05,3,{door:`arch`,time:1.9}],[`switch`,42.5,12,{door:`arch`,time:3}],[`ability`,28,3,{a:`rew`}],[`deck`,22,3],[`mod`,8,3,{k:`manual`}],[`walker`,15,3],[`crate`,5,3],[`crate`,6,3],[`crate`,20,12],[`crate`,21,12],[`crate`,42,3],[`crate`,43,3],[`walker`,48,3],[`walker`,55,15],[`crate`,57,15],[`crate`,58,15],[`track`,54,24,{k:`magnet`}],[`crate`,56,24],[`crate`,57,24]],reels:[[17.3,6.6,3,1,0],[13.3,9.6,3,1,0],[33.2,6,4,0,1.7],[46.3,15.6,3,1,0],[41.3,18.6,3,1,0],[46.3,21.6,3,1,0],[41.3,24.6,3,1,0]]},{id:`manifest`,name:`송장 보관실`,size:[2,1],solids:[...P(60,17),[1,3,3,11],[44,8,9,1]],windows:[[31,9,10,4]],oneway:[[9,11,4,1],[19,11,3,1],[40,5,4,1]],ents:[[`mover`,2,5.4,{w:3,x2:6.4,y2:5.4,per:4}],[`mover`,6.4,8.4,{w:3,x2:2,y2:8.4,per:4}],[`mover`,19,5.4,{w:3,x2:19,y2:10.4,per:5}],[`walker`,38,3],[`walker`,46,3],[`press`,33,3,{h:11,w:2,per:2.6,ph:0}],[`walker`,47,9],[`crate`,10,12],[`crate`,11,12],[`crate`,50,9],[`crate`,51,9],[`crate`,52,9],[`crate`,51,10],[`tnt`,49,9],[`crate`,6,3],[`crate`,7,3]],reels:[[5,7,4,1,.2],[8,10,3,1,0],[20.2,7,4,0,1.4],[44.5,10.4,4,1,0]]},{id:`lift`,name:`화물 승강로`,size:[4,1],solids:[...P(120,17),[54,10,9,1],[82,3,3,2],[85,3,3,4]],carve:[[16,1,24,2]],spikesU:[[16,1,24,1]],solids2:[[21,1,2,7],[29,1,2,10],[38,1,2,6]],oneway:[[104,11,4,1],[41,4,3,1],[89,4,3,1]],windows:[[4,5,9,6],[64,5,14,6],[106,4,9,5]],ents:[[`mover`,17,3,{w:3,x2:17,y2:7.6,per:4.6}],[`mover`,24.5,10.4,{w:3,x2:24.5,y2:4,per:5.2}],[`mover`,33,10.4,{w:3,x2:33,y2:4,per:4.6}],[`walker`,47,3],[`walker`,56,3],[`walker`,58,3],[`crate`,64,3],[`crate`,65,3],[`tnt`,50,3],[`crate`,51,3],[`hook`,48,10],[`spool`,60,11,{key:`c`}],[`crate`,57,11],[`crate`,58,11],[`dropout`,91,3],[`mover`,98.4,3,{w:3,x2:98.4,y2:11.3,per:6}],[`crate`,86,7],[`crate`,87,7],[`crate`,109,3],[`crate`,110,3],[`crate`,110,4]],reels:[[18.4,5,4,0,1.2],[25.9,6,4,0,1.4],[34.4,6,4,0,1.4],[83,6.6,3,1,1],[99.8,5.5,4,0,1.6]]},{id:`secret2`,name:`고장 난 녹음실`,size:[2,1],solids:[...P(60,17),[44,3,4,7],[14,3,11,7]],carve:[[25,1,19,2]],spikesU:[[25,1,19,1]],oneway:[[50,5,4,1],[48,8,3,1],[10,5,4,1],[11,8,3,1]],windows:[[28,9,13,4]],ents:[[`bouncepad`,40,4],[`bouncepad`,35,5],[`bouncepad`,30,4],[`laser`,37,2,{h:12,on:.7,off:1,ph:0}],[`laser`,32,2,{h:12,on:.7,off:1,ph:.85}],[`cell`,21,10,{key:`b`}],[`log`,18,10,{n:4}],[`crate`,15,10],[`crate`,16,10]],reels:[[40.2,9.5,3,0,1],[35.2,10.5,3,0,1],[30.2,9.5,3,0,1]]}],we={id:`dock`,name:`하역 갑판`,tag:`TYPE I · NORMAL`,mapColor:`#e2622b`,enemies:[xe,Se],rooms:Ce,palette:{wall:`#cdb48a`,wall2:`#b99c72`,deep:`#2a1a17`,lip:`#e2622b`,lip2:`#5a3828`,bg:`#6b4a38`,bg2:`#55382c`,fog:`#2a1712`,amb:`#ffd9ae`,gnd:`#3a1d14`,acc:`#ff8a3c`,acc2:`#e7ab3c`,key:`#ffe2bd`,sun:2.7,hemi:1.15},song:{bpm:104,ch:[[45,57,60,64],[45,57,60,64],[41,57,60,65],[43,59,62,67]],drums:1,arp:1,mel:[69,,,72,,,76,,,,74,,72,,,,69,,,67,,,69,,,,,,,,,,]}},Te={id:`hub`,name:`릴 샤프트`,tag:`REEL HUB`,mapColor:`#a08a1e`,enemies:[],rooms:[{id:`shaft`,name:`릴 샤프트`,size:[2,4],solids:[...P(60,68),[0,34,60,2],[26,8,6,1],[17,8,6,1],[9,13,5,1],[0,17,10,3],[50,17,10,3],[1,36,7,6],[12,41,4,1],[1,45,6,1],[7,50,5,1],[1,53,3,1],[20,56,8,1],[10,61,6,1],[24,43,4,1],[28,41,2,24],[50,36,9,1]],carve:[[10,1,7,2],[24,34,4,2]],spikesU:[[10,1,7,1],[12,42,1,1]],spikesD:[[10,49,2,1]],oneway:[[36,5,5,1],[13,16,4,1],[12,22,4,1],[34,26,5,1],[27,29,4,1],[24,32,4,1],[24,35,4,1],[19,38,3,1],[43,39,5,1],[35,42,5,1],[43,45,5,1],[52,48,6,1],[42,51,6,1],[32,54,6,1],[40,57,5,1],[46,60,5,1],[41,62,4,1]],windows:[[33,9,14,10],[9,53,10,7]],ents:[[`bounce`,19,9],[`mover`,18,23.5,{w:3,x2:28,y2:23.5,per:5}],[`laser`,32.5,20,{h:14,on:.7,off:1.7,ph:0}],[`bounce`,5,46],[`mover`,17,44.5,{w:2.6,x2:8,y2:44.5,per:5}],[`laser`,7,42,{h:8,on:.7,off:1.9,ph:.4}],[`fall`,15,52,{w:2}],[`fall`,19,53,{w:2}],[`crate`,21,57],[`crate`,22,57],[`crate`,23,57],[`bounce`,26,57],[`spool`,24.3,44,{key:`b`}],[`crate`,26,44],[`crate`,27,44],[`crate`,53,49],[`crate`,54,49],[`crate`,28,9],[`crate`,29,9]],reels:[[36.5,6.8,4,1,0],[19.4,12,4,0,1.2],[20,25.6,6,1.6,0],[9,46.4,5,1.4,0],[5.2,49.5,4,0,1.1],[11,63,4,1,0],[35.5,44,4,1,0],[42.5,53,5,1,0],[40.5,59,4,1,0]]},{id:`winder`,name:`감는 릴`,size:[2,3],gray:!0}],palette:{wall:`#9d9a62`,wall2:`#86844f`,deep:`#1b1c0e`,lip:`#f0c63a`,lip2:`#4a4a24`,bg:`#4a4c2a`,bg2:`#363a20`,fog:`#17190c`,amb:`#f3eeb0`,gnd:`#22240f`,acc:`#ffe169`,acc2:`#efe0c0`,key:`#fff6cf`,sun:2.5,hemi:1.1},song:{bpm:96,ch:[[43,58,62,65],[43,58,62,65],[48,55,60,63],[41,57,60,65]],drums:1,arp:1,mel:[70,,,69,,,67,,65,,,62,,,,,67,,,65,,,63,,62,,,,,,,,]}},Ee={type:`feedback`,zone:`server`,size:[1,.8],spiky:!0,text:{name:`피드백`,def:`나간 소리가 되돌아와 커지는 울림`,weak:[`spin`],desc:`자기 소리를 되먹어 바늘이 돋았다. 밟으면 다친다. 옆에서 스핀으로 친다.`,more:`처음 지른 소리는 “거기 누구 있어요?”였다. 돌아온 대답도 자기 목소리였다.`},step({walk:e}){e(1.5)}},et={type:`flutter`,zone:`server`,size:[1.1,.7],text:{name:`플러터`,def:`테이프 속도가 빠르게 떨리는 결함`,weak:[`spin`,`jump`],desc:`빠져나온 테이프를 날개로 쓴다. 몸을 떨면 곧 내리꽂는다.`,more:`날개에 남은 녹음은 여름 매미 소리다. 우주에서는 들을 일이 없는 소리.`},step({sim:e,e:t,dt:n}){let r=e.p,i=r.x-t.x-t.w/2,a=r.y+.6-t.y-t.h/2;if(t.st===0)t.x+=(t.x0-t.x)*2*n,t.y+=(t.y0+Math.sin(t.t*3)*.4-t.y)*4*n,t.t>1&&!e.atDoor&&Math.hypot(i,a)<7.5&&a<1&&(t.st=1,t.t=0,e.ev(`screech`,{x:t.x,y:t.y}));else if(t.st===1){if(t.x-=Math.sign(i)*1.2*n,t.y+=1.4*n,t.t>.42){let e=Math.hypot(i,a)||1;t.vx=i/e*11,t.vy=a/e*11,t.st=2,t.t=0}}else{let r=t.x+t.vx*n,i=t.y+t.vy*n;e.W.at(r+t.w/2,i+t.h/2)===_.AIR&&(t.x=r,t.y=i),t.vx*=.985,t.vy<6&&(t.vy+=14*n),t.t>.85&&(t.st=t.t=0)}t.dir=i<0?-1:1}},tt={type:`hiss`,zone:`server`,size:[.9,1],clear:15,text:{name:`히스`,def:`녹음 바탕에 깔리는 높은 잡음`,weak:[`spin`],desc:`소리 덩어리를 쏜다. 스핀으로 맞받아치면 그대로 돌아간다.`,more:`원래는 안내 방송 스피커였다. 이제 같은 말을 되풀이할 뿐이다. “쉬이이이.”`},step({sim:e,e:t}){let n=e.p,r=t.x+.45,i=t.y+.6,a=Math.hypot(n.x-r,n.y+.6-i);t.dir=n.x<r?-1:1,a<14&&t.t>1.9&&!e.atDoor&&(t.t=0,e.shoot(r+t.dir*.5,i,(n.x-r)/a*7,(n.y+.6-i)/a*7))}},nt=[{id:`deck2`,name:`중계 덱 B`,size:[2,1],solids:[...P(60,17),[24,8,8,1]],windows:[[44,6,10,6]],ents:[[`deck`,40,3],[`mod`,17,3,{k:`slides`}],[`log`,28,9,{n:1}],[`track`,26,9,{k:`blank`}],[`crate`,24,9],[`crate`,31,9],[`crate`,10,3],[`crate`,11,3]],reels:[[24.5,10.8,7,1,0]]},{id:`server`,name:`서버 회랑`,size:[3,2],solids:[...P(90,34),[14,14,62,3],[60,3,3,2],[46,3,4,3],[29,3,3,2],[23,8,5,1],[44,17,3,3],[66,17,2,2]],carve:[[64,1,5,2],[51,1,8,2],[33,1,12,2]],spikesU:[[64,1,5,1],[51,1,8,1],[33,1,12,1]],spikesD:[[51,13,8,1]],oneway:[[78,6,4,1],[83,11,5,1]],noise:[[56,17,1,14]],windows:[[34,6,9,6],[2,14,9,9],[78,17,9,9]],ents:[[`flutter`,61,9],[`hiss`,48,6],[`track`,46.2,6,{k:`cancel`}],[`mover`,56.6,5,{w:2.4,x2:53,y2:5,per:3.4}],[`flutter`,39,9],[`fall`,42,4,{w:2}],[`fall`,38,5,{w:2}],[`fall`,34.5,4,{w:2}],[`laser`,40.7,3,{h:11,on:.8,off:1.5,ph:0}],[`feedback`,25,3],[`log`,25,9,{n:2}],[`crate`,27,9],[`crate`,23,9],[`crate`,19,3],[`crate`,19,4],[`tnt`,20,3],[`bounce`,27,3],[`crate`,79,3],[`crate`,80,3],[`feedback`,71,17],[`flutter`,60,24],[`hiss`,45,20],[`feedback`,33,17],[`crate`,18,17],[`crate`,19,17],[`crate`,20,17],[`crate`,19,18],[`tnt`,24,17]],reels:[[64.5,5.6,5,1,0],[52,7.4,6,1,0],[34,7.4,4,3,.2],[57.5,20,8,1,0],[28,19,10,1.2,0]]},{id:`arena`,name:`빨리감기 챔버`,size:[2,2],solids:[...P(60,34),[14,7,2,24],[24,6,4,1],[44,6,4,1],[33,9,6,1],[9,7,5,1],[1,12,5,1],[8,16,6,1],[1,17,6,3]],noise:[[14,3,2,4]],windows:[[20,12,34,9]],ents:[[`arena`,0,0,{x1:18,x2:54,key:`ff`,waves:[[[`feedback`,24,3],[`feedback`,45,3]],[[`flutter`,24,11],[`flutter`,45,11]],[[`feedback`,22,3],[`feedback`,46,3],[`flutter`,35.5,13]]]}],[`door`,58,3,{w:1,h:4,key:`ff`,open:1}],[`ability`,35.5,3,{a:`dash`,arena:`ff`}],[`crate`,10,8],[`crate`,11,8]],reels:[[8,4,8,1.2,0],[2,14.6,3,1,0]]},{id:`drop`,name:`낙하 통로`,size:[2,2],solids:[...P(60,34),[20,15,39,2],[52,17,7,3],[30,3,1,8],[31,9,5,2],[43,8,3,1],[53,6,3,1],[43,3,3,1],[24,3,6,4],[21,3,3,2],[9,12,6,1],[1,8,6,1]],carve:[[31,1,24,2]],spikesU:[[31,1,24,1]],spikesD:[[37,14,5,1]],noise:[[44,9,2,6]],solids2:[[43,1,3,3]],oneway:[[32,26,8,1],[40,21,4,1],[26,9,4,1]],windows:[[4,18,12,9]],ents:[[`laser`,49.5,2,{h:13,on:.8,off:1.2,ph:0}],[`mover`,39,4,{w:2.4,x2:39,y2:4,per:4}],[`crate`,44,4],[`crate`,54,7],[`hiss`,22,17],[`feedback`,6,9],[`crate`,2,9],[`crate`,3,9],[`tnt`,46,17],[`crate`,47,17],[`crate`,48,17]],reels:[[37,11.7,6,1,0],[47.5,10.6,5,1,-.3],[34,28.6,4,1,0],[10,14.6,5,1,0]]},{id:`tunnel`,name:`노이즈 터널`,size:[4,1],solids:[...P(120,17),[30,3,2,2],[8,7,5,1],[38,6,3,1],[70,3,4,2],[77,3,4,4],[90,3,6,3]],carve:[[33,1,20,2],[82,1,7,2]],spikesU:[[33,1,20,1],[82,1,7,1]],solids2:[[41,1,3,2]],noise:[[36,3,1,11],[47,3,1,11],[85,3,1,11]],oneway:[[58,5,4,1],[63,8,4,1],[58,11,4,1]],windows:[[2,5,5,7],[14,5,14,7],[50,6,6,6],[96,6,14,6]],ents:[[`deck`,5,3],[`feedback`,15,3],[`feedback`,26,3],[`hiss`,30.5,5],[`crate`,9,8],[`crate`,10,8],[`tnt`,55,3],[`crate`,56,3],[`flutter`,44,9],[`track`,39.2,7,{k:`echo`}],[`crate`,71,5],[`crate`,72,5],[`hiss`,79,7],[`flutter`,84,10],[`feedback`,91,6],[`laser`,110,3,{h:11,on:.8,off:1.1,ph:0}],[`crate`,106,3],[`crate`,107,3]],reels:[[18,6,4,1,0],[34,5.5,7,1.8,0],[82,6,6,1.2,0],[90.5,7.6,5,1,0]]},{id:`coolant`,name:`냉각 통로`,size:[4,1],solids:[...P(120,17),[1,9,6,1],[88,3,3,2],[91,3,3,4]],carve:[[13,1,38,2]],spikesU:[[13,1,38,1]],convL:[[68,2,17,1]],oneway:[[95,8,4,1],[104,5,4,1],[104,11,4,1]],windows:[[8,5,14,7],[28,5,14,7],[70,6,14,6]],ents:[[`hook`,12,8],[`hook`,21,9],[`hook`,30,8],[`hook`,39,9],[`hook`,47,8],[`cell`,2,10,{key:`d`}],[`flutter`,34.5,6],[`laser`,72,3,{h:11,on:.9,off:1.3,ph:0}],[`laser`,79,3,{h:11,on:.9,off:1.3,ph:1.1}],[`feedback`,86,3],[`hiss`,84,3],[`flutter`,88,10],[`crate`,55,3],[`crate`,56,3],[`crate`,92,7],[`crate`,93,7],[`tnt`,97,3],[`crate`,98,3],[`crate`,110,3],[`crate`,111,3]],reels:[[11,5,4,1,0],[20,6,4,1,0],[29,5,4,1,0],[38,6,4,1,0],[73.5,5.4,5,1,0],[95.4,9.8,3,1,0]]},{id:`exchange`,name:`교환실`,size:[2,2],solids:[...P(60,34),[18,8,26,1],[16,14,12,1],[0,17,10,3],[35,16,23,1],[44,24,14,1]],carve:[[24,1,12,2]],spikesU:[[24,1,12,1]],oneway:[[13,5,4,1],[45,5,4,1],[30,11,3,1],[12,17,3,1]],noise:[[31,9,1,2],[31,12,1,19]],windows:[[3,5,8,8],[12,21,15,8],[47,18,9,5],[47,5,9,9]],ents:[[`mover`,24.4,3,{w:2.6,x2:33,y2:3,per:4.6}],[`mover`,28.4,15,{w:2.4,x2:32,y2:15,per:3.6}],[`feedback`,24,9],[`feedback`,21,15],[`hiss`,40,17],[`flutter`,46,21],[`laser`,38,9,{h:7,on:.8,off:1.4,ph:0}],[`crate`,41,9],[`crate`,42,9],[`crate`,42,10],[`crate`,53,17],[`crate`,54,17],[`tnt`,52,17],[`crate`,55,17],[`hook`,41,23],[`crate`,52,25],[`crate`,53,25],[`crate`,54,25],[`crate`,53,26]],reels:[[25,5.4,9,1,0],[20,11,4,1,0],[44,18.8,6,1,0],[46,26.6,6,1,0]]},{id:`secret1`,name:`녹음되지 않은 방`,size:[1,2],solids:[[0,0,30,11],[0,24,30,10],[0,0,1,34],[29,0,1,34],[25,18,4,2],[17,16,2,1],[8,19,3,1],[1,17,4,1]],carve:[[1,10,28,1]],spikesU:[[1,10,28,1]],noise:[[21,11,1,13],[13,11,1,13]],ents:[[`cell`,3,18,{key:`a`}],[`laser`,6.5,11,{h:13,on:.9,off:.9,ph:0}],[`crate`,9,20],[`crate`,1,18]],reels:[[15,19,4,1.8,.3]]}],rt={id:`server`,name:`크롬 서버실`,tag:`TYPE II · CHROME`,mapColor:`#1f9f97`,enemies:[Ee,et,tt],rooms:nt,palette:{wall:`#cfdde0`,wall2:`#b4c8cd`,deep:`#071a22`,lip:`#eafcff`,lip2:`#1d4954`,bg:`#12323d`,bg2:`#0b2430`,fog:`#051820`,amb:`#a9e6f5`,gnd:`#06303a`,acc:`#35e6ff`,acc2:`#35c9dd`,key:`#e6fbff`,spike:`#ff8a5c`,sun:2.2,hemi:1},song:{bpm:112,ch:[[38,57,60,65],[46,58,62,65],[36,55,60,64],[45,57,61,64]],drums:1,arp:2,mel:[,,77,,76,,,74,,,69,,,,72,,,,74,,70,,,,,,,,,,,,]}},it={type:`chewed`,zone:`wet`,size:[1.2,1.2],text:{name:`씹힌 릴`,def:`기계가 테이프를 물고 놓지 않는 결함`,weak:[`spin`,`jump`],desc:`캡스턴에 테이프가 엉켜 끝없이 흔들린다. 떼어 내면 빈 캡스턴이 남는다.`,more:`물린 테이프를 펴 보면 같은 하루가 녹음되어 있다. 누군가 매일 여기 들러 “아직 있니” 하고 물었다.`},step({e}){let t=e.len??4.2,n=Math.sin(e.t*(e.hard?3.1:2.4)+e.x0)*1.02;e.a=n,e.x=e.x0+.5+Math.sin(n)*t-e.w/2,e.y=e.y0+.5-Math.cos(n)*t-e.h/2}},at={type:`puff`,zone:`wet`,size:[1.3,1.1],text:{name:`몰드`,def:`습한 곳의 테이프에 피는 곰팡이`,weak:[`spin`,`jump`],desc:`부풀었다가 포자를 뿜는다. 구름은 한참 떠 있지만, 목도리를 휘두르면 흩어진다.`,more:`포자가 터질 때 아주 작게 소리가 난다. 이 보관고에서 마지막으로 재생된 자장가의 앞 소절이다.`},step({sim:e,e:t,dt:n,ghost:r,spin:i,body:a}){let o=t.x+t.w/2,s=Math.hypot(e.p.x-o,e.p.y-t.y)<11;if(t.st===0&&t.t>(t.hard?1.6:2.4)&&s&&!e.atDoor)t.st=1,t.t=0;else if(t.st===1&&t.t>.6){t.st=t.t=0;let n=Math.max(-1,Math.min(1,(e.p.x-o)/4));t.cl={x:o+n*.6,y:t.y+1.5,vx:n*2.6,vy:1.5,t:0},e.ev(`puff`,{x:o,y:t.y+1.2})}let c=t.cl;if(!c)return;c.t+=n,c.x+=c.vx*n,c.y+=c.vy*n,c.vx*=1-1.1*n,c.vy*=1-1.5*n;let l=Math.min(1.25,.5+c.t*1.6);c.r=l,i&&S(i,{x:c.x-l,y:c.y-l,w:l*2,h:l*2})?(t.cl=null,e.ev(`clearAir`,{x:c.x,y:c.y})):c.t>3?t.cl=null:!r&&c.t>.2&&S(a,{x:c.x-l*.65,y:c.y-l*.65,w:l*1.3,h:l*1.3})&&e.hurt(c.x,1,`puff`)}},ot={type:`shed`,zone:`wet`,size:[1.1,.9],text:{name:`늘어붙이`,def:`습기를 먹은 접착층이 녹아 헤드에 들러붙는 결함`,weak:[`spin`,`jump`],desc:`제 테이프로 천장에 매달려 있다. 부르르 떨면 떨어진다. 바닥에 퍼져 있는 동안이 기회다.`,more:`보관고의 녹음은 전부 살아 있었다. 다만 서로 붙어 버려서, 한 사람의 목소리만 골라 들을 수 없었다.`},step({sim:e,e:t,dt:n}){let r=e.p,i=t.hard?1.35:1,a=r.x-t.x-t.w/2;if(t.st===0)t.y=t.y0,t.t>.4&&!e.atDoor&&Math.abs(a)<1.9&&r.y<t.y&&t.y-r.y<14&&(t.st=1,t.t=0,e.ev(`ooze`,{x:t.x,y:t.y}));else if(t.st===1)t.t>.42/i&&(t.st=2,t.t=t.vy=0);else if(t.st===2){t.vy=Math.max(-19,t.vy-62*n);let r=t.y+t.vy*n,i=e.W.at(t.x+t.w/2,r);i===_.SPIKE_U||r<t.room.y+1.4?(t.y=r,t.t>.3&&(t.st=4)):i!==_.AIR&&i!==_.NOISE?(t.y=Math.floor(r)+1,t.st=3,t.t=t.vy=0,e.ev(`splat`,{x:t.x+t.w/2,y:t.y})):t.y=r}else t.st===3?t.t>1.7/i&&(t.st=4):(t.y=Math.min(t.y0,t.y+4.6*i*n),t.y>=t.y0&&(t.st=t.t=0))}},st=[{id:`wetlock`,name:`습기 계단`,size:[2,2],solids:[...P(60,34),[0,17,10,3],[13,14,9,1],[24,11,10,1],[36,8,10,1],[26,19,4,1],[50,18,9,1]],carve:[[22,1,20,2]],spikesU:[[22,1,20,1]],solids2:[[27,1,3,3],[34,1,3,3]],oneway:[[47,5,4,1],[10,17,3,1]],windows:[[12,21,12,8],[2,5,9,8],[47,21,10,7]],ents:[[`drip`,11,3,{h:28}],[`shed`,27,18],[`shed`,40,7],[`shed`,28,10],[`puff`,41,9],[`hook`,34,19],[`hook`,43,20],[`log`,54,19,{n:6}],[`crate`,52,19],[`crate`,56,19],[`crate`,18,15],[`crate`,19,15],[`crate`,4,3],[`crate`,5,3],[`crate`,5,4],[`crate`,52,3],[`crate`,53,3]],reels:[[14,16.6,4,1,0],[25,13.6,5,1,0],[37,10.6,4,1,0],[23.4,5,4,1,0],[33,16.6,4,1,0]]},{id:`flooded`,name:`침수 서가`,size:[2,2],solids:[...P(60,34),[8,26,12,1],[1,14,9,1],[22,20,6,1],[47,20,12,1],[19,11,7,1],[38,27,5,1]],carve:[[24,1,32,2]],spikesU:[[24,1,32,1]],solids2:[[39,1,5,2],[55,1,2,2]],oneway:[[13,28,6,1],[21,23,5,1],[14,17,5,1],[11,14,4,1],[12,8,5,1],[18,5,4,1]],windows:[[2,17,9,7],[30,8,14,9],[46,6,10,9]],ents:[[`strap`,24,3,{w:15,l:1,r:1}],[`strap`,44,3,{w:11,l:1,r:1}],[`strap`,28,21,{w:19,l:1,r:1,slack:9}],[`shed`,40,26],[`shed`,23,10],[`puff`,3,15],[`puff`,51,21],[`log`,56,21,{n:7}],[`drip`,36,3,{h:28,on:1.6,off:1.6,ph:0}],[`crate`,9,27],[`crate`,10,27],[`crate`,1,15],[`crate`,2,15],[`crate`,4,3],[`crate`,5,3],[`crate`,5,4],[`crate`,57,21]],reels:[[27,4.6,8,1.2,0],[44.5,4.6,6,1.4,0],[31,22.6,10,1.4,0]]},{id:`drain`,name:`배수로`,size:[2,1],solids:[...P(60,17),[25,3,3,2]],carve:[[13,1,6,2],[34,1,13,2]],spikesU:[[13,1,6,1],[34,1,13,1]],convL:[[19,2,6,1],[28,2,5,1]],oneway:[[14,6,4,1],[28,8,5,1]],windows:[[5,6,8,6],[22,8,12,5],[40,6,12,6]],ents:[[`strap`,34,3,{w:13,l:1,r:1}],[`chewed`,22,11],[`shed`,40,13],[`drip`,30,3,{h:11,on:1.3,off:1.5,ph:0}],[`crate`,15,7],[`crate`,16,7],[`crate`,30,9],[`crate`,31,9],[`crate`,29,9],[`crate`,52,3],[`crate`,53,3]],reels:[[13.5,5,5,1,0],[21,5.4,4,1,0],[36.4,4.8,7,1.2,0]]},{id:`mold`,name:`곰팡이 온실`,size:[2,2],solids:[...P(60,34),[14,5,9,1],[26,8,10,1],[40,11,10,1],[36,17,10,1],[20,20,12,1],[0,17,10,3],[23,26,5,1]],oneway:[[51,14,4,1],[47,14,3,1],[13,17,4,1],[34,23,5,1],[29,26,4,1],[35,28,5,1]],windows:[[2,5,10,11],[24,11,14,6],[42,20,14,10],[12,23,9,7]],ents:[[`puff`,30,9],[`puff`,44,12],[`puff`,40,18],[`puff`,25,21],[`puff`,40,3],[`shed`,29,7],[`shed`,43,10],[`shed`,41,16],[`crate`,19,6],[`crate`,20,6],[`crate`,48,12],[`crate`,53,3],[`crate`,54,3],[`crate`,54,4],[`crate`,24,27],[`crate`,25,27],[`crate`,37,18]],reels:[[15,7.6,5,1,0],[27,10.8,3,1,0],[33,10.8,3,1,0],[51.4,16.6,3,1,0],[21,22.6,3,1,0],[28,22.6,3,1,0],[35.4,25,3,1,0]]},{id:`tangle`,name:`얽힌 릴`,size:[2,1],solids:[...P(60,17),[33,3,3,7]],carve:[[14,1,8,2]],spikesU:[[14,1,8,1]],oneway:[[45,5,4,1],[40,8,4,1],[40,11,4,1]],windows:[[3,6,10,6],[48,6,8,6]],ents:[[`ability`,7,3,{a:`wire`}],[`hook`,17,8],[`hook`,28,9],[`chewed`,28,9],[`crate`,25,3],[`crate`,2,3],[`crate`,3,3],[`crate`,2,4],[`crate`,50,3],[`crate`,51,3]],reels:[[15.5,5.4,5,1,0],[29,11.4,5,1,0],[45.4,7.4,3,1,0]]},{id:`dehum`,name:`제습기실`,size:[2,2],solids:[...P(60,34),[49,12,10,1],[16,22,12,1],[1,15,6,1]],carve:[[10,1,26,2]],spikesU:[[10,1,26,1]],windows:[[8,10,22,9],[38,18,14,10]],ents:[[`hook`,13,8],[`hook`,21,9],[`hook`,30,8],[`drip`,25,3,{h:19,on:1.5,off:1.5,ph:0}],[`hook`,45,9],[`hook`,43,17],[`hook`,33,20],[`chewed`,43,17],[`shed`,24,21],[`puff`,53,13],[`puff`,24,23],[`cell`,18,23,{key:`c`}],[`drip`,38,3,{h:28,on:1.2,off:1.6,ph:.6}],[`hook`,11,19],[`crate`,2,16],[`crate`,3,16],[`crate`,4,16],[`crate`,3,17],[`crate`,56,13],[`crate`,57,13]],reels:[[12,5,4,1,0],[20,6,4,1,0],[29,5,4,1,0],[42,14,4,1,0],[32,17,4,1,0]]},{id:`deck4`,name:`중계 덱 D`,size:[2,2],solids:[...P(60,34),[47,10,12,1],[24,18,10,1],[49,27,10,1]],oneway:[[46,28,3,1]],windows:[[6,7,14,9],[36,14,10,9],[6,20,14,9]],ents:[[`deck`,16,3],[`hook`,43,8],[`hook`,40,17],[`hook`,40,26],[`crate`,26,19],[`crate`,27,19],[`crate`,26,20],[`crate`,55,11],[`crate`,56,11],[`crate`,56,28],[`crate`,57,28],[`crate`,6,3],[`crate`,7,3]],reels:[[42,5.4,4,1,0],[38.5,14,4,1,0],[38.5,22,4,1,0],[51,13.4,4,1,0]]}],ct={dock:we,server:rt,hub:Te,wet:{id:`wet`,name:`습식 보관고`,tag:`STICKY SHED`,mapColor:`#4d7f4a`,enemies:[ot,at,it],rooms:st,palette:{wall:`#8f9c86`,wall2:`#788671`,deep:`#10180f`,lip:`#b8d06a`,lip2:`#36452f`,bg:`#2c3a2c`,bg2:`#212e24`,fog:`#0c140d`,amb:`#cfe8b8`,gnd:`#14251a`,acc:`#a8e05a`,acc2:`#6fb0a0`,key:`#eaf7d8`,sun:2,hemi:1.1},song:{bpm:80,ch:[[38,53,57,60],[38,53,57,60],[34,53,58,62],[36,52,55,60]],drums:0,arp:1,mel:[69,,,,,,65,,,,,,,,,,67,,,,,,64,,,,,,,,,,]}},anechoic:g,antenna:F,core:be},lt=Object.fromEntries(Object.values(ct).flatMap(e=>e.enemies).map(e=>[e.type,e])),L,ut,dt,ft,pt,mt,ht,gt=!0,R=e=>440*2**((e-69)/12);function _t(){if(L){L.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;L=new e,ut=L.createGain(),ut.gain.value=.8;let t=L.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,ut.connect(t).connect(L.destination),dt=L.createGain(),dt.gain.value=.85,dt.connect(ut),ft=L.createGain(),ft.gain.value=.42,pt=L.createBiquadFilter(),pt.type=`lowpass`,pt.frequency.value=9e3,ft.connect(pt).connect(ut),mt=L.createDelay(1),mt.delayTime.value=.27;let n=L.createGain();n.gain.value=.34;let r=L.createBiquadFilter();r.type=`lowpass`,r.frequency.value=2300;let i=L.createGain();i.gain.value=.3,mt.connect(r).connect(n).connect(mt),r.connect(i).connect(ut),ht=L.createBuffer(1,L.sampleRate*2,L.sampleRate);let a=ht.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;let o=L.createBufferSource();o.buffer=ht,o.loop=!0;let s=L.createBiquadFilter();s.type=`highpass`,s.frequency.value=4500;let c=L.createGain();c.gain.value=.006,o.connect(s).connect(c).connect(ft),o.start(),hn()}var vt=e=>{ut&&ut.gain.setTargetAtTime(e?0:.8,L.currentTime,.02)},yt=!1,bt=!1,xt=()=>ft?.gain.setTargetAtTime(!gt||bt?0:yt?.62:.42,L.currentTime,.05),St=e=>{bt!==e&&(bt=e,xt())},Ct=e=>{gt=e,xt()},wt=e=>{L&&(e?L.suspend():L.resume())};function z(e){let t=L.currentTime+(e.at||0),n=L.createOscillator(),r=L.createGain();n.type=e.type||`square`,n.frequency.setValueAtTime(e.f,t),e.f2&&n.frequency.exponentialRampToValueAtTime(Math.max(12,e.f2),t+e.t),e.det&&(n.detune.value=e.det),r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(e.g??.2,t+(e.a??.004)),r.gain.exponentialRampToValueAtTime(8e-4,t+e.t);let i=n;if(e.lp){let r=L.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(e.lp,t),e.lp2&&r.frequency.exponentialRampToValueAtTime(e.lp2,t+e.t),r.Q.value=e.q??1,n.connect(r),i=r}i.connect(r).connect(e.out||dt),e.wet&&r.connect(mt),n.start(t),n.stop(t+e.t+.03)}function B(e){let t=L.currentTime+(e.at||0),n=L.createBufferSource(),r=L.createGain(),i=L.createBiquadFilter();n.buffer=ht,n.loop=!0,i.type=e.ft||`bandpass`,i.frequency.setValueAtTime(e.f,t),e.f2&&i.frequency.exponentialRampToValueAtTime(e.f2,t+e.t),i.Q.value=e.q??1,r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(e.g??.3,t+(e.a??.003)),r.gain.exponentialRampToValueAtTime(8e-4,t+e.t),n.connect(i).connect(r).connect(e.out||dt),e.wet&&r.connect(mt),n.start(t,Math.random()*1.5),n.stop(t+e.t+.03)}var Tt=(e=0,t=.3)=>{B({f:1900,t:.035,g:t,at:e}),z({f:190,f2:80,t:.07,type:`triangle`,g:t*1.2,at:e}),B({f:4200,t:.02,g:t*.6,at:e+.045})},Et=0,en=0,tn=0,nn=null,rn={step(){tn^=1,B({f:tn?900:1200,t:.04,g:.07,q:2}),z({f:tn?120:140,f2:70,t:.04,type:`triangle`,g:.09})},jump(){z({f:260,f2:620,t:.13,g:.1,type:`square`,lp:2600}),B({f:1500,t:.05,g:.08})},djump(){z({f:420,f2:1100,t:.15,g:.1,type:`square`,lp:3800,wet:1}),z({f:640,f2:1500,t:.15,g:.06,type:`sawtooth`,at:.035,wet:1}),B({f:3e3,f2:7e3,t:.12,g:.1})},land(e){let t=Math.min(.26,.04+(e.v||0)*.011);B({f:420,t:.07,g:t}),z({f:130,f2:55,t:.09,type:`sine`,g:t*1.4})},spin(){for(let e=0;e<5;e++)B({f:900+e*420,f2:2400+e*300,t:.07,g:.15-e*.018,at:e*.058,q:3});z({f:170,f2:420,t:.3,type:`sawtooth`,g:.07,lp:1500})},hook(){B({f:3200,f2:900,t:.09,g:.26,q:3}),z({f:190,f2:520,t:.16,type:`sawtooth`,g:.12,lp:2200}),z({f:1040,t:.12,type:`triangle`,g:.09,at:.05,wet:1})},letgo(){B({f:900,f2:4200,t:.16,g:.2,q:1.6}),z({f:320,f2:860,t:.16,type:`square`,g:.09,lp:2800,wet:1})},slip(e){z({f:e?.wet?700:1500,f2:e?.wet?260:900,t:.2,type:`sawtooth`,g:.07,lp:2600}),B({f:e?.wet?1400:4200,f2:700,t:.18,g:.14,q:4})},soak(){B({f:1800,f2:500,t:.35,g:.24})},shake(){for(let e=0;e<4;e++)B({f:2600-e*300,t:.05,g:.13,at:e*.05,q:2})},crank(e){for(let e=0;e<6;e++)B({f:2300,t:.018,g:.2,at:e*.035,q:5});z({f:180+(e.k??0)*260,f2:240+(e.k??0)*420,t:.24,type:`triangle`,g:.2}),e.k>=1&&z({f:988,t:.3,g:.12,at:.18,wet:1})},winch(){for(let e=0;e<9;e++)B({f:1500+e*90,t:.03,g:.24,at:e*.05,q:4});z({f:90,f2:260,t:.5,type:`sawtooth`,g:.16,lp:900}),z({f:784,t:.35,g:.12,at:.45,wet:1})},ooze(){z({f:130,f2:90,t:.35,type:`sawtooth`,g:.1,lp:500})},splat(){B({f:500,f2:140,t:.2,g:.4}),z({f:150,f2:50,t:.16,type:`sine`,g:.26})},puff(){B({f:700,f2:1500,t:.4,g:.12,a:.05}),z({f:523,f2:494,t:.4,type:`sine`,g:.05,wet:1})},clearAir(){B({f:1200,f2:5200,t:.22,g:.2})},dash(){B({f:700,f2:6e3,t:.2,g:.32,q:1.4}),z({f:300,f2:2600,t:.17,type:`sawtooth`,g:.1,lp:5e3,wet:1})},crate(){B({f:1700,t:.09,g:.42}),B({f:3600,t:.16,g:.2,at:.02}),z({f:330,f2:90,t:.1,g:.16,type:`square`,lp:1800});for(let e=0;e<3;e++)B({f:2500+Math.random()*3e3,t:.025,g:.13,at:.05+Math.random()*.13,q:6})},reel(){let e=performance.now();Et=e-en<900?Math.min(Et+1,14):0,en=e;let t=[72,74,76,79,81,84,86,88,91,93,96,98,100,103,105][Et];z({f:R(t),t:.09,g:.075,type:`square`,lp:5e3}),z({f:R(t+7),t:.16,g:.06,type:`square`,at:.045,lp:5e3,wet:1})},stomp(){z({f:420,f2:90,t:.14,g:.24,type:`square`,lp:1500}),B({f:700,t:.08,g:.28})},kill(){B({f:2600,f2:300,t:.22,g:.33}),z({f:700,f2:50,t:.26,type:`sawtooth`,g:.15,lp:3e3})},boing(){z({f:150,f2:720,t:.24,type:`sine`,g:.36}),z({f:300,f2:1300,t:.2,type:`triangle`,g:.14,wet:1})},clang(){for(let e of[523,1187,1873,2711])z({f:e,t:.28,type:`triangle`,g:.1,wet:1});B({f:5e3,t:.05,g:.24})},deflect(){for(let e of[880,1320,1975])z({f:e,f2:e*1.5,t:.18,type:`square`,g:.07,wet:1,lp:6e3});B({f:4e3,t:.07,g:.22})},hurt(){z({f:520,f2:70,t:.3,type:`sawtooth`,g:.27,lp:2600}),B({f:1e3,f2:200,t:.24,g:.35})},dying(){z({f:440,f2:40,t:1.1,type:`sawtooth`,g:.22,lp:2200,lp2:180}),z({f:554,f2:48,t:1.1,type:`square`,g:.1,lp:1800,lp2:150})},dead(){Tt(0,.5),B({f:5e3,f2:300,t:.7,g:.2,at:.1}),z({f:90,f2:28,t:.6,type:`triangle`,g:.3,at:.05})},respawn(){Tt(0,.35),z({f:80,f2:440,t:.35,type:`sawtooth`,g:.1,at:.06,lp:1500})},safe(){Tt(0,.2)},beep(e){z({f:740+(3-e.n)*220,t:.11,g:.18,type:`square`,lp:4e3})},boom(){B({f:900,f2:60,t:.8,g:.8,ft:`lowpass`}),z({f:120,f2:24,t:.6,type:`sine`,g:.6}),B({f:3e3,f2:800,t:.25,g:.3})},shot(){z({f:1300,f2:240,t:.18,type:`sawtooth`,g:.08,lp:3500}),B({f:3500,t:.14,g:.12})},pop(){B({f:2400,t:.05,g:.09})},screech(){z({f:900,f2:1700,t:.2,type:`sawtooth`,g:.07,lp:4200}),z({f:933,f2:1610,t:.22,type:`square`,g:.04})},growl(){z({f:70,f2:130,t:.4,type:`sawtooth`,g:.22,lp:700})},switch(){Tt(0,.5),z({f:880,t:.1,g:.12,at:.06}),z({f:1320,t:.16,g:.12,at:.14,wet:1})},tick(){z({f:1500,t:.03,g:.08})},doorClose(){B({f:300,t:.2,g:.5}),z({f:90,f2:40,t:.22,type:`square`,g:.24,lp:500})},lock(){rn.doorClose(),z({f:220,t:.5,type:`sawtooth`,g:.14,lp:900,at:.1}),z({f:207,t:.5,type:`sawtooth`,g:.14,lp:900,at:.1})},unlock(){[60,64,67,72,76].forEach((e,t)=>z({f:R(e+12),t:.3,g:.1,at:t*.08,wet:1,lp:4e3}))},spawn(){z({f:200,f2:900,t:.3,type:`sawtooth`,g:.08,lp:2500}),B({f:5e3,f2:900,t:.3,g:.12})},press(){B({f:200,t:.22,g:.42,ft:`lowpass`}),z({f:75,f2:34,t:.2,type:`sine`,g:.4}),B({f:2600,t:.04,g:.16})},crack(){B({f:2200,t:.05,g:.22,q:4}),B({f:1700,t:.05,g:.18,at:.07,q:4})},fall(){B({f:800,f2:200,t:.2,g:.22})},back(){Tt(0,.12)},heal(){[67,72,76,79].forEach((e,t)=>z({f:R(e),t:.22,g:.12,type:`triangle`,at:t*.07,wet:1}))},deck(){Tt(0,.5),B({f:1200,f2:3800,t:.55,g:.1,at:.15}),[60,67,72,76,84].forEach((e,t)=>z({f:R(e),t:.6,g:.1,type:`triangle`,at:.3+t*.09,wet:1})),Tt(.85,.35)},ability(){Tt(0,.5),[48,55,60,64,67,72,76,79,84].forEach((e,t)=>{z({f:R(e),t:.9,g:.1,type:`sawtooth`,at:.15+t*.085,wet:1,lp:2600,lp2:700}),z({f:R(e+12),t:.5,g:.05,at:.15+t*.085,wet:1})})},log(){Tt(0,.35),z({f:1e3,t:.3,type:`sine`,g:.13,at:.1}),z({f:1e3,t:.3,type:`sine`,g:.13,at:.5,wet:1})},gotTrack(){rn.log(),[72,76,79,83].forEach((e,t)=>z({f:R(e),t:.4,g:.12,type:`triangle`,at:.3+t*.09,wet:1}))},spool(){rn.gotTrack()},mod(){Tt(0,.5),Tt(.16,.4),[60,67,72,79].forEach((e,t)=>z({f:R(e+12),t:.5,g:.1,type:`square`,at:.32+t*.1,wet:1,lp:3e3}))},guard(){for(let e of[660,990])z({f:e,f2:e*1.4,t:.35,type:`triangle`,g:.16,wet:1})},echo(){rn.deflect()},codex(){z({f:1400,t:.05,g:.08}),z({f:1900,t:.09,g:.08,at:.07})},track(){Tt(0,.07)},dropReady(){[60,67,72,79].forEach((e,t)=>z({f:R(e+12),t:.3,g:.11,type:`square`,lp:3e3,at:t*.06,wet:1}))},drop(e){z({f:90,f2:30,t:.7,type:`sine`,g:.6}),B({f:400,f2:6500,t:.35,g:.3,q:.8}),Tt(0,.4);let t={up:[72,76,79,84,88],bass:[36,36,43],magnet:[76,72,69,64],cancel:[60,67],echo:[72,79,72,79,72],lull:[84,79,76,72],blank:[96]};(t[e.k]||t.up).forEach((t,n)=>z({f:R(t),t:e.k===`bass`?.5:.32,g:.16/(e.k===`echo`?n+1:1)+.03,type:e.k===`lull`||e.k===`cancel`?`sine`:`sawtooth`,lp:3200,at:n*(e.k===`bass`?.3:.07),wet:1}))},dropEnd(){Tt(0,.25),z({f:660,f2:220,t:.25,g:.08,type:`triangle`})},wave(){z({f:110,f2:26,t:.5,type:`sine`,g:.7}),B({f:260,f2:60,t:.3,g:.5,ft:`lowpass`})},shield(){[72,79].forEach((e,t)=>z({f:R(e+12),t:.3,g:.07,type:`sine`,at:t*.08,wet:1}))},dropBomb(){z({f:300,f2:120,t:.2,type:`square`,g:.12,lp:1400})},flow(e){[0,4,7,12].slice(0,e.v+1).forEach((e,t)=>z({f:R(72+e),t:.22,g:.08,type:`triangle`,at:t*.05,wet:1}))},ghost(){z({f:880,f2:1320,t:.5,a:.3,g:.06,type:`sine`,wet:1})},comet(){z({f:1320,f2:330,t:.55,g:.13,type:`sawtooth`,lp:3200,lp2:500,wet:1}),B({f:2600,f2:500,t:.5,g:.16})},clickOn(){B({f:3800,t:.02,g:.13}),z({f:1900,t:.025,g:.05,type:`square`})},hard(){[40,46,52].forEach((e,t)=>z({f:R(e+12),t:.5,g:.12,type:`sawtooth`,lp:1600,at:t*.09,wet:1}))},scarf(){[50,57,62,66,69,74].forEach((e,t)=>z({f:R(e+5),t:.7,g:.13,type:`triangle`,at:t*.09,wet:1}))},cell(){[55,62,67,71,74,79].forEach((e,t)=>z({f:R(e+5),t:.7,g:.13,type:`triangle`,at:t*.1,wet:1}))},rewStart(){if(nn)return;Tt(0,.25);let e=L.createOscillator(),t=L.createOscillator(),n=L.createGain(),r=L.createBiquadFilter(),i=L.createBufferSource(),a=L.createOscillator(),o=L.createGain();e.type=`sawtooth`,t.type=`square`,e.frequency.setValueAtTime(260,L.currentTime),e.frequency.linearRampToValueAtTime(300,L.currentTime+.5),e.frequency.linearRampToValueAtTime(760,L.currentTime+1.3),t.frequency.setValueAtTime(390,L.currentTime),t.frequency.linearRampToValueAtTime(450,L.currentTime+.5),t.frequency.linearRampToValueAtTime(1150,L.currentTime+1.3),i.buffer=ht,i.loop=!0,i.playbackRate.value=1.6,r.type=`bandpass`,r.frequency.value=2400,r.Q.value=.8,a.type=`square`,a.frequency.value=11,o.gain.value=.07,n.gain.value=.085,a.connect(o).connect(n.gain),e.connect(r),t.connect(r),i.connect(r),r.connect(n).connect(dt),[e,t,i,a].forEach(e=>e.start()),nn={s:[e,t,i,a],g:n},pt.frequency.setTargetAtTime(420,L.currentTime,.03)},rewEnd(){nn&&=(nn.g.gain.setTargetAtTime(0,L.currentTime,.015),nn.s.forEach(e=>e.stop(L.currentTime+.1)),null),Tt(0,.4),pt.frequency.setTargetAtTime(9e3,L.currentTime,.12)},bossStart(){rn.lock(),z({f:55,f2:220,t:1.8,type:`sawtooth`,g:.25,lp:1200,wet:1})},charge(){z({f:110,f2:880,t:.7,type:`sawtooth`,g:.12,lp:2500})},slam(){rn.boom(),Tt(.02,.5)},beam(){B({f:1500,f2:5e3,t:1.9,g:.25,a:.05}),z({f:60,t:1.9,type:`sawtooth`,g:.22,lp:900})},bossHit(){z({f:300,f2:60,t:.2,type:`square`,g:.3,lp:2e3}),B({f:3200,t:.1,g:.35}),z({f:1200,f2:500,t:.12,type:`sawtooth`,g:.12})},bossDead(){for(let e=0;e<7;e++)B({f:1100,f2:80,t:.5,g:.5,at:e*.32,ft:`lowpass`}),z({f:500-e*55,f2:40,t:.5,type:`sawtooth`,g:.15,at:e*.32});z({f:700,f2:20,t:2.8,type:`sawtooth`,g:.15,lp:3e3,lp2:100})},ui(){Tt(0,.22)},type(){z({f:1100+Math.random()*240,t:.018,g:.022,type:`square`})},room(){}},an=(e,t)=>{if(L&&L.state===`running`&&rn[e])try{rn[e](t||{})}catch(t){console.warn(e,t)}},on=`menu`,sn=0,cn=0,ln=null,un=0,dn=e=>{un=e},fn=(e,t)=>{ln=e,yt!==t&&(yt=t,L&&(xt(),pt.frequency.setTargetAtTime(t&&e===`lull`?700:t&&e===`cancel`?350:9e3,L.currentTime,.12)))},pn={...Object.fromEntries(Object.values(ct).map(e=>[e.id,e.song])),menu:{bpm:84,ch:[[45,60,64,71],[41,57,60,67],[48,60,64,67],[43,59,62,69]],drums:0,arp:1,mel:[76,,,,72,,,,71,,,,,,,,72,,,,69,,,,67,,,,,,,,]},boss:{bpm:146,ch:[[40,52,55,59],[41,53,57,60],[40,52,55,59],[46,53,58,62]],drums:3,arp:2,mel:[76,,,76,,,77,,,76,,,71,,74,,76,,,79,,,77,,76,,74,,71,,70,,]},end:{bpm:78,ch:[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,57,60,65]],drums:0,arp:1,mel:[79,,,,76,,,,72,,,,74,,76,,79,,,,81,,,,79,,,,,,,,]}};function mn(e){on!==e&&pn[e]&&(on=e,cn=0,L&&(sn=Math.max(sn,L.currentTime+.1)))}function hn(){sn=L.currentTime+.15,setInterval(()=>{if(!(L.state!==`running`||bt))for(sn<L.currentTime-.5&&(sn=L.currentTime+.05);sn<L.currentTime+.18;)gn(sn-L.currentTime),sn+=15/pn[on].bpm,cn++},45)}function gn(e){if(!gt)return;let t=pn[on],n=cn%16,r=Math.floor(cn/16),i=t.ch[r%t.ch.length],a=Math.sin(cn*.13)*5,o=ft,s=Math.max(0,e),c=15/t.bpm,l=e=>z({out:o,at:s,det:a,...e});if((t.drums?[0,3,6,8,11,14].includes(n)||t.drums>1&&n%2==0:n%8==0)&&l({f:R(i[0]-(n===14?0:12)+(t.drums>1&&n%4==2?12:0)),t:c*(t.drums?1.8:7),type:`sawtooth`,g:.24,lp:900,lp2:180,q:6}),n===0)for(let e of i.slice(1))for(let t of[-8,8])l({f:R(e),t:c*16.5,a:.25,type:`sawtooth`,g:.036,lp:1300,lp2:600,det:t+a});if((t.arp!==1||n%2==0)&&l({f:R(i[1+cn*(t.arp,1)%3]+(n%8>3?24:12)),t:c*1.5,g:t.arp===2?.045:.06,type:`square`,lp:2100+Math.sin(cn*.05)*1100,lp2:500,q:3,wet:t.arp===1}),Math.floor(r/4)%2==1||on===`boss`||!t.drums){let e=t.mel[cn%32];e&&(l({f:R(e),t:c*4,a:.015,g:.085,type:`triangle`,wet:1}),l({f:R(e),t:c*3,a:.02,g:.035,type:`sawtooth`,lp:1800,det:9}))}un>=1&&n%4==2&&B({out:o,at:s,f:7600,ft:`highpass`,t:.05,g:.1}),un>=2&&l({f:R(i[1+cn%3]+24),t:c*.9,g:.05,type:`square`,lp:3600}),un>=3&&(n%4==0&&l({f:160,f2:44,t:.14,type:`sine`,g:.4}),n%8==4&&B({out:o,at:s,f:1700,t:.14,g:.24}),n%2==0&&l({f:R(i[1+(cn>>1)%3]+12),t:c*2,g:.06,type:`sawtooth`,lp:3e3,wet:1}));let u=e=>B({out:o,at:s,...e}),d=e=>i[1+e%3];if(ln===`up`&&(u({f:9500,ft:`highpass`,t:.025,g:.1}),n%4==2&&l({f:R(d(cn)+24),t:c,g:.05,type:`square`,lp:5e3})),ln===`bass`&&n%4!=3&&l({f:R(i[0]-12),f2:R(i[0]-13),t:c*1.6,g:.34,type:`square`,lp:420}),ln===`magnet`&&n%3==0&&l({f:R(d(cn/3|0)+24),t:.5,g:.07,type:`sine`,wet:1}),ln===`cancel`&&n%8==0)for(let e of i.slice(1))l({f:R(e+12),t:c*8,a:.2,g:.05,type:`triangle`,wet:1});if(ln===`echo`&&n%8==0)for(let e=0;e<4;e++)z({out:o,at:s+e*c*1.5,f:R(d(cn/8|0)+24),t:.2,g:.1/(e+1),type:`square`,lp:3200});if(ln===`lull`&&n%4==0){let e=[76,79,84,79,77,76,72,74][(cn/4|0)%8];l({f:R(e+12),t:.7,g:.1,type:`sine`,wet:1}),l({f:R(e+24),t:.3,g:.03,type:`sine`})}if(t.drums){let e=e=>B({out:o,at:s,...e});(n%8==0||t.drums>1&&n%4==0||n===10)&&l({f:150,f2:42,t:.16,type:`sine`,g:.55}),(n===4||n===12)&&(e({f:1900,t:.16,g:.3}),l({f:210,f2:120,t:.09,type:`triangle`,g:.2})),(n%2==0||t.drums===3)&&e({f:8500,ft:`highpass`,t:n%4==2?.07:.03,g:.09})}}var _n={pad:!1},vn={move:[`←`,`→`],jump:[`Space`],spin:[`X`],dash:[`C`],rew:[`V`],drop:[`F`],up:[`↑`],down:[`↓`],map:[`M`],pause:[`Esc`],arc:[`I`]},yn={move:`stick`,jump:`A`,spin:`X`,dash:`B`,rew:`Y`,drop:`LB`,up:`dup`,down:`ddown`,map:`view`,pause:`menu`,arc:`menu`},bn={A:[`#4fae5a`,`#fff`],B:[`#d8473a`,`#fff`],X:[`#3d7fd0`,`#fff`],Y:[`#efb733`,`#2a1a17`]},xn={LB:`LB 버튼`,stick:`왼쪽 스틱`,dup:`십자키 위`,ddown:`십자키 아래`,view:`View 버튼`,menu:`Menu 버튼`},Sn=`M9 2h6v7h7v6h-7v7H9v-7H2V9h7z`,Cn=e=>{let t=bn[e],n;return n=t?`<circle cx="12" cy="12" r="11" fill="${t[0]}"/><circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.4"/><text x="12" y="16.8" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="${t[1]}">${e}</text>`:e===`LB`?`<rect x="1" y="5" width="22" height="14" rx="6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.4"/><text x="12" y="16" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="10.5" fill="#ffb23c">LB</text>`:e===`stick`?`<circle cx="12" cy="12" r="10.6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><circle cx="12" cy="12" r="6" fill="#efe3c6"/><path d="M5 9l-3 3 3 3zM19 9l3 3-3 3z" fill="#e7ab3c"/>`:e===`dup`||e===`ddown`?`<path d="${Sn}" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><path d="${e===`dup`?`M12 3.4l2.4 4.2H9.6z`:`M12 20.6l2.4-4.2H9.6z`}" fill="#ffb23c"/>`:e===`view`?`<circle cx="12" cy="12" r="10.6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><path d="M7 7h7v7H7z" fill="none" stroke="#efe3c6" stroke-width="1.6"/><path d="M10 10h7v7h-7z" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.6"/>`:`<circle cx="12" cy="12" r="10.6" fill="#2a1a17" stroke="#efe3c6" stroke-width="1.2"/><path d="M7 8.5h10M7 12h10M7 15.5h10" stroke="#efe3c6" stroke-width="1.8"/>`,`<svg class="pb" viewBox="0 0 24 24" role="img" aria-label="${xn[e]||e+` 버튼`}">${n}</svg>`},wn=e=>_n.pad?Cn(yn[e]):vn[e].map(e=>`<kbd>${e}</kbd>`).join(``),Tn=(e,t=``)=>`<span class="kg" data-k="${e}">${wn(e)}</span>${t}`,En=()=>document.querySelectorAll(`[data-k]`).forEach(e=>{e.innerHTML=wn(e.dataset.k)});function er(e,t,n,r,i,a,o,s){let c=a*.56;if(e.save(),e.textAlign=`center`,e.textBaseline=`middle`,!n){let n=0;for(let c of vn[t]){e.font=`${a*.74|0}px Galmuri11, sans-serif`;let t=Math.max(a*1.06,e.measureText(c).width+a*.5);r!==null&&(e.fillStyle=o,e.beginPath(),e.roundRect(r+n,i-a*.56,t,a*1.12,a*.2),e.fill(),e.fillStyle=s,e.fillText(c,r+n+t/2,i+a*.03)),n+=t+a*.14}return e.restore(),n-a*.14}let l=yn[t],u=bn[l],d=r+c;if(r!==null){if(l===`LB`)e.fillStyle=o,e.beginPath(),e.roundRect(r,i-c*.7,c*2,c*1.4,c*.5),e.fill(),e.fillStyle=s,e.font=`700 ${a*.56|0}px Arial, sans-serif`,e.fillText(`LB`,d,i+a*.04);else if(l===`dup`||l===`ddown`){let t=c*.36;e.fillStyle=o,e.fillRect(d-t,i-c,t*2,c*2),e.fillRect(d-c,i-t,c*2,t*2),e.fillStyle=s;let n=l===`dup`?-1:1;e.beginPath(),e.moveTo(d,i+n*c*.86),e.lineTo(d+t*.72,i+n*c*.42),e.lineTo(d-t*.72,i+n*c*.42),e.fill()}else if(e.fillStyle=u?u[0]:o,e.beginPath(),e.arc(d,i,c,0,7),e.fill(),u)e.strokeStyle=`rgba(255,255,255,.7)`,e.lineWidth=a*.06,e.beginPath(),e.arc(d,i,c*.9,0,7),e.stroke(),e.fillStyle=u[1],e.font=`700 ${a*.8|0}px Arial, sans-serif`,e.fillText(l,d,i+a*.04);else if(l===`stick`){e.fillStyle=s,e.beginPath(),e.arc(d,i,c*.5,0,7),e.fill();for(let t of[-1,1])e.beginPath(),e.moveTo(d+t*c*.92,i),e.lineTo(d+t*c*.66,i-c*.24),e.lineTo(d+t*c*.66,i+c*.24),e.fill()}}return e.restore(),c*2}function tr(e,t,n,r,i,a,o,s){let c=t.split(/(\{\w+\})/).filter(Boolean),l=()=>{e.font=`${a}px Galmuri11, sans-serif`},u=c.map(t=>t[0]===`{`?er(e,t.slice(1,-1),n,null,i,a,o,s):(l(),e.measureText(t).width)),d=u.reduce((e,t)=>e+t,0);if(r===null)return d;let f=r-d/2;return c.forEach((t,r)=>{t[0]===`{`?er(e,t.slice(1,-1),n,f,i,a,o,s):(l(),e.textAlign=`left`,e.textBaseline=`middle`,e.fillStyle=o,e.fillText(t,f,i)),f+=u[r]}),d}var nr={ArrowLeft:`l`,KeyA:`l`,ArrowRight:`r`,KeyD:`r`,ArrowUp:`u`,KeyW:`u`,ArrowDown:`d`,KeyS:`d`,Space:`jump`,KeyZ:`jump`,KeyX:`spin`,KeyJ:`spin`,KeyC:`dash`,KeyK:`dash`,ShiftLeft:`dash`,KeyV:`rew`,KeyL:`rew`,KeyF:`drop`,KeyH:`drop`},rr={},ir={},ar={},or={},sr={},cr={pause(){},map(){},archive(){},toast(e,t){}},lr={last:`key`,pad:null,state:`none`,name:``},ur=()=>({on:`게임패드 연결됨: ${lr.name}`,blocked:`이 화면에서는 게임패드가 차단되어 있습니다. 새 탭에서 열어 보세요.`,unsupported:`이 브라우저는 게임패드를 지원하지 않습니다.`,none:`게임패드: 기기에 연결한 뒤 아무 버튼이나 누르세요.`})[lr.state],dr=()=>c.mode===`play`&&!c.overlay,fr=()=>[...document.querySelectorAll(c.overlay?`#over button`:`.btns button`)].filter(e=>!e.hidden);function pr(e){let t=fr();if(!t.length)return;let n=t[(t.indexOf(document.activeElement)+e+t.length)%t.length];n.focus(),n.dataset.n!==void 0&&n.click()}var mr=e=>{lr.last=e};function hr(e,t=``){if(lr.state===e&&lr.name===t)return;let n=lr.state;lr.state=e,lr.name=t,document.querySelectorAll(`.padnote`).forEach(e=>{e.textContent=ur()}),_n.pad=e===`on`,En(),e===`on`&&c.mode===`play`&&cr.toast(`게임패드 연결`,t),n===`on`&&(lr.pad=null,mr(`key`),dr()&&cr.pause())}function gr(){if(!navigator.getGamepads)return hr(`unsupported`);let e;try{e=[...navigator.getGamepads()].filter(e=>!!e?.connected)}catch{return ar=or={},hr(`blocked`)}let t=e=>e.buttons.some(e=>e.pressed),n=e.find(n=>n.index===lr.pad?.index&&!e.some(e=>e!==n&&t(e)&&!t(n)))??e.find(t)??e.find(e=>e.mapping===`standard`)??e[0];if(ar={},!n)return or={},hr(`none`);lr.pad=n,hr(`on`,n.id.replace(/\s*\(.*$/,``).trim().slice(0,40)||`컨트롤러`);let r=e=>!!n.buttons[e]&&(n.buttons[e].pressed||n.buttons[e].value>.35),[i=0,a=0]=n.axes;ar={l:i<-.35||r(14),r:i>.35||r(15),u:a<-.6||r(12),d:a>.6||r(13),jump:r(0),spin:r(2),dash:r(1)||r(5)||r(7),rew:r(3)||r(6),drop:r(4),start:r(9),map:r(8)};let o={...ar,back:r(1)},s=e=>o[e]&&!or[e];if(Object.keys(o).some(s)&&(mr(`pad`),_t()),c.overlay){let e=[...document.querySelectorAll(`#over [data-tab]`)];e.length>1&&(s(`l`)||s(`r`))?e[(e.findIndex(e=>e.getAttribute(`aria-pressed`)===`true`)+(s(`r`)?1:-1)+e.length)%e.length].click():s(`d`)?pr(1):s(`u`)?pr(-1):s(`jump`)?c.overlay.key?.(`Space`):s(`spin`)?c.overlay.key?.(`KeyT`):(s(`back`)||s(`start`)||s(`map`))&&c.overlay.key?.(`Escape`)}else if(c.mode===`title`)s(`d`)||s(`r`)?pr(1):s(`u`)||s(`l`)?pr(-1):(s(`jump`)||s(`start`))&&(document.activeElement?.closest(`.btns`)?document.activeElement:fr()[0]).click();else if(c.mode===`play`){if(s(`start`))cr.pause();else if(s(`map`))cr.map();else for(let e of[`jump`,`spin`,`dash`,`drop`,`u`,`d`])s(e)&&(sr[e]=1)}or=o}function _r(){let e=e=>!!(rr[e]||ar[e]||ir[e]),t={l:e(`l`),r:e(`r`),u:e(`u`),d:e(`d`),jump:e(`jump`),rew:e(`rew`),jumpP:!!sr.jump,spinP:!!sr.spin,dashP:!!sr.dash,dropP:!!sr.drop,useP:!!sr.u,mixP:!!sr.d};return vr(),t}var vr=()=>{for(let e in sr)delete sr[e]},yr=()=>{for(let e in rr)rr[e]=0};function br(){addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=nr[e.code];e.repeat?t&&e.preventDefault():(_t(),mr(`key`),t&&(rr[t]||(sr[t]=1),rr[t]=1,e.preventDefault()),c.overlay?((e.code===`ArrowDown`||e.code===`ArrowUp`)&&pr(e.code===`ArrowDown`?1:-1),[`Space`,`Enter`,`KeyZ`,`KeyX`,`KeyT`,`Escape`].includes(e.code)&&(c.overlay.key?.(e.code),e.preventDefault())):c.mode===`title`?e.code.startsWith(`Arrow`)?pr(1):(e.code===`Space`||e.code===`KeyZ`)&&(fr().find(e=>e===document.activeElement)??fr()[0]).click():c.mode===`play`&&((e.code===`KeyM`||e.code===`Tab`)&&(e.preventDefault(),cr.map()),e.code===`KeyI`&&cr.archive(),e.code===`Escape`||e.code===`KeyP`)&&cr.pause())}),addEventListener(`keyup`,e=>{let t=nr[e.code];t&&(rr[t]=0)}),addEventListener(`blur`,()=>{yr(),dr()&&cr.pause()}),addEventListener(`contextmenu`,e=>e.preventDefault()),matchMedia(`(pointer:coarse)`).matches&&document.documentElement.classList.add(`touch`),document.querySelectorAll(`[data-t]`).forEach(e=>{let t=e.dataset.t,n=n=>{n.preventDefault(),ir[t]=0,e.classList.remove(`on`)};e.addEventListener(`pointerdown`,n=>{if(n.preventDefault(),_t(),t===`pause`)return void(dr()&&cr.pause());if(t===`map`)return void(dr()&&cr.map());ir[t]=sr[t]=1,e.classList.add(`on`)});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,n)})}var xr=0,Sr=0,Cr=0,wr={hurt:[[[240,1,1,.8],[70,0,0],[150,.6,.4]],3],dying:[[[650,1,.8,1]],4],drop:[[[90,0,.3],[320,1,.8,.6]],3],dropReady:[[[60,0,.5],[60,0,0],[60,0,.5]],1],wave:[[[160,.9,.4]],3],boom:[[[280,1,.6]],2],slam:[[[280,1,.6]],2],kill:[[[80,.35,.5]],1],bossHit:[[[90,.4,.6]],1],deflect:[[[70,.2,.6]],1],hook:[[[70,.15,.55,.4]],1],winch:[[[180,.6,.5]],2],crank:[[[60,.1,.4]],1],boing:[[[60,.1,.4]],0]},Tr=()=>lr.pad?.vibrationActuator??lr.pad?.hapticActuators?.[0];async function Er(e,t=0,n=!1){if(!n&&(lr.last!==`pad`||!c.opt.rumble))return`off`;let r=Tr();if(!r)return`none`;let i=performance.now();if(i<xr&&t<Sr)return`busy`;let a=++Cr;Sr=t,xr=i+e.reduce((e,t)=>e+t[0],0);let o=!1;for(let[t,n,i,s=0]of e){if(a!==Cr)return`busy`;if(n||i)try{let e={startDelay:0,duration:t,strongMagnitude:n,weakMagnitude:i},a=()=>r.playEffect(`dual-rumble`,e);r.playEffect?(s&&r.effects?.includes?.(`trigger-rumble`)?r.playEffect(`trigger-rumble`,{...e,leftTrigger:s,rightTrigger:s}).catch(a):a())?.catch?.(()=>{o=!0}):r.pulse(Math.max(n,i),t)?.catch?.(()=>{o=!0})}catch{return`fail`}await new Promise(e=>setTimeout(e,t))}return o?`fail`:`sent`}var ei={up:{name:`업템포`,len:8,col:`#e7ab3c`,passive:`더 빨리 달린다`,look:`발뒤꿈치 모터`,drop:`배속 질주`,dropText:`5초 동안 폭주한다. 부딪힌 적과 상자가 부서진다`,dur:5},bass:{name:`헤비 베이스`,len:10,col:`#e2622b`,passive:`스핀이 넓어진다`,look:`어깨 스피커`,drop:`저음 폭발`,dropText:`충격파가 세 번 퍼진다. 단단한 적도 부순다`,dur:1},magnet:{name:`자석 발라드`,len:8,col:`#e06ab4`,passive:`릴을 끌어온다`,look:`말굽자석 뿔`,drop:`대흡인`,dropText:`주변의 적과 릴을 모조리 끌어와 부순다`,dur:1.5},cancel:{name:`노이즈 캔슬`,len:12,col:`#25c2b5`,passive:`피해를 한 번 막고 14초 뒤 다시 찬다`,look:`몸을 감싼 막`,drop:`무음`,dropText:`4초 동안 탄과 레이저를 포함한 모든 피해를 지운다`,dur:4},echo:{name:`에코`,len:10,col:`#5a96f0`,passive:`스핀한 자리를 메아리가 한 번 더 친다`,look:`뒤따르는 잔상`,drop:`재연`,dropText:`지난 3초의 데키가 나타나 그 길을 다시 달리며 적을 친다`,dur:3},lull:{name:`자장가`,len:14,col:`#a48cf0`,passive:`릴 28개마다 체력이 찬다`,look:`떠다니는 음표`,drop:`느린 밤`,dropText:`6초 동안 데키만 빼고 세상이 느려진다`,dur:6},blank:{name:`공테이프`,len:4,col:`#cfc8bb`,passive:`되감기 테이프를 덜 쓴다`,look:`하얀 목도리`,drop:`덮어쓰기`,dropText:`체력 1칸과 되감기 테이프를 채운다`,dur:.4}},ti=Object.keys(ei),ni=0;function ri(e,t=``,n=``){let r=p(`#toast`);r.innerHTML=`<b></b><span></span>`,r.firstElementChild.textContent=e,r.lastElementChild.textContent=t,r.className=`show `+n,clearTimeout(ni),ni=window.setTimeout(()=>{r.className=``},2600)}var ii=(e,t)=>{p(e).style.width=`${Math.max(0,Math.min(1,t))*100}%`};function ai(){let{sim:e}=c,t=e.save,n=e.p,r=Math.max(0,n.tape)/100;p(`#cells`).innerHTML=Array.from({length:t.cells},(e,t)=>`<i class="${t<n.hp?`on`:``}"></i>`).join(``)+(e.has(`cancel`)?`<i class="sh ${e.shield?`on`:``}"></i>`:``),p(`#hud`).classList.toggle(`norew`,!e.abil.rew),p(`#rl`).setAttribute(`r`,String(7+11*Math.sqrt(r))),p(`#rr`).setAttribute(`r`,String(7+11*Math.sqrt(1-r))),ii(`#tapef`,r),p(`#tape`).classList.toggle(`low`,n.tape<14),p(`#reels`).textContent=String(t.reels),ii(`#hdrop`,t.bank/e.reelsPerCell);for(let t of[`rew`,`dash`,`dbl`,`wire`])p(`#ab-`+t).hidden=!e.abil[t];let i=e.drop?.k??e.title,a=e.drop?1-e.drop.t/e.drop.dur:e.flow/100,o=Math.round(a*16),s=p(`#flow`);s.classList.toggle(`on`,!!i||o>0),s.classList.toggle(`ready`,e.dropReady),s.classList.toggle(`live`,!!e.drop),i&&s.style.setProperty(`--song`,ei[i].col),p(`#flown`).textContent=i?e.drop?ei[i].drop:ei[i].name:``,[...p(`#flowb`).children].forEach((e,t)=>e.classList.toggle(`v`,t<o)),dn(e.drop?3:e.flowLv()),fn(i,!!e.drop);let l=e.boss;p(`#boss`).hidden=!e.inBossFight||!t.mods.scope,e.inBossFight&&ii(`#bossf`,l.hp/l.max)}var oi={map:{name:`위치 추적기`,gives:`지도`,desc:`하역 화물에 붙이던 추적기. 지나온 방이 도면에 찍히기 시작한다.`,act:`map`},mixer:{name:`휴대용 믹서`,gives:`믹스테이프`,desc:`곡을 끼우면 데키의 몸이 달라진다. 맨 앞 곡은 녹음 레벨이 가득 찼을 때 터뜨릴 수 있다. 첫 곡 “업템포”가 들어 있다.`,act:`drop`},scope:{name:`결함 분석기`,gives:`적 도감`,desc:`처치한 적의 파형을 기록한다. 큰 적의 남은 체력도 읽어 낸다.`,act:`pause`},manual:{name:`사용 설명서`,gives:`능력 도감`,desc:`데키의 조립 상자에 있던 설명서. 여백에 누군가의 메모가 빼곡하다.`,act:`pause`},slides:{name:`슬라이드 환등기`,gives:`스토리보드`,desc:`지나온 장면을 한 장씩 비춘다. 녹음을 찾을수록 빈 칸이 채워진다.`,act:`pause`}},si=[{t:`출발`,d:`우주 방송국 C-90. 남은 녹음은 하나, 데키의 가슴 안에 있다.`,at:[`dock`,6,6,15],need:()=>!0},{t:`0이 된 밤`,d:`디지털은 하룻밤에 사라졌다. 손으로 옮기는 테이프만 남았다.`,at:[`dock`,46,6,15],log:0},{t:`되감기를 줍다`,d:`테이프 보관소. 데키는 자기 시간을 되감는 법을 익혔다.`,at:[`archive`,12,6,14],need:e=>e.abil.rew},{t:`명령 없이 돌아간 헤드`,d:`NULL은 테이프를 만질 몸이 필요했다.`,at:[`deck2`,14,7,14],log:1},{t:`NULL의 질문`,d:`아무도 듣지 않는 목소리를 왜 보관하지?`,at:[`server`,24,7,16],log:2},{t:`격벽이 닫히다`,d:`챔버의 문이 잠기고, 결함들이 데키를 에워쌌다.`,at:[`arena`,18,7,16],need:e=>e.abil.dash},{t:`두 번째 도약`,d:`빈 공중을 한 번 더 디뎠다. 못 가던 길이 보였다.`,at:[`twin`,14,7,14],need:e=>e.abil.dbl},{t:`마지막 당직`,d:`부러진 탭 하나, 목에 감은 3초. 데키가 이렇게 생긴 이유.`,at:[`deck3`,12,7,14],log:3},{t:`밖에서 본 방송국`,d:`방송국은 거대한 카세트였다. 그리고 뒷면이 있었다.`,at:[`hull`,34,7,20],log:5},{t:`빨간불`,d:`“처음부터 다시 할게.” 연습 녹음이 남아 있었다.`,at:[`secret2`,22,9,15],log:4},{t:`물에 잠긴 서가`,d:`들러붙은 테이프들. 누군가 여기서 끝까지 물을 퍼냈다.`,at:[`wetlock`,40,12,18],log:6},{t:`연필 한 자루`,d:`늘어진 테이프를 감는 법은 어디서나 같다.`,at:[`flooded`,31,6,16],log:7},{t:`목도리를 걸다`,d:`풀어서 걸면 된다고 했다. 바닥이 없어도 길이 되었다.`,at:[`tangle`,24,7,15],need:e=>e.abil.wire},{t:`소거실`,nul:!0,d:`별을 등지고 NULL이 떠 있었다.`,at:[`boss`,15,7,21],need:e=>e.seen?.boss||e.done},{t:`재생`,d:`가슴속 테이프가 돌았다. 오늘 저녁은 카레라고 했다.`,at:[`boss`,15,6,15],need:e=>e.done}],ci=(e,t)=>e.need?!!e.need(t):!!t.got[`log:`+e.log],li=[[`0년 3월 2일 · 하역 담당`,`“디지털 기록은 하룻밤에 전부 0이 됐다. 명령 하나가 모든 사본을 지웠다. 선반 위의 테이프만 남았다. 테이프를 지우려면 한 개씩 헤드에 걸어야 하니까. 그날부터 우리는 모든 것을 테이프로 만든다.”`],[`3년 6월 18일 · 크롬 서버실`,`“NULL은 통신망 어디에나 있다. 하지만 테이프는 만지지 못한다. 그래서 몸을 만들고 있다. 오늘 소거 헤드가 명령 없이 돌았다.”`],[`3년 6월 21일 · 서명 없음`,`“NULL이 물었다. 아무도 듣지 않는 목소리를 왜 보관하느냐고. 나는 대답하지 못했다.”`],[`3년 6월 24일 · 마지막 당직`,`“배달 로봇의 가슴에 테이프를 넣고 뒤쪽 탭을 부러뜨렸다. 이제 아무도 덮어쓸 수 없다. 목에는 여분 테이프를 감아 줬다. 딱 3초 분량. 넘어지면 되감으라고.”`],[`3년 6월 24일 · 연습 녹음`,`“아, 아. 이거 녹음되는 거 맞지? 빨간불 들어왔는데. …처음부터 다시 할게.”`],[`3년 6월 25일 · 외벽 정비사`,`“밖에서 보고서야 알았다. 이 방송국은 거대한 카세트다. 릴 두 개, 한쪽 면에 방 마흔다섯 개. 그런데 우리는 지금까지 한쪽 면만 돌리고 있었다.”`],[`2년 11월 9일 · 습식 보관고 사서`,`“냉각수가 새기 시작했다. 물이 고인 서가의 테이프는 서로 들러붙어 한 덩어리가 됐다. 젖은 테이프는 어디에도 걸리지 않는다. 털어서 말리는 수밖에 없다.”`],[`2년 12월 24일 · 습식 보관고 사서`,`“다리는 여분 테이프로 만들었다. 릴에 연필을 꽂아 돌리면 팽팽해진다. 어릴 때 늘어난 테이프를 그렇게 감았다. 오늘은 아무도 오지 않는 날이지만, 혹시 몰라 연필을 꽂아 둔다.”`]],ui=[[`slam`,`orbs`,`slam`,`beam`],[`orbs`,`slam`,`slam`,`beam`,`bombs`],[`slam`,`slam`,`beam`,`orbs`,`slam`,`bombs`]],di={name:`NULL`,def:`모든 녹음을 지우는 소거 헤드`,weak:[`spin`,`jump`],desc:`바닥을 내리친 직후 눈이 초록색이 된다. 그때가 기회다.`,more:`부품 번호를 닦아 내자 글자가 나왔다. “재생 헤드, 1호기.” 지우는 기계가 되기 전에는 듣는 기계였다.`,need:1};function fi(e){let t=e.boss;Object.assign(t,{on:!1,hp:24,max:24,x:t.x0,y:t.y0,mode:`sleep`,mt:0,seq:0,phase:0,k:0,beam:null,waves:[],bombs:[],dead:e.save.done,flash:0})}function pi(e,t){let n=e.boss;if(!(n.flash>0||n.dead||!n.on)&&(n.hp-=t,n.flash=.28,e.ev(`bossHit`,{x:n.x,y:n.y}),e.p.tape=Math.min(100,e.p.tape+5),e.addFlow(6,`boss`),!(n.hp>0))){Object.assign(n,{dead:!0,on:!1,beam:null,waves:[]}),e.live=[],e.shots=[],e.save.done=!0,e.save.codex.boss=(e.save.codex.boss??0)+1;for(let e of n.room.ents)e.type===`door`&&(e.closed=!1);e.ev(`bossDead`,{x:n.x,y:n.y}),e.p.state=`cut`,e.p.st=3.5}}function mi(e,t,n,r,i,a){let o=e.p,s=t.room,c=s.x+t.x1,l=s.x+t.x2,u=(c+l)/2,d=s.y+3;if(t.dead)return;if(!t.on){if(o.x>c+4&&o.x<l-4&&o.ground&&!a){t.on=!0,t.mode=`intro`,t.mt=0;for(let e of s.ents)e.type===`door`&&(e.closed=!0);e.hist=[],e.save.seen.boss=1,e.ev(`bossStart`)}return}t.mt+=n;let f=t.hp>16?0:t.hp>8?1:2,p=[1,1.2,1.4][f];t.phase=f;let m=e=>{t.mode=e,t.mt=t.k=0},h=(e,r,i)=>{t.x+=(e-t.x)*Math.min(1,i*n),t.y+=(r-t.y)*Math.min(1,i*n)};switch(t.mode){case`intro`:h(u,d+7,2),t.mt>2&&m(`idle`);break;case`idle`:h(C(o.x,c+4,l-4)+Math.sin(e.t*1.7)*3,d+7+Math.sin(e.t*3)*.4,1.6*p),t.mt>1.1/p&&(m(ui[f][t.seq++%ui[f].length]),t.mode===`beam`&&(t.dir=o.x>u?1:-1),t.mode===`beam`||t.mode===`slam`)&&e.ev(`charge`);break;case`slam`:{let r=.75/p;t.mt<r?h(C(o.x,c+2,l-2),d+8,7):t.mt>=r+.16&&!t.k?(t.y-=38*n,t.y<=d+1.6&&(t.y=d+1.6,t.k=1,t.mt=10,t.waves.push({x:t.x,d:1},{x:t.x,d:-1}),e.ev(`slam`,{x:t.x,y:d}))):t.mt>10+1.55/Math.sqrt(p)&&m(`idle`);break}case`orbs`:{h(C(o.x,c+8,l-8)+Math.sin(e.t*1.2)*6,d+6.5,2.5);let n=3+f*2,r=.52/p;if(t.k<n&&t.mt>.5+t.k*r){t.k++;let n=Math.hypot(o.x-t.x,o.y+.6-t.y)||1;e.shoot(t.x,t.y-1,(o.x-t.x)/n*8*p,(o.y+.6-t.y)/n*8*p)}t.mt>.5+n*r+.8&&m(`idle`);break}case`beam`:{let n=.95/p,r=(l-c)/11.2/p,i=t.dir>0?c+1:l-1;if(t.mt<n){h(i,d+8,8),t.beam={x:t.x,k:0};break}let s=(t.mt-n)/r;t.x=i+(l-c-2)*t.dir*s,t.y=d+8,t.beam={x:t.x,k:1},t.k||(t.k=1,e.ev(`beam`)),!a&&Math.abs(o.x-t.x)<.8&&o.y<t.y&&e.hurt(t.x),s>=1&&(t.beam=null,m(`idle`));break}case`bombs`:h(C(o.x,c+4,l-4),d+7.5,2.4),t.k<2+f&&t.mt>.4+t.k*.55&&(t.k++,t.bombs=t.bombs.filter(e=>!e.dead),t.bombs.push({x:t.x,y:t.y-1,vy:0,dead:!1,fuse:2.1}),e.ev(`dropBomb`,{x:t.x,y:t.y})),t.mt>2.6+f*.5&&m(`idle`)}t.mode!==`beam`&&(t.beam=null),hi(e,t,n,d,i);for(let r of t.waves)r.x+=r.d*9.5*p*n,!a&&Math.abs(r.x-o.x)<.5&&o.y<d+.75&&e.hurt(r.x);if(t.waves=t.waves.filter(e=>e.x>c&&e.x<l),a||t.dead)return;let g=t.mode===`slam`&&t.k,_=e.bossBox();g&&i&&S(i,_)?pi(e,2):S(_,r)&&(o.vy<-1&&o.y>t.y+.3?(e.stompBounce(.25),g&&pi(e,2)):g||e.hurt(t.x))}function hi(e,t,n,r,i){let a=e.p;for(let o of t.bombs)if(!o.dead){if(o.ref){let r=Math.hypot(t.x-o.x,t.y-o.y)||1;if(o.x+=(t.x-o.x)/r*20*n,o.y+=(t.y-o.y)/r*20*n,r<1.8){o.dead=!0,e.ev(`boom`,{x:o.x,y:o.y}),pi(e,3);continue}}else{o.vy-=45*n,o.y=Math.max(r,o.y+o.vy*n),o.y===r&&(o.vy=o.vy<-8?-o.vy*.35:0);let t=Math.ceil(o.fuse*3);o.fuse-=n,Math.ceil(o.fuse*3)!==t&&e.ev(`beep`,{x:o.x,y:o.y,n:2}),i&&Math.hypot(o.x-a.x,o.y-a.y)<1.9&&(o.ref=1,e.ev(`deflect`,{x:o.x,y:o.y}))}o.fuse<=0&&(o.dead=!0,e.ev(`boom`,{x:o.x,y:o.y+.4}),Math.hypot(a.x-o.x,a.y+.6-o.y)<2.2&&e.hurt(o.x))}}var gi={dock:[0,0],deck1:[3,0],crane:[3,1],belt:[5,0],archive:[8,0],manifest:[0,2],lift:[2,2],secret2:[6,2],drop:[0,3],tunnel:[2,3],coolant:[2,4],exchange:[6,3],secret1:[0,5],arena:[1,5],server:[3,5],deck2:[6,5],shaft:[8,2],winder:[8,6],flooded:[10,0],drain:[12,0],tangle:[12,1],mold:[14,0],wetlock:[10,2],dehum:[12,2],deck4:[14,2],quiet:[10,4],wedge:[12,4],deck5:[12,5],hall:[14,4],console:[10,6],still:[12,6],mics:[14,6],airlock:[10,8],deck6:[10,9],twin:[12,8],dish:[14,8],hull:[10,10],mast:[14,11],deck3:[6,8],metal:[3,8],furnace:[0,7],mag:[0,9],press:[3,10],boss:[5,10],flip:[8,9]},V=(e,t,n,...r)=>({a:e,b:t,kind:`side`,at:n,need:r}),_i=(e,t,n,...r)=>({a:e,b:t,kind:`hatch`,at:n,need:r}),vi=[V(`dock`,`deck1`,3),V(`deck1`,`belt`,3),V(`belt`,`archive`,3),_i(`archive`,`shaft`,44),V(`dock`,`crane`,20),V(`crane`,`belt`,3),_i(`crane`,`lift`,40),_i(`dock`,`manifest`,24,`dash`),V(`manifest`,`lift`,3),V(`lift`,`secret2`,3,`pause`),V(`secret2`,`shaft`,3,`dash`),_i(`lift`,`tunnel`,100,`dash`),_i(`manifest`,`drop`,14,`wire`),V(`deck2`,`shaft`,3),V(`server`,`deck2`,3),V(`arena`,`server`,3),_i(`drop`,`arena`,34),V(`secret1`,`arena`,20),V(`drop`,`tunnel`,3),V(`tunnel`,`exchange`,3),V(`exchange`,`shaft`,3),V(`drop`,`coolant`,20,`wire`),_i(`tunnel`,`coolant`,60),V(`coolant`,`exchange`,3),_i(`coolant`,`server`,100,`mag`),V(`shaft`,`wetlock`,20,`dash`),V(`shaft`,`quiet`,37,`dash`),_i(`shaft`,`winder`,40,`dash`),_i(`flooded`,`wetlock`,14),V(`flooded`,`drain`,3),V(`drain`,`mold`,3),V(`tangle`,`mold`,3),_i(`tangle`,`dehum`,40,`wire`),V(`wetlock`,`dehum`,3,`wire`),V(`dehum`,`deck4`,3),_i(`mold`,`deck4`,30),_i(`deck4`,`hall`,44,`wire`),V(`quiet`,`wedge`,3),V(`wedge`,`hall`,3),V(`quiet`,`deck5`,20),V(`deck5`,`hall`,3),_i(`hall`,`mics`,14),V(`still`,`mics`,3),V(`console`,`still`,3,`pause`),_i(`quiet`,`console`,44,`pause`),V(`winder`,`console`,3,`pause`),_i(`mics`,`dish`,30,`pause`),V(`winder`,`airlock`,37),V(`airlock`,`twin`,9),_i(`airlock`,`deck6`,14),V(`deck6`,`twin`,3),V(`twin`,`dish`,20),_i(`deck6`,`hull`,5),V(`hull`,`dish`,3),V(`hull`,`mast`,20),_i(`dish`,`mast`,40),V(`deck3`,`winder`,3,`wire`,`pause`,`dbl`),V(`metal`,`deck3`,3),V(`furnace`,`metal`,20),_i(`furnace`,`mag`,40),V(`mag`,`press`,20,`mag`),_i(`metal`,`press`,20,`mag`),V(`press`,`boss`,3),V(`boss`,`flip`,3,`null`),_i(`winder`,`flip`,28,`null`)],yi=`Galmuri11, sans-serif`;function bi(t,n,r){let i=t.getContext(`2d`),{width:a,height:o}=t,s=n.save,c=n.W,l=Math.min((a-90)/c.W,(o-130)/c.H),u=(a-c.W*l)/2,d=o-(o-40-c.H*l)/2-(r?10:20),f=e=>u+e*l,p=e=>d-e*l,m=(e,t,n,r,a,o)=>{i.font=`${r}px ${yi}`,i.fillStyle=a,i.textAlign=`center`,i.fillText(e,t,n,o)};i.fillStyle=`#140c08`,i.fillRect(0,0,a,o),i.strokeStyle=`rgba(255,178,60,.08)`,i.lineWidth=1,i.beginPath();for(let e=0;e<a;e+=28)i.moveTo(e,0),i.lineTo(e,o);for(let e=0;e<o;e+=28)i.moveTo(0,e),i.lineTo(a,e);i.stroke(),r&&xi(i,a,o);let h=new Set;for(let e of vi)s.visited[e.a]&&h.add(e.b),s.visited[e.b]&&h.add(e.a);for(let e of c.list){let t=s.visited[e.id];if(!t&&!h.has(e.id))continue;let r=f(e.x)+2,a=p(e.y+e.H)+2,o=e.W*l-4,c=e.H*l-4,u=r+o/2;if(!t){i.setLineDash([5,5]),i.strokeStyle=`rgba(255,233,196,.32)`,i.strokeRect(r,a,o,c),i.setLineDash([]),m(`?`,u,a+c/2+6,17,`rgba(255,233,196,.45)`);continue}i.globalAlpha=e.gray?.38:.85,i.fillStyle=ct[e.zone].mapColor,i.fillRect(r,a,o,c),i.globalAlpha=1,i.lineWidth=2,i.strokeStyle=e===n.room?`#fff`:`rgba(255,233,196,.75)`,i.strokeRect(r,a,o,c),m(e.name,u,a+15,12,`#fff4da`,o-4);let d=e.ents.filter(e=>e.type===`crate`&&!n.got(e.id)).length,g=e.ents.some(e=>[`log`,`cell`,`spool`,`scarf`,`track`].includes(e.type)&&!n.got(e.id));c>32&&(d||g)&&m([d?`상자 ${d}`:``,g?`?`:``].filter(Boolean).join(` · `),u,a+c-7,11,`rgba(255,244,218,.85)`,o-4),e.ents.some(e=>e.type===`deck`)&&(i.fillStyle=`#6dffb0`,i.beginPath(),i.moveTo(r+5,a+c-14),i.lineTo(r+14,a+c-9),i.lineTo(r+5,a+c-4),i.fill())}let g=t=>t===`null`?`#ffffff`:e[t].col;for(let e of vi){if(!s.visited[e.a]&&!s.visited[e.b])continue;let t=c.rooms[e.a],r=c.rooms[e.b],a=e.need.find(e=>!n.passes(e));i.fillStyle=a?g(a):`#ffe9c4`,e.kind===`side`?i.fillRect(f(r.x)-4,p(t.y+e.at+4)-1,8,4*l+2):i.fillRect(f(t.x+e.at)-1,p(r.y)-4,4*l+2,8)}i.fillStyle=`#fff`,i.strokeStyle=`#140c08`,i.beginPath(),i.arc(f(n.p.x),p(n.p.y+.6),5,0,7),i.fill(),i.stroke(),i.strokeStyle=`#fff`,i.beginPath(),i.arc(f(n.p.x),p(n.p.y+.6),10,0,7),i.stroke()}function xi(e,t,n){e.save(),e.lineWidth=5,e.strokeStyle=e.fillStyle=`#ffb23c`,e.beginPath(),e.roundRect(12,10,t-24,n-20,34),e.stroke(),e.lineWidth=3,e.globalAlpha=.7,e.strokeRect(34,26,t-68,34),e.beginPath(),e.moveTo(t*.22,n-10),e.lineTo(t*.25,n-34),e.lineTo(t*.75,n-34),e.lineTo(t*.78,n-10);for(let r of[t*.33,t*.67])for(let t of[118,40])e.moveTo(r+t,n/2),e.arc(r,n/2,t,0,7);e.stroke(),e.globalAlpha=1,e.font=`20px Michroma, sans-serif`,e.textAlign=`left`,e.fillText(`A`,48,50),e.textAlign=`right`,e.fillText(`C-90`,t-48,50),e.restore()}var Si=()=>document.activeElement?.click?.();function Ci(e,t,n=``){let r=p(`#over`);return r.innerHTML=e,r.className=`on `+n,c.overlay={key:t},yr(),r.querySelector(`button`)?.focus({preventScroll:!0}),r}function wi(){p(`#over`).className=``,p(`#over`).innerHTML=``,c.overlay=null,vr()}var Ti=()=>{an(`ui`),wi()},Ei=e=>e===`Escape`?Ti():Si();function ea(e){let t=performance.now(),n=()=>{performance.now()-t>450&&Ti()},r=Ci(`<div class="card k-${e.kind}"><div class="lab"><h2>${m(e.title)}</h2><em>${m(e.sub)}</em></div><div class="win"><u></u><u></u></div><p>${m(e.body)}</p>${e.act?`<div class="kk">${Tn(e.act)}${e.twice?Tn(e.act):``}</div>`:``}<button>계속</button></div>`,n);c.overlay.card=!0,r.querySelector(`button`).onclick=n}var ta=()=>{Ct(c.opt.music),vt(!c.opt.sound),c.ren&&(c.ren.noShake=!c.opt.shake)},na=[[`move`,`이동`],[`jump`,`점프`],[`spin`,`스핀`],[`dash`,`빨리감기`],[`rew`,`되감기`],[`drop`,`드롭`],[`up`,`저장`],[`map`,`지도`],[`pause`,`일시정지`]],ra={sent:`신호를 보냈습니다. 떨리지 않으면 USB 케이블로 연결해 다시 시험해 보세요.`,none:`이 브라우저와 패드 조합은 진동을 지원하지 않습니다. Chrome이나 Edge에서 열어 보세요.`,fail:`브라우저가 진동 요청을 거절했습니다. USB 연결이나 Chrome을 써 보세요.`,nopad:`먼저 패드를 연결하고 아무 버튼이나 누르세요.`};function ia(){let{sim:e,opt:t}=c,n=e.save.mods;an(`ui`),p(`#rewp`).hidden=!0;let r=(e,t,n)=>`<button data-o="${e}" aria-pressed="${n}">${t}<b>${n?`켬`:`끔`}</b></button>`,i=[[`map`,oa],[`mixer`,()=>sa()],[`scope`,()=>la(`scope`)],[`manual`,()=>la(`manual`)],[`slides`,()=>la(`slides`)]],a=na.filter(([t])=>!(t===`map`&&!n.map)&&!(t===`drop`&&!n.mixer)&&!([`rew`,`dash`].includes(t)&&!e.abil[t])),o=Ci(`<div class="panel pause"><h2>일시정지</h2><button id="go">계속하기</button>
    <div class="slots">${i.map(([e])=>n[e]?`<button data-m="${e}">${oi[e].gives}</button>`:`<span class="slot">빈 슬롯</span>`).join(``)}</div>
    ${r(`music`,`음악`,t.music)}${r(`sound`,`소리`,t.sound)}${r(`shake`,`화면 흔들림`,t.shake)}${r(`rumble`,`패드 진동`,t.rumble)}
    <button id="ot">진동 시험하기</button><p class="note hapnote" aria-live="polite" hidden></p>
    <button id="wd">마지막 저장 지점으로</button><button id="ng">처음부터 새로 시작</button>
    <div class="keys">${a.map(([e,t])=>`<span>${Tn(e)}${t}</span>`).join(``)}</div><p class="note padnote">${m(ur())}</p></div>`,Ei),s=e=>o.querySelector(e);s(`#go`).onclick=Ti;for(let[e,t]of i){let n=s(`[data-m=${e}]`);n&&(n.onclick=t)}o.querySelectorAll(`[data-o]`).forEach(e=>{e.onclick=()=>{let n=e.dataset.o;t[n]=!t[n],f(),ta(),an(`ui`),e.setAttribute(`aria-pressed`,String(t[n])),e.querySelector(`b`).textContent=t[n]?`켬`:`끔`,n===`rumble`&&t.rumble&&Er([[180,.7,.7]],5)}}),s(`#ot`).onclick=async()=>{let e=s(`.hapnote`);e.hidden=!1,e.textContent=`진동 신호를 보내는 중…`,e.textContent=ra[lr.state===`on`?await Er([[500,1,1,.8]],9,!0):`nopad`]??`다시 눌러 주세요.`},s(`#wd`).onclick=()=>{wi(),e.respawn()};let l=!1;s(`#ng`).onclick=()=>{l?(d(),location.reload()):(l=!0,s(`#ng`).textContent=`한 번 더 누르면 모든 진행이 지워집니다`)}}function aa(e){return c.sim.save.mods[e]?!0:(an(`clang`),c.overlay||ri(`${oi[e].gives}: 빈 슬롯`,`방송국 어딘가에 맞는 장치가 있다`,`bad`),!1)}function oa(){if(!aa(`map`))return;an(`ui`);let{sim:e}=c,t=e.save,n=e.totals,r=e.got(`log:5`),i=Ci(`<div class="panel map"><h2>${r?`C-90 · SIDE A`:`C-90 중계국`}</h2><canvas width="1120" height="560"></canvas>
    <div class="stat"><span>방 <b>${Object.keys(t.visited).length}/${n.rooms}</b></span><span>상자 <b>${e.count(`crate`)}/${n.crates}</b></span><span>녹음 <b>${e.count(`log`)}/${n.logs}</b></span><span>배터리 칸 <b>${e.count(`cell`)}/${n.cells}</b></span><span>쓰러짐 <b>${t.deaths}</b></span></div><button>닫기</button></div>`,Ti);i.querySelector(`button`).onclick=Ti,bi(i.querySelector(`canvas`),e,r)}function sa(e,t=``){if(!aa(`mixer`))return;an(`ui`);let{sim:n}=c,r=n.save.mix,i=n.room.ents.some(e=>e.type===`deck`&&e.near),a=r.cap-n.mixLen(),o=n.title,s=e=>{n.mixTitle(e),u(),sa(e,`타이틀곡: ${ei[e].name}`)},l=e=>{let t=ei[e],n=r.order.indexOf(e),a=n>=0;return`<button data-song="${e}" aria-pressed="${a}" ${i?``:`aria-disabled="true"`}><s style="background:${t.col}">${n===0?`★`:a?`✓`:`+`}</s><span><b>${m(t.name)} <small>${t.len}분</small></b><small>${m(t.look)}: ${m(t.passive)}</small><small>${Tn(`drop`)} ${m(t.drop)}: ${m(t.dropText)}</small></span></button>`},d=i?`누르면 끼우고 뺍니다. 끼운 곡의 동그라미를 누르거나 ${lr.state===`on`?Tn(`spin`):`<kbd>T</kbd>`} 버튼을 누르면 타이틀곡(★)이 됩니다.`:`편집은 재생 덱 앞에서만 할 수 있습니다.`,f=Ci(`<div class="panel mix"><h2>믹스테이프 <em>C-${r.cap}</em></h2>
    <div class="mixtop"><img alt="장착한 모습의 데키" src="${c.ren.dekkiPic()}"><div><p class="note">끼운 곡은 <b>항상 작동하고 데키의 몸에 보입니다.</b> 타이틀곡은 녹음 레벨이 가득 찼을 때 ${Tn(`drop`)} 버튼으로 터뜨립니다.</p>
    <div class="strip">${r.order.map(e=>`<i style="flex:${ei[e].len};background:${ei[e].col}"><b>${e===o?`★ `:``}${m(ei[e].name)}</b><u>${ei[e].len}분</u></i>`).join(``)}${a?`<i class="e" style="flex:${a}"><b>빈 구간</b><u>${a}분</u></i>`:``}</div>
    <p class="note mixmsg" aria-live="polite">${t||d}</p></div></div>
    <div class="trk">${ti.filter(e=>r.own[e]).map(l).join(``)}</div>
    <button id="x">닫기</button></div>`,e=>{let t=document.activeElement?.dataset.song;e===`Escape`?(u(),Ti()):e===`KeyT`?t&&i&&n.has(t)&&s(t):Si()});f.querySelectorAll(`[data-song]`).forEach(e=>{e.onclick=t=>{let r=e.dataset.song;if(!i)return an(`clang`);if(n.has(r)&&r!==n.title&&t.target.closest(`s`))return s(r);if(n.mixToggle(r)===`full`)return an(`clang`),sa(r,`${ei[r].name}은 ${ei[r].len}분이 필요한데 ${a}분 남았습니다. 다른 곡을 먼저 빼세요.`);n.shield=!1,u(),sa(r)}}),f.querySelector(`#x`).onclick=()=>{u(),Ti()},(e?f.querySelector(`[data-song="${e}"]`):f.querySelector(`.trk button`))?.focus({preventScroll:!0})}var ca={};function la(t,n=0){let{sim:r,ren:i}=c,a=r.save,o=[[`scope`,`적`],[`manual`,`능력`],[`slides`,`이야기`]].filter(([e])=>a.mods[e]);if(!o.length)return void aa(`scope`);let s=t&&a.mods[t]?t:o[0][0];an(`ui`);let l=(e,t=``)=>`<div class="pic ${t}"><img src="${e}" alt=""></div>`,u=s===`scope`?[...Object.values(lt).map(e=>[e.type,e.text]),[`boss`,di]].map(([e,t])=>{let n=a.codex[e]??0,r=`need`in t?t.need??5:5;return{name:t.name,open:n>0,body:()=>`${l(i.portrait(e))}<h3>${m(t.name)}</h3><p class="def">${m(t.def)}</p><p>${m(t.desc)}</p><p class="wk">통하는 공격 ${t.weak.map(e=>Tn(e)).join(``)}</p><p class="more">${n>=r?m(t.more):`뒷이야기까지 ${r-n}번 더 처치`}</p><p class="note">처치 ${n}회</p>`}}):s===`manual`?[{name:`테이프 스핀`,act:`spin`,desc:`목도리를 풀어 몸 둘레로 휘두른다.`,tips:[`노이즈 탄에 맞춰 쓰면 쏜 적에게 되돌아간다`,`떨어지는 중에 쓰면 낙하가 잠깐 느려진다`],open:!0},...Object.entries(e).map(([e,t])=>({...t,open:!!a.abil[e]}))].map(e=>({name:e.name,open:e.open,body:()=>`<div class="big">${Tn(e.act)}</div><h3>${m(e.name)}</h3><p>${m(e.desc)}</p>${e.tips.length?`<p class="def">여백의 메모</p><ul>${e.tips.map(e=>`<li>${m(e)}</li>`).join(``)}</ul>`:``}`})):si.map((e,t)=>({name:e.t,open:ci(e,a),body:()=>`${l(ca[t]??=i.scenePic(e.at,e.nul),`wide`)}<h3>${t+1}. ${m(e.t)}</h3><p>${m(e.d)}</p>${e.log===void 0?``:`<p class="more">${m(li[e.log][0])}<br>${m(li[e.log][1])}</p>`}`})),d=u[n]??u[0],f={scope:`아직 처치하지 않은 결함입니다.`,manual:`찢겨 나간 쪽입니다. 능력을 얻으면 채워집니다.`,slides:`이 칸에 끼울 슬라이드가 없습니다.`}[s],p=Ci(`<div class="panel arc"><div class="tabs">${o.map(([e,t])=>`<button data-tab="${e}" aria-pressed="${e===s}">${t}</button>`).join(``)}<span>${u.filter(e=>e.open).length}/${u.length}</span></div>
    <div class="cols"><div class="list">${u.map((e,t)=>`<button data-n="${t}" aria-pressed="${e===d}">${e.open?m(e.name):`???`}</button>`).join(``)}</div>
    <div class="det">${d.open?d.body():`<div class="pic none">?</div><h3>기록 없음</h3><p>${f}</p>`}</div></div><button id="x">닫기</button></div>`,Ei);p.querySelectorAll(`[data-tab]`).forEach(e=>{e.onclick=()=>la(e.dataset.tab)}),p.querySelectorAll(`[data-n]`).forEach(e=>{e.onclick=()=>la(s,Number(e.dataset.n))}),p.querySelector(`#x`).onclick=Ti;let h=p.querySelector(`[data-n="${u.indexOf(d)}"]`);h.focus({preventScroll:!0}),h.scrollIntoView({block:`nearest`})}function ua(e,t,n){let r=0,i=0,a=0,o=t=>{let n=document.createElement(`p`);return n.textContent=t,e.append(n),n},s=()=>{if(r>=t.length)return n();i===0&&o(``),e.lastElementChild.textContent=t[r].slice(0,++i),i%2&&an(`type`);let c=i>=t[r].length;c&&(r++,i=0),a=window.setTimeout(s,c?620:36)};return s(),()=>{clearTimeout(a),e.innerHTML=``,t.forEach(o),r=t.length,n()}}function da(e,t,n,r,i){let a=!1,o=Ci(`<div class="crt"><div class="txt"></div>${t}<button>건너뛰기</button></div>`,()=>l(),`black`),s=o.querySelector(`button`),c=ua(o.querySelector(`.txt`),e,()=>{a=!0,s.textContent=n,i?.(o)}),l=()=>a?r():c();s.onclick=l}function fa(){let{sim:e}=c,t=e.save,n=e.totals,r=e.count(`crate`)/n.crates,i=[`TYPE I`,`TYPE I`,`TYPE II`,`TYPE IV`,`MASTER TAPE`][+(r>=.95)+ +(e.count(`log`)===n.logs)+ +(t.deaths<=10)+ +(t.time<3600)];h(`end`),an(`deck`),da([`NULL은 데키를 지우려 했다. 지워지지 않았다. 가슴 뒤쪽의 탭이 부러져 있었다.`,`데키의 가슴에서 테이프가 돌기 시작했다.`,`“아, 아. 이거 녹음되는 거 맞지?”`,`“별일은 없고, 오늘 저녁은 카레야. 밖에 비 온다.”`,`“그냥, 네가 이걸 들으면 좋겠어서.”`,`소리는 별 사이로 흘러갔다. 누군가 듣고 있었다.`],`<div class="res" hidden><h2>SIDE A 끝</h2><div class="stat"><span>시간 <b>${Math.floor(t.time/60)}분 ${String(Math.floor(t.time%60)).padStart(2,`0`)}초</b></span><span>쓰러짐 <b>${t.deaths}</b></span><span>되감기 <b>${t.rewinds}</b></span><span>상자 <b>${Math.round(r*100)}%</b></span><span>녹음 <b>${e.count(`log`)}/${n.logs}</b></span></div><div class="rank">${i}</div><p>오른쪽 문이 열렸다. 테이프를 뒤집으면 SIDE B가 이어진다.</p></div>`,`계속 탐험하기`,()=>{wi(),h(`play`),mn(e.room.zone)},e=>{e.querySelector(`.res`).hidden=!1})}var pa=3;function ma(e,t,n,r){let i=[];for(let a=t+pa,o=0;a<n;a+=pa,o++){let t=Math.max(1,Math.min(r-5,Math.round(e+(o%2?3:-3)-2)));i.push([t,a-1,4,1])}return i}function ha(e,t,n,r){let i=[[0,0,n,3],[0,r-3,n,3],[0,0,1,r],[n-1,0,1,r]],a=[],o=[];for(let e of t){let t=e.side===`L`?10:e.side===`R`?n-10:e.lx+2;if(e.side===`D`){o.push([e.lx-3,e.lx+7]);continue}e.side!==`U`&&e.ly>3&&i.push([e.side===`L`?0:n-7,e.ly-1,7,1]);let s=e.side===`U`?r-2:e.ly;s>3&&a.push(...ma(t,3,s,n)),o.push([t-7,t+7])}for(let[t,n]of e.ents??[])(t===`deck`||t===`ability`)&&o.push([n-3,n+5]);for(let e=14;e<n-16;e+=11)o.some(([t,n])=>e+5>t&&e<n)||i.push([e,3,5,1+e*7%3]);return{solids:i,oneway:a}}function ga(e,[t,n,r,i={}]){switch(t){case`log`:return`log:${i.n}`;case`track`:case`mod`:return`${t}:${i.k}`;case`cell`:case`spool`:case`scarf`:return`${t}:${i.key}`;case`ability`:return`ability:${i.a}`;default:return`${e}:${t}@${n},${r}`}}function _a(){let e=Object.values(ct).flatMap(e=>e.rooms.map(t=>({zone:e.id,d:t}))),t=0,n=0;for(let{d:r}of e){let e=gi[r.id];if(!e)throw Error(`map.ts에 ${r.id}의 위치가 없다`);t=Math.max(t,e[0]+r.size[0]),n=Math.max(n,e[1]+r.size[1])}let r=t*30,i=n*17,a=new Uint8Array(r*i).fill(_.SOLID),o=Array(t*n),s=(e,t,n,o,s)=>{for(let c=Math.max(0,n);c<Math.min(i,n+s);c++)for(let n=Math.max(0,t);n<Math.min(r,t+o);n++)a[c*r+n]=e},c=(e,t)=>e<0||t<0||e>=r||t>=i?_.SOLID:a[(t|0)*r+(e|0)],l={},u={};for(let{zone:n,d:r}of e){let[e,i]=gi[r.id],a={id:r.id,name:r.name,zone:n,gray:!!r.gray,gravity:r.gravity??1,x:e*30,y:i*17,W:r.size[0]*30,H:r.size[1]*17,ents:[],reels:[],doors:[],windows:r.windows??[]};for(let n=0;n<r.size[1];n++)for(let s=0;s<r.size[0];s++){let c=(i+n)*t+e+s;if(o[c])throw Error(`${r.id}와 ${o[c].id}가 겹친다`);o[c]=a}l[r.id]=a,u[r.id]=[]}for(let e of vi){let t=l[e.a],n=l[e.b],r=e.need.at(-1),i=(e,t,n,i,a,o,s)=>u[e.id].push({to:t.id,side:n,need:r,lx:i,ly:a,at:[o,s]});if(e.kind===`side`){if(t.x+t.W!==n.x)throw Error(`${e.a}와 ${e.b}는 옆으로 붙어 있지 않다`);let r=t.y+e.at;if(r<n.y||r>=n.y+n.H)throw Error(`${e.a}-${e.b} 문이 ${e.b} 밖에 있다`);i(t,n,`R`,t.W,e.at,n.x-2.5,r),i(n,t,`L`,0,r-n.y,n.x+2.5,r)}else{if(t.y+t.H!==n.y)throw Error(`${e.a}와 ${e.b}는 위아래로 붙어 있지 않다`);let r=t.x+e.at;if(r<n.x||r+4>n.x+n.W)throw Error(`${e.a}-${e.b} 통로가 ${e.b} 밖에 있다`);i(t,n,`U`,e.at,t.H,r+2,n.y-2),i(n,t,`D`,r-n.x,0,r+2,n.y+3)}}for(let{d:t}of e){let e=l[t.id],n=t.gray?{...t,...ha(t,u[t.id],e.W,e.H)}:t,r=(t,n)=>n?.forEach(([n,r,i,a])=>s(t,e.x+n,e.y+r,i,a));s(_.AIR,e.x,e.y,e.W,e.H),r(_.SOLID,n.solids),r(_.AIR,n.carve),r(_.SPIKE_U,n.spikesU),r(_.SPIKE_D,n.spikesD),r(_.SOLID,n.solids2),r(_.CONV_R,n.convR),r(_.CONV_L,n.convL),r(_.ONEWAY,n.oneway),r(_.NOISE,n.noise);for(let t of n.ents??[]){let[n,r,i,a={}]=t,o={...a,type:n,x:e.x+r,y:e.y+i,id:ga(e.id,t)};(n===`mover`||n===`hook`&&o.per)&&(o.x2+=e.x,o.y2+=e.y),e.ents.push(o)}for(let[t,r,i,a,o]of n.reels??[])for(let n=0;n<i;n++)e.reels.push({id:`${e.id}:reel@${t},${r}#${n}`,x:e.x+t+n*a+.3,y:e.y+r+n*o});e.doors=u[e.id].map(({to:e,side:t,at:n,need:r})=>({to:e,side:t,at:n,need:r}))}let d=(e,t,n,r,i,a,o)=>e.ents.push({type:`gate`,need:t,pair:n,x:r,y:i,w:a,h:o,id:`${e.id}:gate:${t}@${r},${i}`,room:e});for(let e of vi){let t=l[e.a],n=l[e.b];if(e.kind===`side`){let r=n.x,i=t.y+e.at;s(_.AIR,r-2,i,4,4),e.need.forEach((a,o)=>{if(a===`dash`)return s(_.NOISE,r-1,i,1,4);d(t,a,e.a+`-`+e.b,r-1-o,i,1,4),d(n,a,e.a+`-`+e.b,r+o,i,1,4)})}else{let r=t.x+e.at,i=n.y;s(_.AIR,r,i-3,4,6);for(let e of[-3,-1,2])s(_.ONEWAY,r,i+e,4,1);for(let a of e.need)d(t,a,e.a+`-`+e.b,r,i-2,4,1),d(n,a,e.a+`-`+e.b,r,i+1,4,1)}}return{W:r,H:i,tiles:a,rooms:l,list:e.map(e=>l[e.d.id]),at:c,roomAt:(e,n)=>e<0||n<0||e>=r||n>=i?void 0:o[Math.floor(n/17)*t+Math.floor(e/30)]}}var va={crate:[1,1],tnt:[1,1],bounce:[1,1],bouncepad:[1,1]},ya=[`crate`,`tnt`,`bounce`,`bouncepad`],ba=new Set([`log`,`cell`,`track`,`spool`,`mod`,`scarf`]),xa=(e,t,n,r)=>Math.hypot(e-n,t-r),Sa=class{W=_a();save;p;room;boss;t=0;events=[];shots=[];live=[];hist=[];totals={crates:0,reels:0,logs:0,cells:0,rooms:0};flow=0;drop=null;shield=!1;shieldT=0;hint=null;jumpHeld=!1;rewBack=0;rewMax=0;rewT=0;rewAcc=0;rewReady=!0;lastFlow=``;hintK=null;hintT=0;echoes=[];start=[0,0];constructor(e){this.save=e??t();for(let e of this.W.list){this.totals.rooms++,this.totals.reels+=e.reels.length;for(let t of e.ents)this.initEnt(t,e),t.type===`start`&&(this.start=[t.x,t.y]),t.type===`crate`&&this.totals.crates++,t.type===`log`&&this.totals.logs++,t.type===`cell`&&this.totals.cells++}this.respawn(!0)}ev(e,t={}){this.events.push({type:e,...t})}get abil(){return this.save.abil}get maxHp(){return this.save.cells}got(e){return!!this.save.got[e]}histMax(){return b.hist+this.save.scarf*60}count(e){let t=0;for(let n of this.W.list)for(let r of n.ents)r.type===e&&this.got(r.id)&&t++;return t}gateOpen(e){return e.need===`wire`?this.got(`open:`+e.pair):this.passes(e.need)}passes(e){return e===`null`?this.save.done:!!this.abil[e]}get inBossFight(){return this.room===this.boss.room&&this.boss.on}has(e){return!!this.save.mods.mixer&&this.save.mix.order.includes(e)}get title(){return this.save.mods.mixer?this.save.mix.order[0]??null:null}dropping(e){return this.drop?.k===e}mixLen(){return this.save.mix.order.reduce((e,t)=>e+ei[t].len,0)}mixToggle(e){let t=this.save.mix,n=t.order.indexOf(e);return n>=0?(t.order.splice(n,1),`out`):this.mixLen()+ei[e].len>t.cap?`full`:(t.order.push(e),`in`)}mixTitle(e){let t=this.save.mix,n=t.order.indexOf(e);n>0&&(t.order.splice(n,1),t.order.unshift(e))}spinR(){return this.has(`bass`)?1.25:1}addFlow(e,t){if(this.drop)return;this.lastFlow===t&&(e*=x.repeat),this.lastFlow=t;let n=this.flowLv(),r=this.flow;this.flow=Math.min(100,this.flow+e),this.flowLv()>n&&this.ev(`flow`,{v:this.flowLv()}),r<100&&this.flow>=100&&this.title&&this.ev(`dropReady`,{k:this.title})}flowLv(){return Math.floor(this.flow/25)}get dropReady(){return!!this.title&&this.flow>=100&&!this.drop}startDrop(){let e=this.title;if(!e||!this.dropReady)return;let t=this.p;this.save.used.drop=1,this.drop={k:e,t:0,dur:ei[e].dur,n:0},e===`echo`&&(this.drop={...this.drop,path:this.hist.slice(-b.hist),hit:new Set,dur:2.2}),this.flow=0;for(let e of this.hist)e[7]=0;e===`blank`&&(t.tape=100,t.hp<this.maxHp&&(t.hp++,this.ev(`heal`,{why:`blank`})),t.inv=Math.max(t.inv,1.5)),this.ev(`drop`,{k:e,x:t.x,y:t.y+.6})}stepDrop(e){let t=this.drop,n=this.p;if(t){if(t.t+=e,t.k===`up`){n.inv=Math.max(n.inv,.1);let e={x:n.x-.8,y:n.y,w:1.6,h:y};for(let t of this.room.ents)t.type===`crate`&&!this.got(t.id)&&S(e,t)&&this.breakCrate(t)}if(t.k===`bass`&&t.n<3&&t.t>=t.n*.32){t.n++;let e=4.5+t.n*1.6;this.ev(`wave`,{x:n.x,y:n.y+.6,r:e}),this.blast(n.x,n.y+.6,e,2)}if(t.k===`magnet`){for(let e of this.foes())xa(e.x+e.w/2,e.y+e.h/2,n.x,n.y+.6)<11&&(e.held=!0);for(let e of this.shots)!e.ref&&xa(e.x,e.y,n.x,n.y)<11&&(e.life=0);if(t.t>=t.dur)for(let e of this.foes())e.held&&(e.held=!1,this.kill(e),this.gain(3,e.x,e.y))}if(t.k===`echo`&&t.path?.length){let e=t.path[Math.min(t.path.length-1,Math.floor(t.t/t.dur*t.path.length))],n={x:e[0]-1.6,y:e[1]-.4,w:3.2,h:2.1};for(let e of[...this.foes(),...this.room.ents.filter(e=>e.type===`crate`&&!this.got(e.id))])!t.hit.has(e)&&this.touches(e,n)&&(t.hit.add(e),e.type===`crate`?this.breakCrate(e):this.kill(e));this.inBossFight&&S(n,this.bossBox())&&pi(this,1)}t.t>=t.dur&&(this.drop=null,this.ev(`dropEnd`,{k:t.k}))}}foes(){return[...this.room.ents,...this.live].filter(e=>lt[e.type]&&!e.dead)}touches(e,t){let n=e.sat??(e.real?[e.real]:null);return n?n.some(e=>S(t,{x:e.x-.45,y:e.y-.45,w:.9,h:.9})):S(t,e)}bossBox(){return{x:this.boss.x-1.7,y:this.boss.y-1.5,w:3.4,h:3}}blast(e,t,n,r){for(let r of this.foes())xa(r.x+r.w/2,r.y+r.h/2,e,t)<n+.5&&this.kill(r);for(let r of this.room.ents)this.got(r.id)||r.dead||xa(r.x+.5,r.y+.5,e,t)>n||(r.type===`crate`?this.breakCrate(r):r.type===`tnt`&&this.arm(r));this.inBossFight&&xa(this.boss.x,this.boss.y,e,t)<n+2&&pi(this,r)}stepPassives(e){this.has(`cancel`)?!this.shield&&(this.shieldT+=e)>=14&&(this.shield=!0,this.ev(`shield`)):(this.shield=!1,this.shieldT=0);for(let t of this.echoes)(t.t-=e)<=0&&this.echoHit(t);this.echoes=this.echoes.filter(e=>e.t>0)}guard(){return this.shield?(this.shield=!1,this.shieldT=0,this.p.inv=1,this.ev(`guard`),!0):!1}echoHit(e){this.ev(`echo`,{x:e.x,y:e.y+.6});let t=1.5*this.spinR(),n={x:e.x-t,y:e.y-.1,w:t*2,h:1.5};for(let e of[...this.room.ents,...this.live])e.dead||e.stomp&&this.got(e.id)||!e.w||!this.touches(e,n)||(e.type===`crate`?this.breakCrate(e):e.type===`tnt`?this.arm(e):lt[e.type]&&!lt[e.type].armored&&this.kill(e));this.inBossFight&&this.boss.mode===`slam`&&this.boss.k&&S(n,this.bossBox())&&pi(this,1)}initEnt(e,t){e.room=t;let n=va[e.type]??lt[e.type]?.size;n&&(e.w=n[0],e.h=n[1]),e.x0??=e.x,e.y0??=e.y,Object.assign(e,{t:0,dead:!1,vx:0,vy:0,dx:0,dy:0,dir:-1,st:0,flash:0,fuse:0,sat:null,real:null,g:null,held:!1,kb:0,rush:0}),e.type===`fall`&&(e.h=.5,e.state=0),e.type===`mover`&&(e.h=.5),e.type===`strap`&&(e.h=.3,e.k=e.hold=0),e.type===`door`&&(e.openT=0,e.k=+!!e.open,e.closed=!e.open),e.hard=!!lt[e.type]&&(this.save.skill[e.type]??0)>=6,e.stomp=ya.includes(e.type),e.type===`strap`&&this.p&&this.stepStrap(e,0),e.type===`boss`&&(this.boss=e)}resetRoom(e){for(let t of e.ents)(lt[t.type]||t.type===`tnt`||t.type===`fall`||t.type===`strap`)&&(t.x=t.x0,t.y=t.y0,this.initEnt(t,e)),t.type===`switch`&&(t.t=0),t.type===`arena`&&(t.on=!1,t.wave=-1,t.mobs=[]),t.type===`door`&&(t.closed=!t.open,t.openT=0);this.shots=[],this.live=[]}enterRoom(e){if(this.room=e,this.resetRoom(e),this.drop)for(let e of this.foes())e.held=!1;let t=!this.save.visited[e.id];this.save.visited[e.id]=1,this.ev(`room`,{room:e,fresh:t});let n=e.ents.find(e=>e.hard&&!e.dead&&!this.save.hard[e.type]);n&&(this.save.hard[n.type]=1,this.ev(`hard`,{kind:n.type}))}respawn(e=!1){let t=this.save.deck?this.W.rooms[this.save.deck]?.ents.find(e=>e.type===`deck`):null,[n,r]=t?[t.x+1,t.y]:this.start;this.p={...E(n,r),hp:this.maxHp,tape:100,inv:1,state:`play`,st:0,safe:[n,r],safeT:0},this.hist=[],this.shots=[],this.flow=0,this.drop=null,this.shield=this.has(`cancel`),this.room=this.W.roomAt(n,r+.5),this.resetRoom(this.room),fi(this),this.save.visited[this.room.id]=1,e||this.ev(`respawn`),this.ev(`room`,{room:this.room})}solids(e){return e.ents.filter(e=>!e.dead&&(e.stomp&&!this.got(e.id)||e.type===`door`&&e.closed||e.type===`gate`&&!this.gateOpen(e)))}plats(e){return e.ents.filter(e=>e.type===`mover`||e.type===`fall`&&e.state<2||e.type===`strap`&&e.k>.12)}hooksIn(e){return e.ents.filter(t=>t.type===`hook`&&!e.ents.some(e=>e.type===`chewed`&&!e.dead&&e.x0===t.x0&&e.y0===t.y0))}step(e,t=1/60){let n=this.p;if(this.events.length=0,n.state!==`dead`&&(this.save.time+=t),e.rew||(this.rewReady=!0),n.state===`cut`){this.t+=t,(n.st-=t)<=0&&(n.state=`play`);return}if(n.state===`dead`){(n.st-=t)<=0&&this.respawn();return}if(n.state===`dying`||n.state===`hazard`)return this.stepDown(e,t);if(n.state===`rew`)return this.stepRew(t,e);let r=this.dropping(`lull`)?t*.3:t;if(this.t+=r,e.rew&&this.canRew()&&this.hist.length>12)return this.startRew();e.dropP&&this.startDrop(),(e.l||e.r)&&(this.save.used.move=1);let i=this.room;this.updateMovers(i,r),this.stepHint(t),this.stepPassives(t),this.stepDrop(t);let a=(this.has(`up`)?1.12:1)*(this.dropping(`up`)?1.45:1);te({W:this.W,abil:this.abil,mod:{run:a},sol:this.solids(i),plats:this.plats(i),hooks:this.hooksIn(i)},n,e,t,this.hooks),n.inv-=t,n.tape<b.regenTo&&this.abil.rew&&(n.tape=Math.min(b.regenTo,n.tape+b.regen*t));let o=this.W.roomAt(n.x,n.y+.5);o&&o!==this.room&&this.enterRoom(o),this.trackSafeSpot(t),this.stepEnts(this.room,r,e,!1),n.state===`play`&&(ie(this.W,n)&&this.hazard(`spike`),n.state===`play`&&(this.hist.push([n.x,n.y,n.vx,n.vy,n.face,n.hp,n.ground,this.flow]),this.hist.length>this.histMax()&&this.hist.shift()))}hooks={ev:(e,t)=>{this.ev(e,t);let n=this.save.used;e===`jump`&&(n.jump=1),e===`djump`&&(n.dbl=1,this.addFlow(x.djump,`djump`)),e===`dash`&&(n.dash=1,this.addFlow(x.dash,`dash`)),e===`hook`&&(n.wire=1,this.addFlow(x.dash,`hook`)),e===`spin`&&(n.spin=1,this.has(`echo`)&&this.echoes.push({t:.35,x:this.p.x,y:this.p.y}))},stomp:(e,t)=>this.stompCrate(e,t),head:e=>{e.type===`crate`?this.breakCrate(e):e.type===`tnt`&&this.arm(e)},land:e=>{e.type===`fall`&&e.state===0&&(e.state=1,e.t=.55,this.ev(`crack`,{x:e.x,y:e.y}))},ram:e=>{e.type===`crate`&&this.breakCrate(e)}};stepDown(e,t){let n=this.p;if(n.st-=t,e.rew&&this.canRew())return this.startRew();n.st>0||(n.state===`dying`?(n.state=`dead`,n.st=1,this.save.deaths++,this.ev(`dead`)):([n.x,n.y]=n.safe,Object.assign(n,{vx:0,vy:0,dashT:0,spinT:0,state:`play`,inv:1.1,inNoise:!1,on:null,fling:!1,wet:0}),this.hist=[],this.ev(`safe`)))}trackSafeSpot(e){let t=this.p;if(!t.ground||t.on||t.oneway){t.safeT=0;return}t.safeT+=e;let n=e=>this.W.at(t.x+e,t.y-.5)===_.SOLID;t.safeT>.12&&n(0)&&n(-.8)&&n(.8)&&!this.dangerAt(t.x,t.y)&&(t.safe=[t.x,t.y])}dangerAt(e,t){let n={x:e-.8,y:t,w:1.6,h:y};return this.room.ents.some(t=>t.type===`laser`&&S(n,{x:t.x,y:t.y,w:1,h:t.h})||t.type===`press`&&S(n,{x:t.x,y:t.y,w:t.w,h:t.h})||lt[t.type]&&!t.dead&&S({...n,x:e-2,w:4},t))}stepHint(e){let t=this.save.used,n=this.p,r=this.room,i=e=>r.ents.some(t=>t.type===e&&!t.dead&&!this.got(t.id)&&Math.abs(t.x-n.x)<2.6&&Math.abs(t.y-n.y)<3.5),a=null,o=4;t.move?!t.jump&&r.id===`dock`&&n.x-r.x>8?[a,o]=[`jump`,2.5]:!t.spin&&i(`crate`)?[a,o]=[`spin`,3]:!t.drop&&this.dropReady&&this.foes().length?[a,o]=[`drop`,.6]:this.abil.rew&&!t.rew&&r.id===`archive`&&t.switch?a=`rew`:this.abil.dash&&!t.dash&&r.id===`arena`?[a,o]=[`dash`,3]:this.abil.dbl&&!t.dbl&&r.id===`twin`?a=`jump`:this.abil.wire&&!t.wire&&r.id===`tangle`?[a,o]=[`spin`,6]:!t.crank&&r.id===`flooded`&&r.ents.some(e=>e.type===`strap`&&Math.abs(e.x-1-n.x)<2.6&&Math.abs(e.y0-n.y)<1)&&([a,o]=[`spin`,7]):[a,o]=[`move`,3],a===this.hintK?a&&(this.hintT+=e):(this.hintK=a,this.hintT=0),this.hint=a&&this.hintT>o?a:null}stepStrap(e,t){(e.hold-=t)<=0&&(e.k=Math.max(0,e.k-t/(e.slack??11)));let n=C((this.p.x-e.x)/e.w,0,1),r=e.y0-.3-(1-e.k)*(e.deep??3)*4*n*(1-n);e.dy=this.p.on===e?r-e.y:0,e.y=r}updateMovers(e,t){for(let n of e.ents){if(n.type===`strap`&&this.stepStrap(n,t),n.type===`mover`||n.type===`hook`&&n.per){let[e,t]=le({x:n.x0,y:n.y0,x2:n.x2,y2:n.y2,per:n.per},this.t);n.dx=Math.abs(e-n.x)>1?0:e-n.x,n.dy=Math.abs(t-n.y)>1?0:t-n.y,n.x=e,n.y=t}n.type===`fall`&&(n.state===1&&(n.t-=t)<=0?(n.state=2,n.t=2.2,this.ev(`fall`,{x:n.x,y:n.y})):n.state===2&&(n.vy-=40*t,n.y+=n.vy*t,(n.t-=t)<=0&&(n.state=0,n.vy=0,n.y=n.y0,this.ev(`back`,{x:n.x,y:n.y}))))}}canRew(){return!!this.abil.rew&&this.rewReady&&this.hist.length>4&&this.p.tape>=14}get rewDiscount(){return this.has(`blank`)?.65:1}startRew(){let e=this.p;this.rewReady=!1,e.state=`rew`,e.tape-=b.rewBase*this.rewDiscount,e.spinT=e.dashT=0,e.hook=null,e.fling=!1,this.rewAcc=this.rewT=this.rewBack=0,this.rewMax=this.hist.length,this.save.rewinds++,this.save.used.rew=1,this.ev(`rewStart`)}stepRew(e,t){let n=this.p;this.rewT+=e;let r=b.rewSlow+(b.rewFast-b.rewSlow)*C((this.rewT-.5)/.7,0,1),i=e*r/b.rewWorld,a;for(this.t+=i,this.updateMovers(this.room,i),this.stepEnts(this.room,i,t,!0),this.rewAcc+=r;this.rewAcc>=1&&this.hist.length;)a=this.hist.pop(),this.rewAcc--,this.rewBack++,n.tape-=b.rewCost/60*this.rewDiscount;a&&([n.x,n.y,n.vx,n.vy,n.face]=a,n.ground=a[6],n.hp=Math.max(n.hp,a[5]),this.flow=Math.max(this.flow,a[7]));let o=this.W.roomAt(n.x,n.y+.5);o&&o!==this.room&&this.enterRoom(o);let s=O(this.solids(this.room),n.x,n.y)||D(this.W,n.x,n.y,n)||ie(this.W,n);(this.hist.length<2||(!t.rew||n.tape<=0)&&!s)&&(n.hp=Math.max(1,n.hp),n.tape=Math.max(0,n.tape),Object.assign(n,{state:`play`,vx:n.vx*.4,vy:C(n.vy,-2,6),inv:.7,airDash:!0,djump:!0,jumping:!1,on:null}),this.ev(`rewEnd`))}get untouchable(){return this.dropping(`cancel`)||this.dropping(`up`)}hurt(e,t=1,n){let r=this.p;return r.inv>0||r.state!==`play`||r.dashT>0||r.inNoise||this.untouchable||this.guard()?!1:(this.flow=Math.max(0,this.flow-x.hit),n&&this.save.skill[n]&&(this.save.skill[n]=Math.max(0,this.save.skill[n]-3)),r.hp-=t,r.inv=1.3,r.vx=(r.x<e?-1:1)*9,r.vy=9,r.ground=r.fling=!1,r.spinT=0,r.hook=null,this.ev(`hurt`),r.hp<=0&&this.die(),!0)}hazard(e){let t=this.p;if(t.state===`play`&&!(e!==`spike`&&(t.inv>0||t.dashT>0||t.inNoise||this.untouchable))){if(this.guard()){if(e!==`spike`)return}else if(this.flow=Math.max(0,this.flow-x.hit),t.hp--,this.ev(`hurt`,{hz:1}),t.hp<=0)return this.die();t.hook=null,t.state=`hazard`,t.st=this.canRew()?.5:.3}}die(){this.p.hook=null,this.p.state=`dying`,this.p.st=this.canRew()?1.25:.5,this.drop=null,this.ev(`dying`,{can:this.canRew()})}breakCrate(e){this.got(e.id)||(this.save.got[e.id]=1,this.ev(`crate`,{x:e.x+.5,y:e.y+.5}),this.gain(2+Math.abs(Math.floor(e.x*7+e.y*3))%3,e.x+.5,e.y+.6),this.addFlow(x.crate,`crate`))}dropCrate(e,t,n){let r=e=>e!==_.AIR&&e!==_.SPIKE_U&&e!==_.SPIKE_D&&e!==_.NOISE,i=e.y,a=r(this.W.at(e.x+.5,e.y-.02))?Math.floor(e.y-.02)+1:-1e9;for(let n of t.ents)n!==e&&n.stomp&&!n.dead&&!this.got(n.id)&&Math.abs(n.x-e.x)<.9&&n.y<e.y-.4&&(a=Math.max(a,n.y+1));if(e.y<=a+.001){e.y=Math.max(e.y,a),e.vy=e.dy=0;return}e.vy=Math.max(-16,e.vy-50*n);let o=e.y+e.vy*n;r(this.W.at(e.x+.5,o))&&(o=Math.floor(o)+1),o<=a&&(o=a,e.vy=0),e.y=o,e.dy=e.y-i,e.vy===0&&this.ev(`land`,{v:6})}arm(e){!e.fuse&&!e.dead&&(e.fuse=3,this.ev(`beep`,{x:e.x,y:e.y,n:3}))}stompCrate(e,t){return e.type===`crate`?(this.breakCrate(e),t.jump?b.stompHi:b.stomp):e.type===`tnt`?(this.arm(e),t.jump?b.stompHi:b.stomp):(e.sq=1,this.ev(`boing`,{x:e.x+.5,y:e.y+1}),b.bounce)}explode(e){if(e.dead)return;e.dead=!0,e.fuse=0;let t=e.x+.5,n=e.y+.5,r=this.p;this.ev(`boom`,{x:t,y:n});for(let r of[...this.room.ents,...this.live])r===e||r.dead||this.got(r.id)||xa(r.x+(r.w||1)/2,r.y+(r.h||1)/2,t,n)>2.7||(r.type===`crate`?this.breakCrate(r):r.type===`tnt`?r.fuse=Math.min(r.fuse||9,.12):lt[r.type]&&this.kill(r));xa(r.x,r.y+.6,t,n)<2.4&&this.hurt(t),this.inBossFight&&xa(this.boss.x,this.boss.y,t,n)<4&&pi(this,2)}gain(e,t,n){let r=this.save,i=this.p,a=this.reelsPerCell;r.reels+=e,r.bank+=e,i.tape=Math.min(100,i.tape+e*1.6),this.ev(`reel`,{n:e,x:t,y:n}),r.bank<a||(r.bank-=a,i.hp<this.maxHp&&i.hp>0&&(i.hp++,this.ev(`heal`)))}get reelsPerCell(){return this.has(`lull`)?28:b.reelsPerCell}kill(e){if(e.dead)return;e.dead=!0;let t=this.save;t.kills++,t.skill[e.type]=(t.skill[e.type]??0)+1,this.p.tape=Math.min(100,this.p.tape+10),this.ev(`kill`,{x:e.x+e.w/2,y:e.y+e.h/2,kind:e.type}),this.gain(e.hard?5:2,e.x+e.w/2,e.y+.5),this.addFlow(x.kill,`kill`+e.type);let n=t.codex[e.type]=(t.codex[e.type]??0)+1;t.mods.scope&&(n===1||n===5)&&this.ev(`codex`,{kind:e.type,n})}get atDoor(){return this.room.doors.some(e=>xa(this.p.x,this.p.y,e.at[0],e.at[1])<5)}stompBounce(e=.15){let t=this.p;t.vy=this.jumpHeld?b.stompHi:b.stomp,t.jumping=!1,t.airDash=t.djump=!0,t.inv=Math.max(t.inv,e),this.ev(`stomp`,{x:t.x,y:t.y})}spinBox(){let e=this.p,t=this.spinR();return e.spinT>0?{x:e.x-1.25*t,y:e.y-.1,w:2.5*t,h:1.45+(t-1)*.5}:null}stepEnts(e,t,n,r){let i=this.p,a=w(i),o=r?null:this.spinBox();if(!r){let t=this.dropping(`magnet`)?11:this.has(`magnet`)?2.8:1;for(let n of e.reels)!this.got(n.id)&&Math.abs(n.x-i.x)<.8*t&&Math.abs(n.y-i.y-.6)<t&&(this.save.got[n.id]=1,this.gain(1,n.x,n.y))}for(let s of[...e.ents,...this.live])if(!(s.dead||s.stomp&&this.got(s.id))&&(s.flash-=t,s.sq>0&&(s.sq-=t*4),lt[s.type]?this.stepEnemy(s,t,a,o,r):this.stepThing(s,e,t,n,a,o,r),i.state!==`play`&&i.state!==`rew`))return;this.stepShots(e,t,a,o,r)}stepThing(e,t,n,r,i,a,o){let s=this.p;if(ba.has(e.type))o||this.pickUp(e);else switch(e.type){case`drip`:!o&&s.dashT<=0&&(!e.on||ae(e,this.t))&&S({x:e.x+.15,y:e.y,w:.7,h:e.h},i)&&(s.wet<=0&&this.ev(`soak`,{x:s.x,y:s.y+.9}),s.wet=b.wet,s.hook&&(this.ev(`slip`,{x:s.hook.x+.5,y:s.hook.y+.5,wet:!0}),j(s)));break;case`strap`:if(a&&e.flash<=0)for(let t of[e.l?e.x-1.1:null,e.r?e.x+e.w+1.1:null])t!==null&&S(a,{x:t-.6,y:e.y0,w:1.2,h:1.6})&&(e.flash=.4,e.turn=(e.turn??0)+1,e.k=Math.min(1,e.k+.36),e.hold=2.5,this.save.used.crank=1,this.ev(`crank`,{x:t,y:e.y0+.9,k:e.k}));break;case`gate`:{if(e.need!==`wire`||!a||this.gateOpen(e)||e.flash>0||Math.hypot(s.x-C(s.x,e.x,e.x+e.w),s.y+.7-C(s.y+.7,e.y,e.y+e.h))>3.4)break;e.flash=.4;let t={x:e.x+e.w/2,y:e.y+e.h/2};this.abil.wire?(this.save.got[`open:`+e.pair]=1,this.ev(`winch`,t)):this.ev(`slip`,t);break}case`crate`:this.dropCrate(e,t,n),a&&S(a,e)&&this.breakCrate(e);break;case`tnt`:{if(this.dropCrate(e,t,n),a&&S(a,e)&&!e.fuse&&this.explode(e),e.fuse<=0)break;let r=Math.ceil(e.fuse);e.fuse-=n,e.fuse<=0?this.explode(e):Math.ceil(e.fuse)!==r&&this.ev(`beep`,{x:e.x,y:e.y,n:Math.ceil(e.fuse)});break}case`laser`:!o&&ae(e,this.t)&&S({x:e.x+.36,y:e.y,w:.28,h:e.h},i)&&this.hazard(`laser`);break;case`press`:{let t=se(e,this.t);t>=1&&!e.dn&&(e.dn=1,this.ev(`press`,{x:e.x+1,y:e.y})),t<.5&&(e.dn=0),!o&&S(ce(e,this.t),i)&&this.hazard(`press`);break}case`door`:e.openT>0&&(e.openT-=n)<=0&&(S(i,e)?e.openT=.05:(e.closed=!0,this.ev(`doorClose`,{x:e.x,y:e.y})));break;case`switch`:if(e.t-=n,a&&e.t<=0&&S(a,{x:e.x,y:e.y,w:.9,h:1.4})){let n=t.ents.find(t=>t.type===`door`&&t.key===e.door);n.closed=!1,n.openT=e.t=e.time,this.save.used.switch=1,this.ev(`switch`,{x:e.x,y:e.y,time:e.time})}break;case`ability`:{let t=e.a;if(o||this.abil[t]||e.arena&&!this.got(`arena:`+e.arena))break;Math.abs(s.x-e.x-.5)<1&&Math.abs(s.y-e.y)<1.6&&(this.abil[t]=1,this.hist=[],Object.assign(s,{state:`cut`,st:.4,vx:0,hook:null,tape:100}),this.ev(`ability`,{a:t,x:e.x+.5,y:e.y+1}));break}case`deck`:if(e.near=Math.abs(s.x-e.x-1)<1.8&&Math.abs(s.y-e.y)<1.5&&!this.inBossFight,e.near&&!o&&r.useP&&s.ground){this.save.deck=t.id;for(let e of this.W.list)e!==t&&this.resetRoom(e);Object.assign(s,{state:`cut`,st:.9,vx:0,tape:100,hp:this.maxHp}),this.ev(`deck`,{x:e.x+1,y:e.y+1})}break;case`arena`:this.stepArena(e,t);break;case`boss`:mi(this,e,n,i,a,o)}}pickUp(e){let t=this.p,n=this.save;this.got(e.id)||Math.abs(t.x-e.x-.4)>=.9||Math.abs(t.y-e.y)>=1.3||(n.got[e.id]=1,e.type===`cell`&&(n.cells++,t.hp=this.maxHp),e.type===`track`&&(n.mix.own[e.k]=1,this.has(e.k)||this.mixToggle(e.k)),e.type===`spool`&&(n.mix.cap+=15),e.type===`scarf`&&n.scarf++,e.type===`mod`&&(n.mods[e.k]=1,e.k===`mixer`&&(n.mix.own.up=1,this.has(`up`)||this.mixToggle(`up`))),this.ev(e.type===`track`?`gotTrack`:e.type,{n:e.n,k:e.k,x:e.x+.4,y:e.y+.6}))}stepShots(e,t,n,r,i){let a=this.p,o=this.boss;for(let e of this.shots){if(e.x+=e.vx*t,e.y+=e.vy*t,e.life-=t,this.W.at(e.x,e.y)===_.SOLID&&(e.life=0),r&&!e.ref&&xa(e.x,e.y,a.x,a.y+.6)<1.6){let[t,n]=this.inBossFight?[o.x,o.y]:[e.ox,e.oy],r=xa(t,n,e.x,e.y)||1;Object.assign(e,{vx:(t-e.x)/r*17,vy:(n-e.y)/r*17,ref:1,life:2}),this.addFlow(x.deflect,`deflect`),this.ev(`deflect`,{x:e.x,y:e.y})}else!e.ref&&!i&&S({x:e.x-.25,y:e.y-.25,w:.5,h:.5},n)&&(this.dropping(`cancel`)||this.hurt(e.x))&&(e.life=0);if(e.ref){let t=this.foes().find(t=>S({x:e.x-.4,y:e.y-.4,w:.8,h:.8},t));t&&(this.kill(t),e.life=0),this.inBossFight&&xa(e.x,e.y,o.x,o.y)<2&&(pi(this,1),e.life=0)}e.life<=0&&this.ev(`pop`,{x:e.x,y:e.y})}this.shots=this.shots.filter(e=>e.life>0)}shoot(e,t,n,r){this.shots.push({x:e,y:t,vx:n,vy:r,ox:e,oy:t,life:5}),this.ev(`shot`,{x:e,y:t})}stepEnemy(e,t,n,r,i){let a=this.p,o=this.W,s=lt[e.type];if(e.held)e.x+=(a.x-e.w/2-e.x)*5*t,e.y+=(a.y+1.6-e.y)*5*t,e.sat=e.real=null;else if(e.hard&&(t*=1.35),e.t+=t,e.kb&&(e.x+=e.kb*t,e.kb*=.86,Math.abs(e.kb)<.5&&(e.kb=0),o.at(e.x+(e.kb>0?e.w:0),e.y+.3)===_.SOLID&&(e.x-=e.kb*t,e.kb=0)),!(s.step?.({sim:this,e,dt:t,ghost:i,spin:r,body:n,walk:n=>{if(e.still){e.dir=a.x<e.x?-1:1;return}let r=e.x+e.dir*n*t,i=e.dir>0?r+e.w:r,s=o.at(i,e.y-.5),c=s!==_.SOLID&&s!==_.CONV_L&&s!==_.CONV_R,l=e.room.doors.some(t=>Math.abs(t.at[1]-e.y)<3&&Math.abs(i-t.at[0])<7&&Math.sign(t.at[0]-i)===e.dir);c||l||o.at(i,e.y+.3)!==_.AIR||this.solids(e.room).some(t=>S({x:r,y:e.y+.1,w:e.w,h:.5},t))?(e.dir*=-1,e.rush=0):e.x=r}})||i||e.dead)){if(r&&S(r,e)){if(!s.armored)return this.kill(e);e.flash<=0&&(e.flash=.3,e.kb=(e.x+e.w/2>a.x?1:-1)*11,e.rush=e.t=0,a.vx=-Math.sign(e.kb)*6,this.ev(`clang`,{x:e.x+.5,y:e.y+.6}))}if(S({x:e.x+.1,y:e.y+.05,w:e.w-.2,h:e.h-.1},n)){if(this.dropping(`up`)||a.hook&&Math.hypot(a.vx,a.vy)>5)return this.kill(e);a.vy<-1&&a.y>e.y+e.h*.35&&!s.spiky?(this.stompBounce(),this.kill(e)):this.hurt(e.x+e.w/2,1,e.type)}}}stepArena(e,t){if(this.got(`arena:`+e.key))return;let n=t.ents.filter(e=>e.type===`door`),r=this.p;if(!e.on){if(r.x>t.x+e.x1&&r.x<t.x+e.x2&&r.ground){Object.assign(e,{on:!0,wave:-1,mobs:[]});for(let e of n)e.closed=!0,e.openT=0;this.ev(`lock`)}}else if(e.mobs.every(e=>e.dead)){if(e.wave++,e.wave>=e.waves.length){this.save.got[`arena:`+e.key]=1,e.on=!1,this.live=[];for(let e of n)e.closed=!1;this.ev(`unlock`)}else e.mobs=e.waves[e.wave].map(([n,r,i],a)=>{let o={type:n,x:t.x+r,y:t.y+i,id:`wave:${e.wave}:${a}`};return this.initEnt(o,t),this.ev(`spawn`,{x:o.x+.5,y:o.y+.5}),o}),this.live=e.mobs,r.inv=Math.max(r.inv,.5)}}},Ca=1e3,wa=1001,Ta=1002,Ea=1003,eo=1004,to=1005,no=1006,ro=1007,io=1008,ao=1009,oo=1010,so=1011,co=1012,lo=1013,uo=1014,fo=1015,po=1016,mo=1017,ho=1018,go=1020,_o=35902,vo=35899,yo=1021,bo=1022,xo=1023,So=1026,Co=1027,wo=1028,To=1029,Eo=1030,es=1031,ts=1033,ns=33776,rs=33777,is=33778,as=33779,os=35840,ss=35841,cs=35842,ls=35843,us=36196,ds=37492,fs=37496,ps=37808,ms=37809,hs=37810,gs=37811,_s=37812,vs=37813,ys=37814,bs=37815,xs=37816,Ss=37817,Cs=37818,ws=37819,Ts=37820,Es=37821,ec=36492,tc=36494,nc=36495,rc=36283,ic=36284,ac=36285,oc=36286,sc=2300,cc=2301,lc=2302,uc=2400,dc=2401,fc=2402,pc=3200,mc=3201,hc=`srgb`,gc=`srgb-linear`,_c=`linear`,vc=`srgb`,yc=7680,bc=35044,xc=35048,Sc=2e3,Cc=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wc=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tc=Math.PI/180,Ec=180/Math.PI;function el(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wc[e&255]+wc[e>>8&255]+wc[e>>16&255]+wc[e>>24&255]+`-`+wc[t&255]+wc[t>>8&255]+`-`+wc[t>>16&15|64]+wc[t>>24&255]+`-`+wc[n&63|128]+wc[n>>8&255]+`-`+wc[n>>16&255]+wc[n>>24&255]+wc[r&255]+wc[r>>8&255]+wc[r>>16&255]+wc[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function tl(e,t){return(e%t+t)%t}function nl(e,t,n){return(1-n)*e+n*t}function rl(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function il(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var U=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},al=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ol.copy(this).projectOnVector(e),this.sub(ol)}reflect(e){return this.sub(ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ol=new W,sl=new al,G=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cl.makeScale(e,t)),this}rotate(e){return this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cl=new G;function ll(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ul(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function dl(){let e=ul(`canvas`);return e.style.display=`block`,e}var fl={};function pl(e){e in fl||(fl[e]=!0,console.warn(e))}function ml(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var hl=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:gc,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_l(e.r),e.g=_l(e.g),e.b=_l(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vl(e.r),e.g=vl(e.g),e.b=vl(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_c:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return pl(`THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return pl(`THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gc]:{primaries:t,whitePoint:r,transfer:_c,toXYZ:hl,fromXYZ:gl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hc},outputColorSpaceConfig:{drawingBufferColorSpace:hc}},[hc]:{primaries:t,whitePoint:r,transfer:vc,toXYZ:hl,fromXYZ:gl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hc}}}),e}();function _l(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vl(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yl,bl=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yl===void 0&&(yl=ul(`canvas`)),yl.width=e.width,yl.height=e.height;let t=yl.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ul(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_l(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_l(t[e]/255)*255):t[e]=_l(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xl=0,Sl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xl++}),this.uuid=el(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Cl(r[t].image)):e.push(Cl(r[t]))}else e=Cl(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Cl(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var wl=0,Tl=new W,El=class e extends Cc{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=wa,i=wa,a=no,o=io,s=xo,c=ao,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=el(),this.name=``,this.source=new Sl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ca:e.x-=Math.floor(e.x);break;case wa:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ca:e.y-=Math.floor(e.y);break;case wa:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};El.DEFAULT_IMAGE=null,El.DEFAULT_MAPPING=300,El.DEFAULT_ANISOTROPY=1;var eu=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tu=class extends Cc{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:no,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new eu(0,0,e,t),this.scissorTest=!1,this.viewport=new eu(0,0,e,t);let r=new El({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:no,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Sl(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},nu=class extends tu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ru=class extends El{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ea,this.minFilter=Ea,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},iu=class extends El{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ea,this.minFilter=Ea,this.wrapR=wa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},au=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(su.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(su.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=su.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,su):su.fromBufferAttribute(r,t),su.applyMatrix4(e.matrixWorld),this.expandByPoint(su);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cu.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cu.copy(e.boundingBox)),cu.applyMatrix4(e.matrixWorld),this.union(cu)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,su),su.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hu),gu.subVectors(this.max,hu),lu.subVectors(e.a,hu),uu.subVectors(e.b,hu),du.subVectors(e.c,hu),fu.subVectors(uu,lu),pu.subVectors(du,uu),mu.subVectors(lu,du);let t=[0,-fu.z,fu.y,0,-pu.z,pu.y,0,-mu.z,mu.y,fu.z,0,-fu.x,pu.z,0,-pu.x,mu.z,0,-mu.x,-fu.y,fu.x,0,-pu.y,pu.x,0,-mu.y,mu.x,0];return!yu(t,lu,uu,du,gu)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,lu,uu,du,gu))?!1:(_u.crossVectors(fu,pu),t=[_u.x,_u.y,_u.z],yu(t,lu,uu,du,gu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,su).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(su).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ou[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ou[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ou[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ou[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ou[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ou[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ou[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ou[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ou)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ou=[new W,new W,new W,new W,new W,new W,new W,new W],su=new W,cu=new au,lu=new W,uu=new W,du=new W,fu=new W,pu=new W,mu=new W,hu=new W,gu=new W,_u=new W,vu=new W;function yu(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){vu.fromArray(e,a);let o=i.x*Math.abs(vu.x)+i.y*Math.abs(vu.y)+i.z*Math.abs(vu.z),s=t.dot(vu),c=n.dot(vu),l=r.dot(vu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bu=new au,xu=new W,Su=new W,Cu=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?bu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xu.subVectors(e,this.center);let t=xu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xu.copy(e.center).add(Su)),this.expandByPoint(xu.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wu=new W,Tu=new W,Eu=new W,ed=new W,td=new W,nd=new W,rd=new W,id=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wu.copy(this.origin).addScaledVector(this.direction,t),wu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Tu.copy(e).add(t).multiplyScalar(.5),Eu.copy(t).sub(e).normalize(),ed.copy(this.origin).sub(Tu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Eu),o=ed.dot(this.direction),s=-ed.dot(Eu),c=ed.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Tu).addScaledVector(Eu,d),f}intersectSphere(e,t){wu.subVectors(e.center,this.origin);let n=wu.dot(this.direction),r=wu.dot(wu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wu)!==null}intersectTriangle(e,t,n,r,i){td.subVectors(t,e),nd.subVectors(n,e),rd.crossVectors(td,nd);let a=this.direction.dot(rd),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ed.subVectors(this.origin,e);let s=o*this.direction.dot(nd.crossVectors(ed,nd));if(s<0)return null;let c=o*this.direction.dot(td.cross(ed));if(c<0||s+c>a)return null;let l=-o*ed.dot(rd);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ad=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/od.setFromMatrixColumn(e,0).length(),i=1/od.setFromMatrixColumn(e,1).length(),a=1/od.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cd,e,ld)}lookAt(e,t,n){let r=this.elements;return fd.subVectors(e,t),fd.lengthSq()===0&&(fd.z=1),fd.normalize(),ud.crossVectors(n,fd),ud.lengthSq()===0&&(Math.abs(n.z)===1?fd.x+=1e-4:fd.z+=1e-4,fd.normalize(),ud.crossVectors(n,fd)),ud.normalize(),dd.crossVectors(fd,ud),r[0]=ud.x,r[4]=dd.x,r[8]=fd.x,r[1]=ud.y,r[5]=dd.y,r[9]=fd.y,r[2]=ud.z,r[6]=dd.z,r[10]=fd.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=od.set(r[0],r[1],r[2]).length(),a=od.set(r[4],r[5],r[6]).length(),o=od.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],sd.copy(this);let s=1/i,c=1/a,l=1/o;return sd.elements[0]*=s,sd.elements[1]*=s,sd.elements[2]*=s,sd.elements[4]*=c,sd.elements[5]*=c,sd.elements[6]*=c,sd.elements[8]*=l,sd.elements[9]*=l,sd.elements[10]*=l,t.setFromRotationMatrix(sd),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Sc,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Sc,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},od=new W,sd=new ad,cd=new W(0,0,0),ld=new W(1,1,1),ud=new W,dd=new W,fd=new W,pd=new ad,md=new al,hd=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hd.DEFAULT_ORDER=`XYZ`;var gd=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_d=0,vd=new W,yd=new al,bd=new ad,xd=new W,Sd=new W,Cd=new W,wd=new al,Td=new W(1,0,0),Ed=new W(0,1,0),ef=new W(0,0,1),tf={type:`added`},nf={type:`removed`},rf={type:`childadded`,child:null},af={type:`childremoved`,child:null},of=class e extends Cc{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=el(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new hd,r=new al,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ad},normalMatrix:{value:new G}}),this.matrix=new ad,this.matrixWorld=new ad,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yd.setFromAxisAngle(e,t),this.quaternion.multiply(yd),this}rotateOnWorldAxis(e,t){return yd.setFromAxisAngle(e,t),this.quaternion.premultiply(yd),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(ef,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bd.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xd.copy(e):xd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sd.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bd.lookAt(Sd,xd,this.up):bd.lookAt(xd,Sd,this.up),this.quaternion.setFromRotationMatrix(bd),r&&(bd.extractRotation(r.matrixWorld),yd.setFromRotationMatrix(bd),this.quaternion.premultiply(yd.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tf),rf.child=e,this.dispatchEvent(rf),rf.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nf),af.child=e,this.dispatchEvent(af),af.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bd.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bd.multiply(e.parent.matrixWorld)),e.applyMatrix4(bd),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tf),rf.child=e,this.dispatchEvent(rf),rf.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sd,e,Cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sd,wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};of.DEFAULT_UP=new W(0,1,0),of.DEFAULT_MATRIX_AUTO_UPDATE=!0,of.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var sf=new W,cf=new W,lf=new W,uf=new W,df=new W,ff=new W,pf=new W,mf=new W,hf=new W,gf=new W,_f=new eu,vf=new eu,yf=new eu,bf=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sf.subVectors(e,t),r.cross(sf);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sf.subVectors(r,t),cf.subVectors(n,t),lf.subVectors(e,t);let a=sf.dot(sf),o=sf.dot(cf),s=sf.dot(lf),c=cf.dot(cf),l=cf.dot(lf),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,uf)!==null&&uf.x>=0&&uf.y>=0&&uf.x+uf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,uf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,uf.x),s.addScaledVector(a,uf.y),s.addScaledVector(o,uf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _f.setScalar(0),vf.setScalar(0),yf.setScalar(0),_f.fromBufferAttribute(e,t),vf.fromBufferAttribute(e,n),yf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_f,i.x),a.addScaledVector(vf,i.y),a.addScaledVector(yf,i.z),a}static isFrontFacing(e,t,n,r){return sf.subVectors(n,t),cf.subVectors(e,t),sf.cross(cf).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sf.subVectors(this.c,this.b),cf.subVectors(this.a,this.b),sf.cross(cf).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;df.subVectors(r,n),ff.subVectors(i,n),mf.subVectors(e,n);let s=df.dot(mf),c=ff.dot(mf);if(s<=0&&c<=0)return t.copy(n);hf.subVectors(e,r);let l=df.dot(hf),u=ff.dot(hf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(df,a);gf.subVectors(e,i);let f=df.dot(gf),p=ff.dot(gf);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ff,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pf.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pf,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(df,a).addScaledVector(ff,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xf={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sf={h:0,s:0,l:0},Cf={h:0,s:0,l:0};function wf(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hc){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=tl(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wf(i,r,e+1/3),this.g=wf(i,r,e),this.b=wf(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=hc){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hc){let n=xf[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_l(e.r),this.g=_l(e.g),this.b=_l(e.b),this}copyLinearToSRGB(e){return this.r=vl(e.r),this.g=vl(e.g),this.b=vl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hc){return K.workingToColorSpace(Tf.copy(this),e),Math.round(H(Tf.r*255,0,255))*65536+Math.round(H(Tf.g*255,0,255))*256+Math.round(H(Tf.b*255,0,255))}getHexString(e=hc){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(Tf.copy(this),t);let n=Tf.r,r=Tf.g,i=Tf.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(Tf.copy(this),t),e.r=Tf.r,e.g=Tf.g,e.b=Tf.b,e}getStyle(e=hc){K.workingToColorSpace(Tf.copy(this),e);let t=Tf.r,n=Tf.g,r=Tf.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sf),this.setHSL(Sf.h+e,Sf.s+t,Sf.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sf),e.getHSL(Cf);let n=nl(Sf.h,Cf.h,t),r=nl(Sf.s,Cf.s,t),i=nl(Sf.l,Cf.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tf=new q;q.NAMES=xf;var Ef=0,ep=class extends Cc{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=el(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yc,this.stencilZFail=yc,this.stencilZPass=yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},J=class extends ep{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hd,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tp=new W,np=new U,rp=0,ip=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=fo,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)np.fromBufferAttribute(this,t),np.applyMatrix3(e),this.setXY(t,np.x,np.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tp.fromBufferAttribute(this,t),tp.applyMatrix3(e),this.setXYZ(t,tp.x,tp.y,tp.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tp.fromBufferAttribute(this,t),tp.applyMatrix4(e),this.setXYZ(t,tp.x,tp.y,tp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tp.fromBufferAttribute(this,t),tp.applyNormalMatrix(e),this.setXYZ(t,tp.x,tp.y,tp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tp.fromBufferAttribute(this,t),tp.transformDirection(e),this.setXYZ(t,tp.x,tp.y,tp.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rl(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=il(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rl(t,this.array)),t}setX(e,t){return this.normalized&&(t=il(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rl(t,this.array)),t}setY(e,t){return this.normalized&&(t=il(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rl(t,this.array)),t}setZ(e,t){return this.normalized&&(t=il(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rl(t,this.array)),t}setW(e,t){return this.normalized&&(t=il(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=il(t,this.array),n=il(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=il(t,this.array),n=il(n,this.array),r=il(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=il(t,this.array),n=il(n,this.array),r=il(r,this.array),i=il(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},ap=class extends ip{constructor(e,t,n){super(new Uint16Array(e),t,n)}},op=class extends ip{constructor(e,t,n){super(new Uint32Array(e),t,n)}},sp=class extends ip{constructor(e,t,n){super(new Float32Array(e),t,n)}},cp=0,lp=new ad,up=new of,dp=new W,fp=new au,pp=new au,mp=new W,hp=class e extends Cc{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=el(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ll(e)?op:ap)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return lp.makeRotationFromQuaternion(e),this.applyMatrix4(lp),this}rotateX(e){return lp.makeRotationX(e),this.applyMatrix4(lp),this}rotateY(e){return lp.makeRotationY(e),this.applyMatrix4(lp),this}rotateZ(e){return lp.makeRotationZ(e),this.applyMatrix4(lp),this}translate(e,t,n){return lp.makeTranslation(e,t,n),this.applyMatrix4(lp),this}scale(e,t,n){return lp.makeScale(e,t,n),this.applyMatrix4(lp),this}lookAt(e){return up.lookAt(e),up.updateMatrix(),this.applyMatrix4(up.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dp).negate(),this.translate(dp.x,dp.y,dp.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new sp(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new au);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fp.setFromBufferAttribute(n),this.morphTargetsRelative?(mp.addVectors(this.boundingBox.min,fp.min),this.boundingBox.expandByPoint(mp),mp.addVectors(this.boundingBox.max,fp.max),this.boundingBox.expandByPoint(mp)):(this.boundingBox.expandByPoint(fp.min),this.boundingBox.expandByPoint(fp.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cu);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(fp.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pp.setFromBufferAttribute(n),this.morphTargetsRelative?(mp.addVectors(fp.min,pp.min),fp.expandByPoint(mp),mp.addVectors(fp.max,pp.max),fp.expandByPoint(mp)):(fp.expandByPoint(pp.min),fp.expandByPoint(pp.max))}fp.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mp.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mp));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mp.fromBufferAttribute(a,t),o&&(dp.fromBufferAttribute(e,t),mp.add(dp)),r=Math.max(r,n.distanceToSquared(mp))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new ip(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let c=new W,l=new W,u=new W,d=new U,f=new U,p=new U,m=new W,h=new W;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new W,y=new W,b=new W,x=new W;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new ip(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mp.fromBufferAttribute(e,t),mp.normalize(),e.setXYZ(t,mp.x,mp.y,mp.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ip(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},gp=new ad,_p=new id,vp=new Cu,yp=new W,bp=new W,xp=new W,Sp=new W,Cp=new W,wp=new W,Tp=new W,Ep=new W,Y=class extends of{constructor(e=new hp,t=new J){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){wp.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Cp.fromBufferAttribute(s,e),a?wp.addScaledVector(Cp,r):wp.addScaledVector(Cp.sub(t),r))}t.add(wp)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vp.copy(n.boundingSphere),vp.applyMatrix4(i),_p.copy(e.ray).recast(e.near),vp.containsPoint(_p.origin)===!1&&(_p.intersectSphere(vp,yp)===null||_p.origin.distanceToSquared(yp)>(e.far-e.near)**2)||(gp.copy(i).invert(),_p.copy(e.ray).applyMatrix4(gp),(n.boundingBox===null||_p.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,_p)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=tm(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=tm(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=tm(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=tm(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function em(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Ep.copy(s),Ep.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ep);return c<n.near||c>n.far?null:{distance:c,point:Ep.clone(),object:e}}function tm(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,bp),e.getVertexPosition(c,xp),e.getVertexPosition(l,Sp);let u=em(e,t,n,r,bp,xp,Sp,Tp);if(u){let e=new W;bf.getBarycoord(Tp,bp,xp,Sp,e),i&&(u.uv=bf.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=bf.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=bf.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};bf.getNormal(bp,xp,Sp,t.normal),u.face=t,u.barycoord=e}return u}var nm=class e extends hp{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new sp(c,3)),this.setAttribute(`normal`,new sp(l,3)),this.setAttribute(`uv`,new sp(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function im(e){let t={};for(let n=0;n<e.length;n++){let r=rm(e[n]);for(let e in r)t[e]=r[e]}return t}function am(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function om(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var sm={clone:rm,merge:im},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,um=class extends ep{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rm(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},dm=class extends of{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ad,this.projectionMatrix=new ad,this.projectionMatrixInverse=new ad,this.coordinateSystem=Sc,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fm=new W,pm=new U,mm=new U,hm=class extends dm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ec*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ec*2*Math.atan(Math.tan(Tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fm.x,fm.y).multiplyScalar(-e/fm.z),fm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fm.x,fm.y).multiplyScalar(-e/fm.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gm=-90,_m=1,vm=class extends of{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hm(gm,_m,e,t);r.layers=this.layers,this.add(r);let i=new hm(gm,_m,e,t);i.layers=this.layers,this.add(i);let a=new hm(gm,_m,e,t);a.layers=this.layers,this.add(a);let o=new hm(gm,_m,e,t);o.layers=this.layers,this.add(o);let s=new hm(gm,_m,e,t);s.layers=this.layers,this.add(s);let c=new hm(gm,_m,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ym=class extends El{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bm=class extends nu{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ym(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new nm(5,5,5),i=new um({name:`CubemapFromEquirect`,uniforms:rm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=no),new vm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xm=class extends of{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Sm={type:`move`},Cm=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xm,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xm,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xm,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xm;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wm=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tm=class extends of{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hd,this.environmentIntensity=1,this.environmentRotation=new hd,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Em=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=el()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=el()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=el()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},eh=new W,th=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)eh.fromBufferAttribute(this,t),eh.applyMatrix4(e),this.setXYZ(t,eh.x,eh.y,eh.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eh.fromBufferAttribute(this,t),eh.applyNormalMatrix(e),this.setXYZ(t,eh.x,eh.y,eh.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eh.fromBufferAttribute(this,t),eh.transformDirection(e),this.setXYZ(t,eh.x,eh.y,eh.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=rl(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=il(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=il(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=il(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=il(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=il(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rl(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rl(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rl(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rl(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=il(t,this.array),n=il(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=il(t,this.array),n=il(n,this.array),r=il(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=il(t,this.array),n=il(n,this.array),r=il(r,this.array),i=il(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ip(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nh=class extends ep{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rh,ih=new W,ah=new W,oh=new W,sh=new U,ch=new U,lh=new ad,uh=new W,dh=new W,fh=new W,ph=new U,mh=new U,hh=new U,gh=class extends of{constructor(e=new nh){if(super(),this.isSprite=!0,this.type=`Sprite`,rh===void 0){rh=new hp;let e=new Em(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);rh.setIndex([0,1,2,0,2,3]),rh.setAttribute(`position`,new th(e,3,0,!1)),rh.setAttribute(`uv`,new th(e,2,3,!1))}this.geometry=rh,this.material=e,this.center=new U(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ah.setFromMatrixScale(this.matrixWorld),lh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oh.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ah.multiplyScalar(-oh.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;_h(uh.set(-.5,-.5,0),oh,a,ah,r,i),_h(dh.set(.5,-.5,0),oh,a,ah,r,i),_h(fh.set(.5,.5,0),oh,a,ah,r,i),ph.set(0,0),mh.set(1,0),hh.set(1,1);let o=e.ray.intersectTriangle(uh,dh,fh,!1,ih);if(o===null&&(_h(dh.set(-.5,.5,0),oh,a,ah,r,i),mh.set(0,1),(o=e.ray.intersectTriangle(uh,fh,dh,!1,ih))===null))return;let s=e.ray.origin.distanceTo(ih);s<e.near||s>e.far||t.push({distance:s,point:ih.clone(),uv:bf.getInterpolation(ih,uh,dh,fh,ph,mh,hh,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _h(e,t,n,r,i,a){sh.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ch.copy(sh):(ch.x=a*sh.x-i*sh.y,ch.y=i*sh.x+a*sh.y),e.copy(t),e.x+=ch.x,e.y+=ch.y,e.applyMatrix4(lh)}var vh=class extends El{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ea,l=Ea,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yh=class extends ip{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bh=new ad,xh=new ad,Sh=[],Ch=new au,wh=new ad,Th=new Y,Eh=new Cu,eg=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new au),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bh),Ch.copy(e.boundingBox).applyMatrix4(bh),this.boundingBox.union(Ch)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cu),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bh),Eh.copy(e.boundingSphere).applyMatrix4(bh),this.boundingSphere.union(Eh)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Th.geometry=this.geometry,Th.material=this.material,Th.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(n),e.ray.intersectsSphere(Eh)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bh),xh.multiplyMatrices(n,bh),Th.matrixWorld=xh,Th.raycast(e,Sh);for(let e=0,n=Sh.length;e<n;e++){let n=Sh[e];n.instanceId=i,n.object=this,t.push(n)}Sh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vh(new Float32Array(r*this.count),r,this.count,wo,fo));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tg=new W,ng=new W,rg=new G,ig=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=tg.subVectors(n,t).cross(ng.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(tg),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rg.getNormalMatrix(e),r=this.coplanarPoint(tg).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ag=new Cu,og=new U(.5,.5),sg=new W,cg=class{constructor(e=new ig,t=new ig,n=new ig,r=new ig,i=new ig,a=new ig){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sc,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ag.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ag.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ag)}intersectsSprite(e){return ag.center.set(0,0,0),ag.radius=.7071067811865476+og.distanceTo(e.center),ag.applyMatrix4(e.matrixWorld),this.intersectsSphere(ag)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sg.x=r.normal.x>0?e.max.x:e.min.x,sg.y=r.normal.y>0?e.max.y:e.min.y,sg.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sg)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lg=class extends ep{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ug=new W,dg=new W,fg=new ad,pg=new id,mg=new Cu,hg=new W,gg=new W,_g=class extends of{constructor(e=new hp,t=new lg){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ug.fromBufferAttribute(t,e-1),dg.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ug.distanceTo(dg);e.setAttribute(`lineDistance`,new sp(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mg.copy(n.boundingSphere),mg.applyMatrix4(r),mg.radius+=i,e.ray.intersectsSphere(mg)===!1)return;fg.copy(r).invert(),pg.copy(e.ray).applyMatrix4(fg);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=vg(this,e,pg,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=vg(this,e,pg,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=vg(this,e,pg,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=vg(this,e,pg,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vg(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ug.fromBufferAttribute(s,i),dg.fromBufferAttribute(s,a),n.distanceSqToSegment(ug,dg,hg,gg)>r)return;hg.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(hg);if(!(c<t.near||c>t.far))return{distance:c,point:gg.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var yg=new W,bg=new W,xg=class extends _g{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)yg.fromBufferAttribute(t,e),bg.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+yg.distanceTo(bg);e.setAttribute(`lineDistance`,new sp(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Sg=class extends ep{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cg=new ad,wg=new id,Tg=new Cu,Eg=new W,e_=class extends of{constructor(e=new hp,t=new Sg){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tg.copy(n.boundingSphere),Tg.applyMatrix4(r),Tg.radius+=i,e.ray.intersectsSphere(Tg)===!1)return;Cg.copy(r).invert(),wg.copy(e.ray).applyMatrix4(Cg);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Eg.fromBufferAttribute(l,n),t_(Eg,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Eg.fromBufferAttribute(l,a),t_(Eg,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function t_(e,t,n,r,i,a,o){let s=wg.distanceSqToPoint(e);if(s<n){let n=new W;wg.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var n_=class extends El{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},r_=class extends El{constructor(e,t,n=uo,r,i,a,o=Ea,s=Ea,c,l=So,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},i_=class extends El{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},a_=class e extends hp{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new sp(u,3)),this.setAttribute(`normal`,new sp(d,3)),this.setAttribute(`uv`,new sp(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},o_=class e extends a_{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},s_=class e extends hp{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new sp(i,3)),this.setAttribute(`normal`,new sp(i.slice(),3)),this.setAttribute(`uv`,new sp(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},c_=new W,l_=new W,u_=new W,d_=new bf,f_=class extends hp{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(Tc*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u={},d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=d_;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),d_.getNormal(u_),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=d_[c[e]],o=d_[c[t]],f=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(u_.dot(u[p].normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u[p]=null):f in u||(u[f]={index0:s[e],index1:s[t],normal:u_.clone()})}}for(let e in u)if(u[e]){let{index0:t,index1:n}=u[e];c_.fromBufferAttribute(a,t),l_.fromBufferAttribute(a,n),d.push(c_.x,c_.y,c_.z),d.push(l_.x,l_.y,l_.z)}this.setAttribute(`position`,new sp(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},p_=class e extends s_{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},m_=class e extends hp{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new sp(p,3)),this.setAttribute(`normal`,new sp(m,3)),this.setAttribute(`uv`,new sp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},h_=class e extends hp{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new sp(s,3)),this.setAttribute(`normal`,new sp(c,3)),this.setAttribute(`uv`,new sp(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},g_=class e extends hp{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new sp(p,3)),this.setAttribute(`normal`,new sp(m,3)),this.setAttribute(`uv`,new sp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},__=class extends ep{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hd,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},v_=class extends ep{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hd,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},y_=class extends ep{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},b_=class extends ep{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function x_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function S_(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var C_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},w_=class extends C_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:i=e,o=2*t-n;break;case fc:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dc:a=e,s=2*n-t;break;case fc:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},T_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},E_=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},e1=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=x_(t,this.TimeBufferType),this.values=x_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:x_(e.times,Array),values:x_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new E_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new T_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new w_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sc:t=this.InterpolantFactoryMethodDiscrete;break;case cc:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sc;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&S_(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lc,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};e1.prototype.ValueTypeName=``,e1.prototype.TimeBufferType=Float32Array,e1.prototype.ValueBufferType=Float32Array,e1.prototype.DefaultInterpolation=cc;var t1=class extends e1{constructor(e,t,n){super(e,t,n)}};t1.prototype.ValueTypeName=`bool`,t1.prototype.ValueBufferType=Array,t1.prototype.DefaultInterpolation=sc,t1.prototype.InterpolantFactoryMethodLinear=void 0,t1.prototype.InterpolantFactoryMethodSmooth=void 0;var n1=class extends e1{constructor(e,t,n,r){super(e,t,n,r)}};n1.prototype.ValueTypeName=`color`;var r1=class extends e1{constructor(e,t,n,r){super(e,t,n,r)}};r1.prototype.ValueTypeName=`number`;var i1=class extends C_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)al.slerpFlat(i,0,a,c-o,a,c,s);return i}},a1=class extends e1{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new i1(this.times,this.values,this.getValueSize(),e)}};a1.prototype.ValueTypeName=`quaternion`,a1.prototype.InterpolantFactoryMethodSmooth=void 0;var o1=class extends e1{constructor(e,t,n){super(e,t,n)}};o1.prototype.ValueTypeName=`string`,o1.prototype.ValueBufferType=Array,o1.prototype.DefaultInterpolation=sc,o1.prototype.InterpolantFactoryMethodLinear=void 0,o1.prototype.InterpolantFactoryMethodSmooth=void 0;var s1=class extends e1{constructor(e,t,n,r){super(e,t,n,r)}};s1.prototype.ValueTypeName=`vector`;var c1=class extends of{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},l1=class extends c1{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(of.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},u1=new ad,d1=new W,f1=new W,p1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=ao,this.map=null,this.mapPass=null,this.matrix=new ad,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cg,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new eu(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;d1.setFromMatrixPosition(e.matrixWorld),t.position.copy(d1),f1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(f1),t.updateMatrixWorld(),u1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(u1,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(u1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},m1=new ad,h1=new W,g1=new W,_1=class extends p1{constructor(){super(new hm(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new U(4,2),this._viewportCount=6,this._viewports=[new eu(2,1,1,1),new eu(0,1,1,1),new eu(3,1,1,1),new eu(1,1,1,1),new eu(3,0,1,1),new eu(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),h1.setFromMatrixPosition(e.matrixWorld),n.position.copy(h1),g1.copy(n.position),g1.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(g1),n.updateMatrixWorld(),r.makeTranslation(-h1.x,-h1.y,-h1.z),m1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m1,n.coordinateSystem,n.reversedDepth)}},v1=class extends c1{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new _1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},y1=class extends dm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},b1=class extends p1{constructor(){super(new y1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},x1=class extends c1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(of.DEFAULT_UP),this.updateMatrix(),this.target=new of,this.shadow=new b1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},S1=class extends hm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},C1=RegExp(`[\\[\\]\\.:\\/]`,`g`),w1=`[^\\[\\]\\.:\\/]`,T1=`((?:WC+[\\/:])*)`.replace(`WC`,w1),E1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,w1),e0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,w1),t0=RegExp(`^`+T1+`([^\\[\\]:\\/]+)?`+E1+e0+`$`),n0=[`material`,`materials`,`bones`,`map`],r0=class{constructor(e,t,n){let r=n||i0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},i0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(C1,``)}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);n0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};i0.Composite=r0,i0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},i0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},i0.prototype.GetterByBindingType=[i0.prototype._getValue_direct,i0.prototype._getValue_array,i0.prototype._getValue_arrayElement,i0.prototype._getValue_toArray],i0.prototype.SetterByBindingTypeAndVersioning=[[i0.prototype._setValue_direct,i0.prototype._setValue_direct_setNeedsUpdate,i0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[i0.prototype._setValue_array,i0.prototype._setValue_array_setNeedsUpdate,i0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[i0.prototype._setValue_arrayElement,i0.prototype._setValue_arrayElement_setNeedsUpdate,i0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[i0.prototype._setValue_fromArray,i0.prototype._setValue_fromArray_setNeedsUpdate,i0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function a0(e,t,n,r){let i=o0(r);switch(n){case yo:return e*t;case wo:case To:return e*t/i.components*i.byteLength;case Eo:case es:return e*t*2/i.components*i.byteLength;case bo:return e*t*3/i.components*i.byteLength;case xo:case ts:return e*t*4/i.components*i.byteLength;case ns:case rs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case is:case as:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ss:case ls:return Math.max(e,16)*Math.max(t,8)/4;case os:case cs:return Math.max(e,8)*Math.max(t,8)/2;case us:case ds:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fs:case ps:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ms:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gs:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _s:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ys:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bs:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ss:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Cs:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ws:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ts:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Es:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ec:case tc:case nc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rc:case ic:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ac:case oc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function o0(e){switch(e){case ao:case oo:return{byteLength:1,components:1};case co:case so:case po:return{byteLength:2,components:1};case mo:case ho:return{byteLength:2,components:4};case uo:case lo:case fo:return{byteLength:4,components:1};case _o:case vo:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`180`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`180`);function s0(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function c0(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},l0={basic:{uniforms:im([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:im([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:im([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:im([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:im([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new q(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:im([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:im([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:im([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:im([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:im([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:im([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distanceRGBA:{uniforms:im([Z.common,Z.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distanceRGBA_vert,fragmentShader:X.distanceRGBA_frag},shadow:{uniforms:im([Z.lights,Z.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};l0.physical={uniforms:im([l0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var u0={r:0,b:0,g:0},d0=new hd,f0=new ad;function p0(e,t,n,r,i,a,o){let s=new q(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t,n){t.getRGB(u0,om(e)),r.buffers.color.setClear(u0.r,u0.g,u0.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,h(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,h(s,c)},render:function(t){let n=!1,i=m(t);i===null?h(s,c):i&&i.isColor&&(h(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Y(new nm(1,1,1),new um({name:`BackgroundCubeMaterial`,uniforms:rm(l0.backgroundCube.uniforms),vertexShader:l0.backgroundCube.vertexShader,fragmentShader:l0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),d0.copy(n.backgroundRotation),d0.x*=-1,d0.y*=-1,d0.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(d0.y*=-1,d0.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(d0)),u.material.toneMapped=K.getTransfer(r.colorSpace)!==vc,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Y(new m_(2,2),new um({name:`BackgroundMaterial`,uniforms:rm(l0.background.uniforms),vertexShader:l0.background.vertexShader,fragmentShader:l0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=K.getTransfer(r.colorSpace)!==vc,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function m0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=o[n.id];s===void 0&&(s={},o[n.id]=s);let c=s[a];return c===void 0&&(c=u(e.createVertexArray()),s[a]=c),c}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)c(n[e].object),delete n[e];delete t[e]}delete r[e.id]},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)c(i[e].object),delete i[e];delete n[e.id]}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function h0(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function g0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,maxSamples:y}}function _0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ig,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function v0(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new bm(a.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var y0=4,b0=[.125,.215,.35,.446,.526,.582],x0=20,S0=new y1,C0=new q,w0=null,T0=0,E0=0,ev=!1,tv=(1+Math.sqrt(5))/2,nv=1/tv,rv=[new W(-tv,nv,0),new W(tv,nv,0),new W(-nv,0,tv),new W(nv,0,tv),new W(0,tv,-nv),new W(0,tv,nv),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],iv=new W,av=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=iv}=i;w0=this._renderer.getRenderTarget(),T0=this._renderer.getActiveCubeFace(),E0=this._renderer.getActiveMipmapLevel(),ev=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(w0,T0,E0),this._renderer.xr.enabled=ev,e.scissorTest=!1,cv(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),w0=this._renderer.getRenderTarget(),T0=this._renderer.getActiveCubeFace(),E0=this._renderer.getActiveMipmapLevel(),ev=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:no,minFilter:no,generateMipmaps:!1,type:po,format:xo,colorSpace:gc,depthBuffer:!1},r=sv(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sv(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(r)),this._blurMaterial=lv(r,e,t)}return r}_compileMaterial(e){let t=new Y(this._lodPlanes[0],e);this._renderer.compile(t,S0)}_sceneToCubeUV(e,t,n,r,i){let a=new hm(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(C0),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null));let d=new J({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),f=new Y(new nm,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(C0),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;cv(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(f,a),c.render(e,a)}f.geometry.dispose(),f.material.dispose(),c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=dv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uv());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new Y(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;cv(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,S0)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=rv[(r-t-1)%rv.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new Y(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):x0;m>x0&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${x0}`);let h=[],g=0;for(let e=0;e<x0;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];cv(t,3*v*(r>_-y0?r-_+y0:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,S0)}};function ov(e){let t=[],n=[],r=[],i=e,a=e-y0+1+b0.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-y0?s=b0[o-e+y0-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new hp;h.setAttribute(`position`,new ip(f,3)),h.setAttribute(`uv`,new ip(p,2)),h.setAttribute(`faceIndex`,new ip(m,1)),t.push(h),i>y0&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function sv(e,t,n){let r=new nu(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function cv(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function lv(e,t,n){let r=new Float32Array(x0),i=new W(0,1,0);return new um({name:`SphericalGaussianBlur`,defines:{n:x0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fv(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function uv(){return new um({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:fv(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dv(){return new um({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fv(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fv(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pv(e){let t=new WeakMap,n=null;function r(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}return{get:function(a){if(a&&a.isTexture){let o=a.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(a),l=o===void 0?0:o.texture.pmremVersion;if(a.isRenderTargetTexture&&a.pmremVersion!==l)return n===null&&(n=new av(e)),o=s?n.fromEquirectangular(a,o):n.fromCubemap(a,o),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),o.texture;if(o!==void 0)return o.texture;{let l=a.image;return s&&l&&l.height>0||c&&l&&r(l)?(n===null&&(n=new av(e)),o=s?n.fromEquirectangular(a):n.fromCubemap(a),o.texture.pmremVersion=a.pmremVersion,t.set(a,o),a.addEventListener(`dispose`,i),o.texture):null}}}return a},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function mv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&pl(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function hv(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(ll(n)?op:ap)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function gv(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function _v(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function vv(e,t,n){let r=new WeakMap,i=new eu;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ru(h,p,m,u);g.type=fo,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function yv(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var bv=new El,xv=new r_(1,1),Sv=new ru,Cv=new iu,wv=new ym,Tv=[],Ev=[],ey=new Float32Array(16),ty=new Float32Array(9),ny=new Float32Array(4);function ry(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Tv[i];if(a===void 0&&(a=new Float32Array(i),Tv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function iy(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ay(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function oy(e,t){let n=Ev[t];n===void 0&&(n=new Int32Array(t),Ev[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iy(n,t))return;e.uniform2fv(this.addr,t),ay(n,t)}}function ly(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(iy(n,t))return;e.uniform3fv(this.addr,t),ay(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iy(n,t))return;e.uniform4fv(this.addr,t),ay(n,t)}}function dy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iy(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ay(n,t)}else{if(iy(n,r))return;ny.set(r),e.uniformMatrix2fv(this.addr,!1,ny),ay(n,r)}}function fy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iy(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ay(n,t)}else{if(iy(n,r))return;ty.set(r),e.uniformMatrix3fv(this.addr,!1,ty),ay(n,r)}}function py(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(iy(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ay(n,t)}else{if(iy(n,r))return;ey.set(r),e.uniformMatrix4fv(this.addr,!1,ey),ay(n,r)}}function my(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iy(n,t))return;e.uniform2iv(this.addr,t),ay(n,t)}}function gy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(iy(n,t))return;e.uniform3iv(this.addr,t),ay(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iy(n,t))return;e.uniform4iv(this.addr,t),ay(n,t)}}function vy(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function yy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(iy(n,t))return;e.uniform2uiv(this.addr,t),ay(n,t)}}function by(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(iy(n,t))return;e.uniform3uiv(this.addr,t),ay(n,t)}}function xy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(iy(n,t))return;e.uniform4uiv(this.addr,t),ay(n,t)}}function Sy(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(xv.compareFunction=515,a=xv):a=bv,n.setTexture2D(t||a,i)}function Cy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cv,i)}function wy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||wv,i)}function Ty(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sv,i)}function Ey(e){switch(e){case 5126:return sy;case 35664:return cy;case 35665:return ly;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return hy;case 35668:case 35672:return gy;case 35669:case 35673:return _y;case 5125:return vy;case 36294:return yy;case 36295:return by;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function e2(e,t){e.uniform1fv(this.addr,t)}function t2(e,t){let n=ry(t,this.size,2);e.uniform2fv(this.addr,n)}function n2(e,t){let n=ry(t,this.size,3);e.uniform3fv(this.addr,n)}function r2(e,t){let n=ry(t,this.size,4);e.uniform4fv(this.addr,n)}function i2(e,t){let n=ry(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function a2(e,t){let n=ry(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function o2(e,t){let n=ry(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s2(e,t){e.uniform1iv(this.addr,t)}function c2(e,t){e.uniform2iv(this.addr,t)}function l2(e,t){e.uniform3iv(this.addr,t)}function u2(e,t){e.uniform4iv(this.addr,t)}function d2(e,t){e.uniform1uiv(this.addr,t)}function f2(e,t){e.uniform2uiv(this.addr,t)}function p2(e,t){e.uniform3uiv(this.addr,t)}function m2(e,t){e.uniform4uiv(this.addr,t)}function h2(e,t,n){let r=this.cache,i=t.length,a=oy(n,i);iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||bv,a[e])}function g2(e,t,n){let r=this.cache,i=t.length,a=oy(n,i);iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cv,a[e])}function _2(e,t,n){let r=this.cache,i=t.length,a=oy(n,i);iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||wv,a[e])}function v2(e,t,n){let r=this.cache,i=t.length,a=oy(n,i);iy(r,a)||(e.uniform1iv(this.addr,a),ay(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sv,a[e])}function y2(e){switch(e){case 5126:return e2;case 35664:return t2;case 35665:return n2;case 35666:return r2;case 35674:return i2;case 35675:return a2;case 35676:return o2;case 5124:case 35670:return s2;case 35667:case 35671:return c2;case 35668:case 35672:return l2;case 35669:case 35673:return u2;case 5125:return d2;case 36294:return f2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return _2;case 36289:case 36303:case 36311:case 36292:return v2}}var b2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ey(t.type)}},x2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y2(t.type)}},S2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},C2=/(\w+)(\])?(\[|\.)?/g;function w2(e,t){e.seq.push(t),e.map[t.id]=t}function T2(e,t,n){let r=e.name,i=r.length;for(C2.lastIndex=0;;){let a=C2.exec(r),o=C2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){w2(n,l===void 0?new b2(s,e,t):new x2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new S2(s),w2(n,e)),n=e}}}var E2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);T2(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function e4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var t4=37297,n4=0;function r4(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var i4=new G;function a4(e){K._getMatrix(i4,K.workingColorSpace,e);let t=`mat3( ${i4.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case _c:return[t,`LinearTransferOETF`];case vc:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function o4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+r4(e.getShaderSource(t),r)}return i}function s4(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var c4=new W;function l4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function u4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function d4(e){return e!==``}function f4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function p4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m4=/^[ \t]*#include +<([\w\d./]+)>/gm;function h4(e){return e.replace(m4,_4)}var g4=new Map;function _4(e,t){let n=X[t];if(n===void 0){let e=g4.get(t);if(e!==void 0)n=X[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return h4(n)}var v4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y4(e){return e.replace(v4,b4)}function b4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function x4(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function S4(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function C4(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function w4(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function T4(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function E4(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=S4(n),d=C4(n),f=w4(n),p=T4(n),m=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(d4).join(`
`),h=l4(o),g=a.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(d4).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(d4).join(`
`)).length>0&&(v+=`
`)):(_=[x4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(d4).join(`
`),v=[x4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:s4(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=a4(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(c4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c4.x.toFixed(4)}, ${c4.y.toFixed(4)}, ${c4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(d4).join(`
`)),s=h4(s),s=f4(s,n),s=p4(s,n),c=h4(c),c=f4(c,n),c=p4(c,n),s=y4(s),c=y4(c),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+s,x=y+v+c,S=e4(a,a.VERTEX_SHADER,b),C=e4(a,a.FRAGMENT_SHADER,x);a.attachShader(g,S),a.attachShader(g,C),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(g,0,`position`):a.bindAttribLocation(g,0,n.index0AttributeName),a.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(g)||``,r=a.getShaderInfoLog(S)||``,i=a.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=i.trim(),l=!0,u=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,g,S,C);else{let e=o4(a,S,`vertex`),n=o4(a,C,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}a.deleteShader(S),a.deleteShader(C),T=new E2(a,g),E=u4(a,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(g,t4)),D},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=n4++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}var e3=0,t3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n3(e),t.set(e,n)),n}},n3=class{constructor(e){this.id=e3++,this.code=e,this.usedTimes=0}};function r3(e,t,n,r,i,a,o){let s=new gd,c=new t3,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}return{getParameters:function(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=l0[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=_.isInstancedMesh===!0,te=_.isBatchedMesh===!0,ne=!!a.map,re=!!a.matcap,ie=!!x,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,ce=!!a.normalMap,le=!!a.displacementMap,ue=!!a.emissiveMap,de=!!a.metalnessMap,fe=!!a.roughnessMap,pe=a.anisotropy>0,me=a.clearcoat>0,N=a.dispersion>0,P=a.iridescence>0,he=a.sheen>0,ge=a.transmission>0,F=pe&&!!a.anisotropyMap,_e=me&&!!a.clearcoatMap,I=me&&!!a.clearcoatNormalMap,ve=me&&!!a.clearcoatRoughnessMap,ye=P&&!!a.iridescenceMap,be=P&&!!a.iridescenceThicknessMap,xe=he&&!!a.sheenColorMap,Se=he&&!!a.sheenRoughnessMap,Ce=!!a.specularMap,we=!!a.specularColorMap,Te=!!a.specularIntensityMap,Ee=ge&&!!a.transmissionMap,et=ge&&!!a.thicknessMap,tt=!!a.gradientMap,nt=!!a.alphaMap,rt=a.alphaTest>0,it=!!a.alphaHash,at=!!a.extensions,ot=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:te,batchingColor:te&&_._colorsTexture!==null,instancing:M,instancingColor:M&&_.instanceColor!==null,instancingMorph:M&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:gc,alphaToCoverage:!!a.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:f&&le,emissiveMap:ue,normalMapObjectSpace:ce&&a.normalMapType===1,normalMapTangentSpace:ce&&a.normalMapType===0,metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:F,clearcoat:me,clearcoatMap:_e,clearcoatNormalMap:I,clearcoatRoughnessMap:ve,dispersion:N,iridescence:P,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:he,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:ge,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:a.combine,mapUv:ne&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:se&&h(a.bumpMap.channel),normalMapUv:ce&&h(a.normalMap.channel),displacementMapUv:le&&h(a.displacementMap.channel),emissiveMapUv:ue&&h(a.emissiveMap.channel),metalnessMapUv:de&&h(a.metalnessMap.channel),roughnessMapUv:fe&&h(a.roughnessMap.channel),anisotropyMapUv:F&&h(a.anisotropyMap.channel),clearcoatMapUv:_e&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:I&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:be&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Se&&h(a.sheenRoughnessMap.channel),specularMapUv:Ce&&h(a.specularMap.channel),specularColorMapUv:we&&h(a.specularColorMap.channel),specularIntensityMapUv:Te&&h(a.specularIntensityMap.channel),transmissionMapUv:Ee&&h(a.transmissionMap.channel),thicknessMapUv:et&&h(a.thicknessMap.channel),alphaMapUv:nt&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(ne||nt),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:ne&&a.map.isVideoTexture===!0&&K.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&a.emissiveMap.isVideoTexture===!0&&K.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:at&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&a.extensions.multiDraw===!0||te)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=l0[t];n=sm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new E4(e,n,t,a),u.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:u,dispose:function(){c.dispose()}}}function i3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function a3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s3(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||a3),r.length>1&&r.sort(t||o3),i.length>1&&i.sort(t||o3)}}}function c3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new s3,e.set(t,[i])):n>=r.length?(i=new s3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function l3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function u3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var d3=0;function f3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p3(e){let t=new l3,n=u3(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new ad,o=new ad;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(f3);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=d3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:r}}function m3(e){let t=new p3(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(e){i.camera=e,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)}}}function h3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m3(e),t.set(n,[a])):r>=i.length?(a=new m3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function v3(e,t,n){let r=new cg,i=new U,a=new U,o=new eu,s=new y_({depthPacking:mc}),c=new b_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new um({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:g3,fragmentShader:_3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new hp;m.setAttribute(`position`,new ip(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:Ea,magFilter:Ea};d.map!==null&&d.map.dispose(),d.map=new nu(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new nu(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var y3={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function b3(e,t){let n=new function(){let t=!1,n=new eu,r=null,i=new eu(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=y3[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new q(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=A>=1);let j=null,M={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new eu().fromArray(te),ie=new eu().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)f===!0&&(ce(e.BLEND),f=!1);else if(f===!1&&(se(e.BLEND),f=!0),t!==5){if(t!==p||u!==S){if((m!==100||_!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,_=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:console.error(`THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:console.error(`THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}h=null,g=null,v=null,y=null,b.set(0,0,0),x=0,p=t,S=u}}else a||=n,o||=r,s||=i,(n!==m||a!==_)&&(e.blendEquationSeparate(le[n],le[a]),m=n,_=a),(r!==h||i!==g||o!==v||s!==y)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),h=r,g=i,v=o,y=s),(c.equals(b)===!1||l!==x)&&(e.blendColor(c.r,c.g,c.b,l),b.copy(c),x=l),p=t,S=!1}function fe(t){C!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),C=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==w&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),w=t}function me(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(E!==n||D!==r)&&(e.polygonOffset(n,r),E=n,D=r)):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return c[t]!==n&&(e.bindFramebuffer(t,n),c[t]=n,t===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=u,i=!1;if(t){(r=l.get(n))===void 0&&(r=[],l.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return d!==t&&(e.useProgram(t),d=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==T&&(k&&e.lineWidth(t),T=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},j=null,M={},c={},l=new WeakMap,u=[],d=null,f=!1,p=null,m=null,h=null,g=null,_=null,v=null,y=null,b=new q(0,0,0),x=0,S=!1,C=null,w=null,T=null,E=null,D=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function x3(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):ul(`canvas`)}function h(e,t,n){let r=1,i=N(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?_c:K.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function k(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ie(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let A={[Ca]:e.REPEAT,[wa]:e.CLAMP_TO_EDGE,[Ta]:e.MIRRORED_REPEAT},ee={[Ea]:e.NEAREST,[eo]:e.NEAREST_MIPMAP_NEAREST,[to]:e.NEAREST_MIPMAP_LINEAR,[no]:e.LINEAR,[ro]:e.LINEAR_MIPMAP_NEAREST,[io]:e.LINEAR_MIPMAP_LINEAR},j={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function M(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,A[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,A[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,A[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,j[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function te(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=O(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ne(e,t,n){return Math.floor(Math.floor(e/n)/t)}function re(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ne(n.start,r.width,4),c=ne(t.start,r.width,4);n.start<=i+1&&a===c&&ne(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ie(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=te(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=me(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);M(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===Co,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture){if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&re(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023){if(m!==null){if(T){if(D){if(o.layerUpdates.size>0){let r=a0(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}}else if(o.isDataArrayTexture){if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D){if(o.layerUpdates.size>0){let t=a0(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data)}else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E){if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}}else if(w.length>0){if(T&&E){let t=N(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=N(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,o,s){if(o.image.length!==6)return;let c=te(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v),O;if(M(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=N(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=fe(n);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace),d=fe(n);r&&pe(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i){if(i&&i.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=r.get(i.depthTexture);a.__renderTarget=i,a.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),k(i.depthTexture,0);let o=a.__webglTexture,c=fe(i);if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);let e=t.texture.mipmaps;e&&e.length>0?ce(i.__webglFramebuffer[0],t):ce(i.__webglFramebuffer,t)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[],de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function N(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=D;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e},this.resetTextureUnits=function(){D=0},this.setTexture2D=k,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),M(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)oe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),M(c,a),oe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),M(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else oe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,de.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(ue.push(l),de.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,de)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=pe}function S3(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var C3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,T3=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new i_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new um({vertexShader:C3,fragmentShader:w3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new m_(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},E3=class extends Cc{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new T3,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=new hm;w.viewport=new eu;let T=new hm;T.viewport=new eu;let E=[w,T],D=new S1,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Cm,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Cm,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Cm,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,j),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Co:So,a=_.stencil?go:uo);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nu(d.textureWidth,d.textureHeight,{format:xo,type:ao,depthTexture:new r_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nu(f.framebufferWidth,f.framebufferHeight,{format:xo,type:ao,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let M=new W,te=new W;function ne(e,t,n){M.setFromMatrixPosition(t.matrixWorld),te.setFromMatrixPosition(n.matrixWorld);let r=M.distanceTo(te),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&3,T.layers.mask=D.layers.mask&5;let i=e.parent,a=D.cameras;re(D,i);for(let e=0;e<a.length;e++)re(a[e],i);a.length===2?ne(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),ie(e,D,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ec*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new s0;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new hm,o.layers.enable(n),o.viewport=new eu,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new i_,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},e6=new hd,t6=new ad;function n6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e6.copy(o),e6.x*=-1,e6.y*=-1,e6.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(e6.y*=-1,e6.z*=-1),e.envMapRotation.value.setFromMatrix4(t6.makeRotationFromEuler(e6)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,om(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(e,c):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function r6(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(d(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=p(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function f(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=p(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function p(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function m(t){let n=t.target;n.removeEventListener(`dispose`,m);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(f(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,m));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var i6=class{constructor(e={}){let{canvas:t=dl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),m=new Int32Array(4),h=null,g=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=hc;let x=0,S=0,C=null,w=-1,T=null,E=new eu,D=new eu,O=null,k=new q(0),A=0,ee=t.width,j=t.height,M=1,te=null,ne=null,re=new eu(0,0,ee,j),ie=new eu(0,0,ee,j),ae=!1,oe=new cg,se=!1,ce=!1,le=new ad,ue=new W,de=new eu,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return C===null?M:1}let N=n;function P(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r180`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),N===null){let t=`webgl2`;if((N=P(t,e))===null)throw P(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let he,ge,F,_e,I,ve,ye,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt;function L(){he=new mv(N),he.init(),st=new S3(N,he),ge=new g0(N,he,e,st),F=new b3(N,he),ge.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),_e=new _v(N),I=new i3,ve=new x3(N,he,F,I,ge,st,_e),ye=new v0(y),be=new pv(y),xe=new c0(N),ct=new m0(N,xe),Se=new hv(N,xe,_e,ct),Ce=new yv(N,Se,xe,_e),it=new vv(N,ge,ve),tt=new _0(I),we=new r3(y,ye,be,he,ge,ct,tt),Te=new n6(y,I),Ee=new c3,et=new h3(he),rt=new p0(y,ye,be,F,Ce,f,s),nt=new v3(y,Ce,ge),lt=new r6(N,_e,ge,F),at=new h0(N,he,_e),ot=new gv(N,he,_e),_e.programs=we.programs,y.capabilities=ge,y.extensions=he,y.properties=I,y.renderLists=Ee,y.shadowMap=nt,y.state=F,y.info=_e}L();let ut=new E3(y,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=he.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=he.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(ee,j,!1))},this.getSize=function(e){return e.set(ee,j)},this.setSize=function(e,n,r=!0){ut.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(ee=e,j=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ee*M,j*M).floor()},this.setDrawingBufferSize=function(e,n,r){ee=e,j=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(E)},this.getViewport=function(e){return e.copy(re)},this.setViewport=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),F.viewport(E.copy(re).multiplyScalar(M).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),F.scissor(D.copy(ie).multiplyScalar(M).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){F.setScissorTest(ae=e)},this.setOpaqueSort=function(e){te=e},this.setTransparentSort=function(e){ne=e},this.getClearColor=function(e){return e.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(C!==null){let t=C.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=C.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=rt.getClearColor(),r=rt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(p[0]=i,p[1]=a,p[2]=o,p[3]=r,N.clearBufferuiv(N.COLOR,0,p)):(m[0]=i,m[1]=a,m[2]=o,m[3]=r,N.clearBufferiv(N.COLOR,0,m))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),rt.dispose(),Ee.dispose(),et.dispose(),I.dispose(),ye.dispose(),be.dispose(),Ce.dispose(),ct.dispose(),lt.dispose(),we.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,R),ut.removeEventListener(`sessionend`,_t),vt.stop()};function dt(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),b=!0}function ft(){console.log(`THREE.WebGLRenderer: Context Restored.`),b=!1;let e=_e.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;L(),_e.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function pt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mt(e){let t=e.target;t.removeEventListener(`dispose`,mt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){we.releaseProgram(e)}),e.isShaderMaterial&&we.releaseShaderCache(e))})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=Tt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Se.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ct.setup(i,r,s,n,c);let h,g=at;if(c!==null&&(h=xe.get(c),(g=ot).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*me()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*me()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)pl(`THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(he.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?xe.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,n),e.side=0,e.needsUpdate=!0,wt(e,t,n),e.side=2):wt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),g=et.get(n),g.init(t),v.push(g),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(g.pushLight(e),e.castShadow&&g.pushShadow(e))}),g.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ht(a,n,e),r.add(a)}else ht(t,n,e),r.add(t)}}),g=v.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){I.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}he.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function R(){vt.stop()}function _t(){vt.start()}let vt=new s0;vt.setAnimationLoop(function(e){gt&&gt(e)}),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){gt=e,ut.setAnimationLoop(e),e===null?vt.stop():vt.start()},ut.addEventListener(`sessionstart`,R),ut.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(b===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(y,e,t,C),g=et.get(e,v.length),g.init(t),v.push(g),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(le,Sc,t.reversedDepth),ce=this.localClippingEnabled,se=tt.init(this.clippingPlanes,ce),h=Ee.get(e,_.length),h.init(),_.push(h),ut.enabled===!0&&ut.isPresenting===!0){let e=y.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,y.sortObjects)}yt(e,t,0,y.sortObjects),h.finish(),y.sortObjects===!0&&h.sort(te,ne),(pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1)&&rt.addToRenderList(h,e),this.info.render.frame++,se===!0&&tt.beginShadows();let n=g.state.shadowsArray;nt.render(n,e,t),se===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=h.opaque,i=h.transmissive;if(g.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)xt(r,i,e,n[t]);pe&&rt.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];bt(h,e,r,r.viewport)}}else i.length>0&&xt(r,i,e,t),pe&&rt.render(e),bt(h,e,t);C!==null&&S===0&&(ve.updateMultisampleRenderTarget(C),ve.updateRenderTargetMipmap(C)),e.isScene===!0&&e.onAfterRender(y,e,t),ct.resetDefaultState(),w=-1,T=null,v.pop(),v.length>0?(g=v[v.length-1],se===!0&&tt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),h=_.length>0?_[_.length-1]:null};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)g.pushLight(e),e.castShadow&&g.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let t=Ce.update(e),i=e.material;i.visible&&h.push(e,t,i,n,de.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=Ce.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),de.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&h.push(e,t,s,n,de.z,o)}}else i.visible&&h.push(e,t,i,n,de.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;g.setupLightsView(n),se===!0&&tt.setGlobalState(y.clippingPlanes,n),r&&F.viewport(E.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[r.id]===void 0&&(g.state.transmissionRenderTarget[r.id]=new nu(1,1,{generateMipmaps:!0,type:he.has(`EXT_color_buffer_half_float`)||he.has(`EXT_color_buffer_float`)?po:ao,minFilter:io,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:K.workingColorSpace}));let a=g.state.transmissionRenderTarget[r.id],o=r.viewport||E;a.setSize(o.z*y.transmissionResolutionScale,o.w*y.transmissionResolutionScale);let s=y.getRenderTarget(),c=y.getActiveCubeFace(),l=y.getActiveMipmapLevel();y.setRenderTarget(a),y.getClearColor(k),(A=y.getClearAlpha())<1&&y.setClearColor(0xffffff,.5),y.clear(),pe&&rt.render(n);let u=y.toneMapping;y.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),g.setupLightsView(r),se===!0&&tt.setGlobalState(y.clippingPlanes,r),St(e,n,r),ve.updateMultisampleRenderTarget(a),ve.updateRenderTargetMipmap(a),he.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,Ct(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(ve.updateMultisampleRenderTarget(a),ve.updateRenderTargetMipmap(a))}y.setRenderTarget(s,c,l),y.setClearColor(k,A),d!==void 0&&(r.viewport=d),y.toneMapping=u}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=a.group,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){e.onBeforeRender(y,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(y,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,y.renderBufferDirect(n,t,r,i,e,a),i.side=2):y.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(y,t,n,r,i,a)}function wt(e,t,n){t.isScene!==!0&&(t=fe);let r=I.get(e),i=g.state.lights,a=g.state.shadowsArray,o=i.state.version,s=we.getParameters(e,i.state,a,t,n),c=we.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?be:ye).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return B(e,s),u}else s.uniforms=we.getUniforms(e),e.onBeforeCompile(s,y),u=we.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=tt.uniform),B(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function z(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=E2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function B(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tt(e,t,n,r,i){t.isScene!==!0&&(t=fe),ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:gc,c=(r.isMeshStandardMaterial?be:ye).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(m=y.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=h===void 0?0:h.length,v=I.get(r),b=g.state.lights;if(se===!0&&(ce===!0||e!==T)){let t=e===T&&r.id===w;tt.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===c?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?x=!0:v.vertexAlphas===l&&v.vertexTangents===u&&v.morphTargets===d&&v.morphNormals===f&&v.morphColors===p&&v.toneMapping===m?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=wt(r,t,i));let E=!1,D=!1,O=!1,k=S.getUniforms(),A=v.uniforms;if(F.useProgram(S.program)&&(O=D=E=!0),r.id!==w&&(w=r.id,D=!0),E||T!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(N,`projectionMatrix`,e.projectionMatrix),k.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(N,ue.setFromMatrixPosition(e.matrixWorld)),ge.logarithmicDepthBuffer&&k.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),T!==e&&(T=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(N,i,`bindMatrix`),k.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(N,`boneTexture`,e.boneTexture,ve))}i.isBatchedMesh&&(k.setOptional(N,i,`batchingTexture`),k.setValue(N,`batchingTexture`,i._matricesTexture,ve),k.setOptional(N,i,`batchingIdTexture`),k.setValue(N,`batchingIdTexture`,i._indirectTexture,ve),k.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(N,`batchingColorTexture`,i._colorsTexture,ve));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&it.update(i,n,S),(D||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(N,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),D&&(k.setValue(N,`toneMappingExposure`,y.toneMappingExposure),v.needsLights&&Et(A,O),a&&r.fog===!0&&Te.refreshFogUniforms(A,a),Te.refreshMaterialUniforms(A,r,M,j,g.state.transmissionRenderTarget[e.id]),E2.upload(N,z(v),A,ve)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(E2.upload(N,z(v),A,ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(N,`center`,i.center),k.setValue(N,`modelViewMatrix`,i.modelViewMatrix),k.setValue(N,`normalMatrix`,i.normalMatrix),k.setValue(N,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];lt.update(n,S),lt.bind(n,S)}}return S}function Et(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let en=N.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){C=e,x=t,S=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=I.get(e);if(s.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(N.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ve.setupRenderTarget(e);else if(s.__hasExternalTextures)ve.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ve.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&ve.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,E.copy(e.viewport),D.copy(e.scissor),O=e.scissorTest}else E.copy(re).multiplyScalar(M).floor(),D.copy(ie).multiplyScalar(M).floor(),O=ae;if(n!==0&&(i=en),F.bindFramebuffer(N.FRAMEBUFFER,i)&&r&&F.drawBuffers(e,i),F.viewport(E),F.scissor(D),F.setScissorTest(O),a){let r=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}w=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!ge.textureFormatReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!ge.textureTypeReadable(l)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,st.convert(c),st.convert(l),a))}finally{let e=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!ge.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!ge.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,st.convert(l),st.convert(u),0);let f=C===null?null:I.get(C).__webglFramebuffer;F.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ml(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ve.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()};let tn=N.createFramebuffer(),nn=N.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(pl(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(ve.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ve.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(ve.setTexture2D(t,0),v=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(N.UNPACK_ROW_LENGTH),b=N.getParameter(N.UNPACK_IMAGE_HEIGHT),x=N.getParameter(N.UNPACK_SKIP_PIXELS),S=N.getParameter(N.UNPACK_SKIP_ROWS),C=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,l),N.pixelStorei(N.UNPACK_SKIP_ROWS,u),N.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);F.bindFramebuffer(N.READ_FRAMEBUFFER,null),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(N.READ_FRAMEBUFFER,tn),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,nn);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);F.bindFramebuffer(N.READ_FRAMEBUFFER,null),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(N.UNPACK_ROW_LENGTH,y),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(N.UNPACK_SKIP_PIXELS,x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S),N.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ve.setTextureCube(e,0):e.isData3DTexture?ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ve.setTexture2DArray(e,0):ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){x=0,S=0,C=null,F.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Sc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},a6=class extends Tm{constructor(){super();let e=new nm;e.deleteAttribute(`uv`);let t=new __({side:1}),n=new __,r=new v1(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new Y(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new eg(e,n,6),o=new of;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new Y(e,o6(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new Y(e,o6(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new Y(e,o6(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new Y(e,o6(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Y(e,o6(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Y(e,o6(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function o6(e){return new v_({color:0,emissive:0xffffff,emissiveIntensity:e})}var s6=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},c6=new q,l6=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}tri(e,t,n,r,i=[0,0],a=[0,0],o=[0,0],s){let c=t[0]-e[0],l=t[1]-e[1],u=t[2]-e[2],d=n[0]-e[0],f=n[1]-e[1],p=n[2]-e[2],m=s;if(!m){m=[l*p-u*f,u*d-c*p,c*f-l*d];let e=Math.hypot(...m)||1;m=m.map(t=>t/e)}this.p.push(...e,...t,...n),this.n.push(...m,...m,...m),c6.set(r);for(let e=0;e<3;e++)this.c.push(c6.r,c6.g,c6.b);return this.u.push(...i,...a,...o),this}quad(e,t,n,r,i,a){let[o,s,c,l]=a||[0,0,0,0];return this.tri(e,t,n,i,[o,s],[c,s],[c,l]),this.tri(e,n,r,i,[o,s],[c,l],[o,l])}box(e,t,n,r,i,a,o,s=.06){s=Math.min(s,r/2.01,i/2.01,a/2.01);let c=r/2,l=i/2,u=a/2,d=(r,i,a,o)=>[e+r*(c-(o===0?0:s)),t+i*(l-(o===1?0:s)),n+a*(u-(o===2?0:s))],f=(e,t,n,r)=>this.quad(e,t,n,r,o);for(let e of[1,-1]){let t=(t,n,r,i)=>e>0?f(t,n,r,i):f(i,r,n,t);t(d(-1,-1,e,2),d(1,-1,e,2),d(1,1,e,2),d(-1,1,e,2)),t(d(e,-1,1,0),d(e,-1,-1,0),d(e,1,-1,0),d(e,1,1,0)),t(d(-1,e,1,1),d(1,e,1,1),d(1,e,-1,1),d(-1,e,-1,1))}if(s>.001)for(let e of[1,-1])for(let t of[1,-1]){let n=e*t>0,r=(e,t,r,i)=>n?f(e,t,r,i):f(i,r,t,e);r(d(e,-1,t,2),d(e,-1,t,0),d(e,1,t,0),d(e,1,t,2)),r(d(-1,e,t,2),d(1,e,t,2),d(1,e,t,1),d(-1,e,t,1)),r(d(e,t,1,0),d(e,t,-1,0),d(e,t,-1,1),d(e,t,1,1));for(let n of[1,-1]){let r=d(e,t,n,0),i=d(e,t,n,1),a=d(e,t,n,2);e*t*n>0?this.tri(r,i,a,o):this.tri(a,i,r,o)}}return this}cyl(e,t,n,r,i,a,o,s=16,c=r){let l=(r,i,o,s)=>a===`z`?[e+r*s,t+i*s,n+o]:a===`y`?[e+i*s,t+o,n+r*s]:[e+o,t+r*s,n+i*s],u=i/2;for(let e=0;e<s;e++){let t=e/s*Math.PI*2,n=(e+1)/s*Math.PI*2,i=Math.cos(t),d=Math.sin(t),f=Math.cos(n),p=Math.sin(n),m=this.n.length;this.quad(l(i,d,-u,r),l(f,p,-u,r),l(f,p,u,c),l(i,d,u,c),o);let h=(e,t)=>a===`z`?[e,t,0]:a===`y`?[t,0,e]:[0,e,t],g=h(i,d),_=h(f,p);[g,_,_,g,_,g].forEach((e,t)=>{for(let n=0;n<3;n++)this.n[m+t*3+n]=e[n]}),c>0&&this.tri(l(0,0,u,0),l(i,d,u,c),l(f,p,u,c),o),this.tri(l(0,0,-u,0),l(f,p,-u,r),l(i,d,-u,r),o)}return this}ring(e,t,n,r,i,a,o,s=20,c=8){let l=(o,l)=>{let u=o/s*Math.PI*2,d=l/c*Math.PI*2,f=r+i*Math.cos(d),p=i*Math.sin(d),m=Math.cos(u),h=Math.sin(u);return a===`z`?[e+f*m,t+f*h,n+p]:a===`y`?[e+f*h,t+p,n+f*m]:[e+p,t+f*m,n+f*h]};for(let e=0;e<s;e++)for(let t=0;t<c;t++)this.quad(l(e,t),l(e+1,t),l(e+1,t+1),l(e,t+1),o);return this}ball(e,t,n,r,i,a,o,s=14){let c=(e,t)=>{let n=e/s*Math.PI*2,r=t/(s/2)*Math.PI-Math.PI/2;return[Math.cos(r)*Math.sin(n),Math.sin(r),Math.cos(r)*Math.cos(n)]},l=o=>[e+o[0]*r,t+o[1]*i,n+o[2]*a];for(let e=0;e<s;e++)for(let t=0;t<s/2;t++){let n=[c(e,t),c(e+1,t),c(e+1,t+1),c(e,t+1)],r=this.n.length;this.quad(...n.map(l),o),[0,1,2,0,2,3].forEach((e,t)=>{for(let i=0;i<3;i++)this.n[r+t*3+i]=n[e][i]})}return this}geo(){let e=new hp,t=(t,n,r)=>e.setAttribute(t,new ip(new Float32Array(n),r));return t(`position`,this.p,3),t(`normal`,this.n,3),t(`color`,this.c,3),t(`uv`,this.u,2),e}get empty(){return!this.p.length}},u6={lit:new __({vertexColors:!0,roughness:.62,metalness:.04}),metal:new __({vertexColors:!0,roughness:.34,metalness:.55}),glow:new J({vertexColors:!0})};function Q(e,t=u6.lit,n=!0){let r=new Y(e.geo(),t);return r.castShadow=n,r.receiveShadow=n,r}function d6(e,t,n){let r=document.createElement(`canvas`);return r.width=e,r.height=t,n(r.getContext(`2d`),e,t),r}function f6(e,t={}){let n=new n_(e);return n.colorSpace=hc,n.anisotropy=4,t.near&&(n.magFilter=Ea,n.minFilter=no,n.generateMipmaps=!1),t.rep&&(n.wrapS=n.wrapT=Ca),n}var p6=(e,t,n,r,i,a)=>{e.beginPath(),e.roundRect(t,n,r,i,a)},m6=()=>f6(d6(1024,1024,e=>{let t=s6(3);e.fillStyle=`#e9e9e9`,e.fillRect(0,0,1024,1024);for(let n=0;n<64;n++){let r=n%8*128,i=(n>>3)*128,a=n%16;e.save(),e.beginPath(),e.rect(r,i,128,128),e.clip(),e.translate(r,i);let o=226+t()*22|0;e.fillStyle=`rgb(${o},${o},${o})`,e.fillRect(0,0,128,128);let s=(t,n,r,i)=>{e.fillStyle=`rgba(0,0,0,.34)`,e.fillRect(t,n,r,i),e.fillStyle=`rgba(255,255,255,.5)`,e.fillRect(t+(r<6?r:0),n+(i<6?i:0),r<6?2:r,i<6?2:i)},c=(t,n)=>{e.fillStyle=`rgba(0,0,0,.38)`,e.beginPath(),e.arc(t,n,6,0,7),e.fill(),e.fillStyle=`rgba(255,255,255,.55)`,e.beginPath(),e.arc(t,n+1,4,0,7),e.fill(),e.fillStyle=`rgba(0,0,0,.6)`,e.fillRect(t-4,n,8,2)};if(a<6)t()<.6&&s(0,0,128,4),t()<.6&&s(0,0,4,128);else if(a<9)s(0,0,128,4),s(0,0,4,128),c(16,18),c(112,18),c(16,112),c(112,112);else if(a===9||a===10)for(let t=0;t<6;t++)e.fillStyle=`rgba(0,0,0,.5)`,p6(e,14,18+t*16,100,8,4),e.fill(),e.fillStyle=`rgba(255,255,255,.6)`,e.fillRect(16,26+t*16,96,2);else if(a===11)s(0,62,128,4),s(62,66,4,62);else if(a===12)e.fillStyle=`rgba(0,0,0,.12)`,p6(e,12,12,104,104,12),e.fill(),e.strokeStyle=`rgba(255,255,255,.5)`,e.lineWidth=2,e.stroke();else if(a===13)for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle=`rgba(0,0,0,.42)`,e.beginPath(),e.arc(28+t*24,28+n*24,6,0,7),e.fill();else s(0,40,128,3);for(let n=0;n<14;n++)e.fillStyle=`rgba(${t()>.5?`0,0,0`:`255,255,255`},${t()*.06})`,e.fillRect(t()*128,t()*128,t()*50,1+t()*2);e.restore()}})),h6={buttons:[0,0,2,1],vu:[2,0,2,1],slot:[4,0,3,2],knobs:[7,0,2,1],label:[9,0,2,1],stripes:[11,0,4,1],wave:[0,1,2,2],reel:[2,1,2,2],keys:[7,1,3,1],type1:[10,1,3,1],type2:[10,2,3,1],type4:[10,3,3,1],type3:[13,3,3,1],type5:[9,6,3,1],zero:[9,7,3,1],rack:[12,6,2,2],cargo:[4,6,3,2],tapes:[4,2,3,2],ports:[7,2,2,2],lamp:[0,3,1,1],warn:[1,3,1,1],bars:[13,1,2,2],arrow:[2,3,2,1],crate:[0,4,2,2],tnt:[2,4,2,2],speaker:[4,4,2,2],cassette:[6,4,3,2],cassette2:[9,4,3,2],cassette3:[12,4,3,2],bigvu:[0,6,4,2],bigreel:[7,6,2,2]};function g6(){let e=document.createElement(`canvas`);e.width=2048,e.height=1024;let t=e.getContext(`2d`);return t.fillStyle=`#000`,t.fillRect(0,0,2048,1024),{map:f6(d6(2048,1024,e=>{let n=(n,r)=>{let[i,a,o,s]=h6[n];for(let n of[e,t])n.save(),n.beginPath(),n.rect(i*128,a*128,o*128,s*128),n.clip(),n.translate(i*128,a*128);r(o*128,s*128),e.restore(),t.restore()},r=(t,n,r,i,a,o)=>{e.fillStyle=o,p6(e,t,n,r,i,a),e.fill()},i=(e,n,i,a,o,s)=>{r(e,n,i,a,o,s),t.globalAlpha=i>100?.16:.75,t.fillStyle=s,p6(t,e,n,i,a,o),t.fill(),t.globalAlpha=1},a=(t,n,r=`#3a2b27`)=>{e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(255,255,255,.22)`,e.lineWidth=4,e.strokeRect(4,4,t-8,n-8)},o=(t,n,r,i,a,o=e,s=`center`)=>{o.fillStyle=a,o.font=`${i}px Michroma, sans-serif`,o.textAlign=s,o.textBaseline=`middle`,o.fillText(t,n,r)},s=s6(12);n(`buttons`,(e,t)=>{a(e,t);for(let e=0;e<3;e++)for(let t=0;t<7;t++){let n=[`#e2622b`,`#e7ab3c`,`#efe0c0`,`#2a9d95`][s()*4|0];(s()>.55?i:r)(18+t*32,18+e*32,24,22,5,n)}}),n(`vu`,(t,n)=>{a(t,n,`#241a18`),i(14,14,228,100,10,`#f6dfa0`),e.strokeStyle=`#3a2620`,e.lineWidth=4,e.beginPath(),e.arc(128,150,96,-2.3,-.85),e.stroke(),e.strokeStyle=`#d3352a`,e.lineWidth=8,e.beginPath(),e.arc(128,150,96,-1.2,-.85),e.stroke(),e.strokeStyle=`#1c1210`,e.lineWidth=4,e.beginPath(),e.moveTo(128,150),e.lineTo(168,50),e.stroke(),o(`VU`,128,88,18,`#3a2620`)}),n(`slot`,(t,n)=>{a(t,n,`#4b3a33`),r(34,34,316,150,14,`#150e0d`),r(56,52,272,114,10,`#e8dcc0`),r(56,78,272,20,0,`#e2622b`),r(56,98,272,12,0,`#e7ab3c`);for(let t of[130,254]){r(t-24,92,48,48,24,`#231714`),e.fillStyle=`#e8dcc0`;for(let n=0;n<6;n++)e.save(),e.translate(t,116),e.rotate(n*Math.PI/3),e.fillRect(-3,-18,6,9),e.restore()}for(let e=0;e<6;e++)(e===2?i:r)(40+e*52,200,44,34,5,e===2?`#ff8a3c`:`#cbb68f`)}),n(`knobs`,(t,n)=>{a(t,n,`#51403a`);for(let t=0;t<4;t++){let n=38+t*60;r(n-22,40,44,44,22,`#1d1412`),r(n-17,43,34,34,17,`#cfb98f`),e.save(),e.translate(n,60),e.rotate(t*.9-1),e.fillStyle=`#e2622b`,e.fillRect(-2,-17,4,14),e.restore(),i(n-4,98,8,8,4,t%2?`#ffb23c`:`#ff4a36`)}}),n(`label`,(t,n)=>{e.fillStyle=`#e8dcc0`,e.fillRect(0,0,t,n),r(0,0,t,18,0,`#e2622b`),r(0,18,t,12,0,`#e7ab3c`),r(0,30,t,12,0,`#2a9d95`),o(`C-90`,128,82,44,`#2a1a17`)}),n(`stripes`,(t,n)=>{e.fillStyle=`#e7ab3c`,e.fillRect(0,0,t,n),e.fillStyle=`#241816`;for(let t=-2;t<12;t++)e.beginPath(),e.moveTo(t*64,n),e.lineTo(t*64+32,n),e.lineTo(t*64+32+n,0),e.lineTo(t*64+n,0),e.fill()}),n(`wave`,(n,i)=>{a(n,i,`#3a2b27`),r(18,18,220,180,22,`#0c1a14`);for(let n of[e,t]){n.strokeStyle=`#6dffb0`,n.lineWidth=5,n.beginPath();for(let e=0;e<=200;e+=4){let t=108+Math.sin(e*.09)*44*Math.sin(e/200*3.14);e?n.lineTo(28+e,t):n.moveTo(28,t)}n.stroke(),n.strokeStyle=`rgba(109,255,176,.22)`,n.lineWidth=2;for(let e=1;e<6;e++)n.beginPath(),n.moveTo(24,18+e*30),n.lineTo(232,18+e*30),n.stroke()}for(let e=0;e<5;e++)r(24+e*44,214,30,22,5,`#cbb68f`)});let c=(t,n,r,i=`#d9c7a0`)=>{e.fillStyle=`#5b2d1c`,e.beginPath(),e.arc(t,n,r,0,7),e.fill(),e.strokeStyle=`rgba(0,0,0,.25)`;for(let i=.5;i<1;i+=.08)e.beginPath(),e.arc(t,n,r*i,0,7),e.stroke();e.strokeStyle=i,e.lineWidth=r*.1,e.beginPath(),e.arc(t,n,r*.95,0,7),e.stroke();for(let a=0;a<3;a++)e.save(),e.translate(t,n),e.rotate(a*2.094),e.fillStyle=i,e.fillRect(-r*.13,-r*.95,r*.26,r*.8),e.restore();e.fillStyle=i,e.beginPath(),e.arc(t,n,r*.36,0,7),e.fill(),e.fillStyle=`#231714`,e.beginPath(),e.arc(t,n,r*.14,0,7),e.fill()};n(`reel`,(e,t)=>{a(e,t,`#463630`),c(128,128,104)}),n(`bigreel`,()=>{e.clearRect(0,0,256,256),c(128,128,126,`#efe0c0`)}),n(`keys`,(e,t)=>{a(e,t,`#6b5a4a`);for(let e=0;e<3;e++)for(let t=0;t<11;t++)r(16+t*32+e*5,20+e*30,26,24,4,t===10?`#e2622b`:`#e8dcc0`)}),[[`type1`,`TYPE I`,`#e2622b`],[`type2`,`TYPE II`,`#159a92`],[`type4`,`TYPE IV`,`#d3352a`],[`type3`,`REEL`,`#b08d1c`],[`type5`,`OPEN REEL`,`#6a55c8`]].forEach(([t,r,i])=>n(t,(t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle=`rgba(255,240,210,.9)`,e.fillRect(0,12,t,6),e.fillRect(0,n-18,t,6),o(r,t/2,n/2+2,46,`#fff0d2`)})),n(`tapes`,(t,n)=>{e.fillStyle=`#1d1310`,e.fillRect(0,0,t,n);for(let n=0;n<2;n++)for(let i=8;i<t-20;){let t=16+s()*14;r(i,10+n*124,t,112,2,[`#e2622b`,`#e7ab3c`,`#2a9d95`,`#e8dcc0`,`#8c3a2b`,`#45605e`][s()*6|0]),e.fillStyle=`rgba(255,255,255,.75)`,e.fillRect(i+3,26+n*124,t-6,34),i+=t+3}}),n(`ports`,(e,t)=>{a(e,t,`#3c3230`);for(let e=0;e<4;e++)for(let t=0;t<4;t++)r(24+t*56,24+e*56,40,40,20,`#120b0a`),r(34+t*56,34+e*56,20,20,10,s()>.6?`#e2622b`:`#7d6a5a`)}),n(`lamp`,(e,t)=>{a(e,t),i(34,34,60,60,30,`#ffb23c`)}),n(`warn`,(t,n)=>{e.fillStyle=`#e7ab3c`,e.fillRect(0,0,t,n),e.fillStyle=`#241816`,e.beginPath(),e.moveTo(64,18),e.lineTo(112,106),e.lineTo(16,106),e.fill(),e.fillStyle=`#e7ab3c`,e.fillRect(58,48,12,32),e.fillRect(58,88,12,10)}),n(`bars`,(e,t)=>{a(e,t,`#241a18`);for(let e=0;e<8;e++){let t=3+s()*8|0;for(let n=0;n<11;n++)(n<t?i:r)(20+e*28,222-n*19,21,13,2,n<t?n>8?`#ff4a36`:n>5?`#ffb23c`:`#6dffb0`:`#3a2b27`)}}),n(`arrow`,(t,n)=>{e.fillStyle=`#e8dcc0`,e.fillRect(0,0,t,n),e.fillStyle=`#e2622b`;for(let t of[40,130])e.beginPath(),e.moveTo(t,20),e.lineTo(t+80,64),e.lineTo(t,108),e.fill()}),n(`crate`,(t,n)=>{e.fillStyle=`#e6d6b2`,e.fillRect(0,0,t,n),r(16,16,224,224,16,`#cbb48a`),r(30,34,196,140,10,`#fff4da`),r(30,60,196,26,0,`#e2622b`),r(30,86,196,14,0,`#e7ab3c`),r(30,100,196,14,0,`#2a9d95`);for(let e of[90,166])r(e-20,118,40,40,20,`#2a1a17`),r(e-8,130,16,16,8,`#fff4da`);o(`60`,58,48,15,`#2a1a17`),r(70,190,116,34,6,`#8d7350`)}),n(`tnt`,(n,i)=>{e.fillStyle=`#b32c22`,e.fillRect(0,0,n,i),r(0,0,n,40,0,`#2a1a17`),r(0,216,n,40,0,`#2a1a17`),e.fillStyle=`#ffd24a`,t.fillStyle=`#ff9a2a`;for(let n of[e,t])n.beginPath(),n.moveTo(146,54),n.lineTo(78,140),n.lineTo(120,140),n.lineTo(104,204),n.lineTo(178,112),n.lineTo(134,112),n.fill();o(`+`,30,20,26,`#ffd24a`),o(`-`,226,236,26,`#ffd24a`)}),n(`speaker`,(n,i)=>{e.fillStyle=`#23504f`,e.fillRect(0,0,n,i),r(10,10,236,236,20,`#2f6a67`);for(let[t,n]of[[104,`#122a2a`],[92,`#1f4746`],[70,`#17383a`],[34,`#3fe0cf`]])e.fillStyle=n,e.beginPath(),e.arc(128,128,t,0,7),e.fill();t.fillStyle=`#1d8a80`,t.beginPath(),t.arc(128,128,34,0,7),t.fill()}),[[`cassette`,`#efe3c6`,`#e2622b`,`#e7ab3c`,`#2a9d95`],[`cassette2`,`#26363a`,`#3fe0cf`,`#159a92`,`#e8dcc0`],[`cassette3`,`#33201f`,`#ff4a36`,`#ffb23c`,`#e8dcc0`]].forEach(([t,i,a,s,c])=>n(t,(t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n),r(28,22,328,170,12,`#fff4da`),r(28,62,328,36,0,a),r(28,98,328,20,0,s),r(28,118,328,14,0,c),e.fillStyle=`rgba(40,20,15,.35)`,e.fillRect(48,40,210,4),o(`C-90`,318,42,20,`#2a1a17`),r(104,104,176,56,28,`#1c1210`);for(let e of[136,248])r(e-20,112,40,40,20,`#fff4da`),r(e-10,122,20,20,10,`#1c1210`);e.fillStyle=`rgba(0,0,0,.25)`,e.beginPath(),e.moveTo(84,256),e.lineTo(100,206),e.lineTo(284,206),e.lineTo(300,256),e.fill()})),n(`zero`,(n,i)=>{r(0,0,n,i,0,`#04141a`);for(let r of[e,t])o(`0 0 0 0 0`,n/2,i/2+3,44,r===e?`#35e6ff`:`#1c97aa`,r)}),n(`rack`,(e,t)=>{r(0,0,e,t,0,`#0a1f28`);for(let t=0;t<8;t++){r(8,6+t*31,e-16,26,3,`#17404c`);for(let e=0;e<9;e++)(s()>.5?i:r)(18+e*15,15+t*31,9,7,2,s()>.85?`#ff8a3c`:s()>.4?`#35e6ff`:`#0a1f28`);r(170,12+t*31,66,13,3,`#0a1f28`)}}),n(`cargo`,(t,n)=>{e.fillStyle=`#e8dcc0`,e.fillRect(0,0,t,n);for(let e=0;e<16;e++)r(e*24+4,14,14,n-28,4,`rgba(60,30,15,.16)`);r(40,60,304,136,10,`#fff4da`),r(40,60,304,30,0,`#e2622b`),o(`60 MIN`,t/2,124,34,`#2a1a17`),o(`HANDLE BY HAND`,t/2,168,20,`#8c3a2b`)}),n(`bigvu`,(e,t)=>{a(e,t,`#1c1210`);for(let e=0;e<16;e++){let t=2+Math.abs(Math.sin(e*.7))*8|0;for(let n=0;n<10;n++)(n<t?i:r)(20+e*30,220-n*21,24,15,2,n<t?n>7?`#ff4a36`:`#ffb23c`:`#33211d`)}})})),emissiveMap:f6(e),uv:e=>{let[t,n,r,i]=h6[e],a=.002;return[t/16+a/2,1-(n+i)/8+a,(t+r)/16-a/2,1-n/8-a]}}}function _6(){let e=[0,1,2,3].map(e=>{let t=document.createElement(`canvas`);t.width=192,t.height=144;let n=f6(t);return n.generateMipmaps=!1,n.minFilter=no,{c:t,g:t.getContext(`2d`),t:n,m:new J({map:n})}}),t=0,n=[`SIG 0.92`,`TAPE OK`,`HEAD CLN`,`ERASE ??`,`NULL>`,`C-90 LINK`,`BIAS 104`,`REC ----`,`PLAY ...`],r=r=>{let i=t++%4,{g:a,t:o}=e[i],s=[`#6dffb0`,`#ffb23c`,`#ff8a3c`,`#7fe6ff`][i];if(a.fillStyle=[`#06130d`,`#160c03`,`#170904`,`#04121a`][i],a.fillRect(0,0,192,144),a.strokeStyle=a.fillStyle=s,a.lineWidth=3,i===0){a.beginPath();for(let e=0;e<192;e+=3){let t=72+Math.sin(e*.07+r*6)*30*Math.sin(e*.02+r)+Math.sin(e*.3+r*20)*5;e?a.lineTo(e,t):a.moveTo(e,t)}a.stroke()}if(i===1)for(let e=0;e<12;e++){let t=2+Math.abs(Math.sin(r*3+e*1.3)*Math.cos(r*1.7+e))*9|0;for(let n=0;n<t;n++)a.fillRect(8+e*15,128-n*12,11,8)}if(i===2){a.font=`15px Michroma, monospace`;for(let e=0;e<7;e++)a.fillText(n[(e+Math.floor(r*2))%n.length],10,22+e*19)}if(i===3){a.beginPath(),a.arc(96,72,56,0,7),a.moveTo(130,72),a.arc(96,72,34,0,7),a.moveTo(96,72),a.lineTo(96+Math.cos(r*2)*56,72+Math.sin(r*2)*56),a.stroke();for(let e=0;e<5;e++)a.fillRect(96+Math.cos(e*2.3)*40,72+Math.sin(e*1.7)*40,5,5)}a.fillStyle=`rgba(0,0,0,.28)`;for(let e=0;e<144;e+=4)a.fillRect(0,e,192,2);o.needsUpdate=!0};for(let e=0;e<4;e++)r(1);return{S:e,up:r}}var v6={decals:[],build(){}},y6=({e,g:t,sim:n})=>{let r=e=>{let t=$();t.box(0,0,0,.52,.52,.5,`#efece6`,.1).box(-.62,0,0,.6,.42,.05,`#2b2f7a`,.01).box(.62,0,0,.6,.42,.05,`#2b2f7a`,.01).box(0,0,.26,.36,.3,.03,`#15122a`,.03);let n=$();return n.ball(0,0,.29,.1,.1,.05,e,10),a8(Q(t),Q(n,u6.glow,!1),f8(e,1.6,.5))},i=r(`#ff6adf`),a=r(`#7fe6ff`),o=new hp,s=new Float32Array(144),c=[];for(let e=0;e<23;e++){let t=e*2;c.push(t,t+1,t+2,t+1,t+3,t+2)}o.setAttribute(`position`,new ip(s,3)),o.setIndex(c);let l=new Y(o,new J({color:`#c9a8ff`,side:2,transparent:!0,opacity:.95,blending:2,depthWrite:!1}));return l.frustumCulled=!1,t.add(i,a,l),n=>{t.visible=!e.dead;let r={x:e.x0+.4,y:e.y0+.4};t.position.set(r.x,r.y,0);let c=(e.sat||[{x:r.x-1,y:r.y},{x:r.x+1,y:r.y}]).map(e=>[e.x-r.x,e.y-r.y]);i.position.set(c[0][0],c[0][1],0),a.position.set(c[1][0],c[1][1],0),i.rotation.z=a.rotation.z=Math.sin(n)*.3;let l=c[1][0]-c[0][0],u=c[1][1]-c[0][1],d=Math.hypot(l,u)||1,f=-u/d,p=l/d;for(let e=0;e<24;e++){let t=e/23,r=Math.sin(t*26-n*22)*.16*Math.sin(t*Math.PI),i=c[0][0]+l*t+f*r,a=c[0][1]+u*t+p*r,o=.055;s.set([i+f*o,a+p*o,.05,i-f*o,a-p*o,.05],e*6)}o.attributes.position.needsUpdate=!0}},b6=({e,g:t,sim:n})=>{let r=(e,t)=>{let n=new xm,r=t<1,i=$();i.cyl(0,0,0,.36,.16,`z`,`#5b2d1c`,20).ring(0,0,0,.42,.07,`z`,e,20,6).cyl(0,0,.02,.15,.2,`z`,`#efece6`,12);let a=r?new Y(i.geo(),u8(e,t)):Q(i),o=$();for(let t=0;t<8;t++)o.quad([.2+t*.34,-.26+t*.03,0],[.2+(t+1)*.34,-.23+t*.03,0],[.2+(t+1)*.34,.23-t*.03,0],[.2+t*.34,.26-t*.03,0],t%2?e:`#fff`);let s=new Y(o.geo(),new J({vertexColors:!0,transparent:!0,opacity:t*.5,blending:2,depthWrite:!1,side:2}));return n.add(a,s,f8(e,2.2,t*.8)),n.userData.q=a,n},i=r(`#8f9cff`,.4),a=r(`#ff8a3c`,1),o=new Y(new m_(1,.07),u8(`#a78bff`,.5)),s=$();s.cyl(0,0,0,.34,.1,`z`,`#4c4760`,18).ring(0,0,0,.4,.05,`z`,`#a78bff`,20,6);let c=Q(s);return t.add(i,a,o,c),n=>{t.visible=!e.dead,t.position.set(e.x0,e.y0,0),c.position.set(.45,.45,-1),c.rotation.z=n*2;let r=e.g;if(e.type&&!r&&e.id===`portrait`){a.visible=!0,i.visible=!0,i.position.set(-1.1,-.35,-.4),a.position.set(.4,.5,0),o.visible=!1,c.visible=!1;return}if(i.visible=!!e.ghost,a.visible=!!e.real,o.visible=e.st===1,!r)return;let s=Math.atan2(r.y1-r.y0,r.x1-r.x0),l=Math.hypot(r.x1-r.x0,r.y1-r.y0);for(let[t,r]of[[i,e.ghost],[a,e.real]])r&&(t.position.set(r.x-e.x0,r.y-e.y0,.1),t.rotation.z=s+Math.PI,t.userData.q.rotation.z=n*14);let u=Math.min(1,+e.t);o.scale.x=l*u,o.position.set(r.x0-e.x0+(r.x1-r.x0)*u/2,r.y0-e.y0+(r.y1-r.y0)*u/2,0),o.rotation.z=s,o.material.opacity=.18+.5*Math.max(0,e.t-1)}},x6=(e,t,n,r,i,a,o,s)=>{let c=Math.atan2(i-n,r-t),l=-Math.sin(c)*o,u=Math.cos(c)*o;e.quad([t-l,n-u,a],[r-l,i-u,a],[r+l,i+u,a],[t+l,n+u,a],s)},S6=(e,t,n,r,i,a,o,s=.05)=>{let c=t,l=n;for(let u=1;u<=12;u++){let d=u/12,f=t+r*d,p=n-Math.sin(d*Math.PI)*i;x6(e,c,l,f,p,a,s,o),c=f,l=p}},C6=(e,t,n)=>{for(let[r,i,a]of e.floors)for(let o=r+.5+e.R();o<i-2.2;)e.clear(o,a,t)?o+=n(o,a,i-o)+.4+e.R()*1.6:o+=1},w6=Math.PI*2,T6,E6=()=>T6??=f6(d6(1024,256,e=>{e.fillStyle=`#fff4da`,e.fillRect(0,0,1024,256),e.fillStyle=`#e2622b`,e.fillRect(0,0,1024,58),e.fillStyle=`#e7ab3c`,e.fillRect(0,58,1024,26),e.fillStyle=`#1f9f97`,e.fillRect(0,84,1024,16),e.fillStyle=`#2a1a17`,e.font=`104px Michroma, sans-serif`,e.textBaseline=`middle`,e.fillText(`A`,44,180),e.textAlign=`right`,e.fillText(`C-90`,980,180)})),eb=(e,t,n,r)=>{let{met:i,glo:a,lit:o}=e;i.cyl(t,n+r/2,-2.6,.09,r,`y`,`#8b86a0`,8);for(let e=1;e<r;e+=1.1)i.box(t,n+e,-2.6,.9-e/r*.6,.07,.07,`#cfccc6`,.01);a.ball(t,n+r+.1,-2.6,.16,.16,.16,`#ff4a36`,8);for(let e of[-1,1])x6(o,t,n+r*.85,t+e*r*.4,n,-2.7,.02,`#8b86a0`)},tb=(e,t,n,r,i)=>{let a=new xm,o=new l6;for(let e=0;e<28;e++)for(let t=0;t<5;t++){let n=(e,t)=>[Math.cos(e/28*w6)*t/5,(t/5)**2*.42,Math.sin(e/28*w6)*t/5],r=t===4?`#e2622b`:e%4==0?`#b7b3c4`:`#efece6`;o.quad(n(e,t),n(e,t+1),n(e+1,t+1),n(e+1,t),r),o.quad(n(e+1,t),n(e+1,t+1),n(e,t+1),n(e,t),`#8b86a0`)}for(let e=0;e<3;e++){let t=e/3*w6+.5;o.cyl(Math.cos(t)*.2,.42,Math.sin(t)*.2,.015,.6,`y`,`#cfccc6`,5)}return o.ball(0,.74,0,.09,.09,.09,`#e2622b`,8),a.add(Q(o)),a.scale.setScalar(r),a.position.set(t,n,-3.4-r*.3),a.rotation.set(.55,0,i),e.G.add(a),e.met.cyl(t,n-r*.28,-3.4-r*.3,.16*Math.sqrt(r),r*.9,`y`,`#8b86a0`,10),a},nb={open:!0,decals:[`type5`,`lamp`,`buttons`,`slot`],build:e=>{let{G:t,R:n,X0:r,X1:i,Y0:a,Y1:o,r:s,anim:c,met:l,glo:u}=e;if(s.id===`hull`){let e=new l6,n=r+s.W/2,i=a+1.2;e.box(n,i,-15,s.W+8,15,1.6,`#6d6280`,.5).box(n,i-.4,-14.1,34,7.4,.3,`#17121f`,1.2);for(let[t,r]of[[-1,1],[1,1]])e.cyl(n+t*(s.W/2+2),i+r*6,-14.1,.8,.3,`z`,`#8d8073`,14);t.add(Q(e));for(let e of[-1,1]){let r=l8(5.6,`#8f86a6`,`#3a2030`);r.position.set(n+e*10,i-.4,-13.4),r.scale.z=2.4,t.add(r),c.push([r,.14])}let o=new Y(new m_(s.W-6,3),new __({map:E6(),roughness:.8,color:`#7d7296`}));o.position.set(n,i+5.3,-14.14),t.add(o)}if(s.id===`dish`){let t=tb(e,r+15,a+14,11,.16);t.position.z=-12;for(let e=0;e<4;e++)l.cyl(r+15+(e%2?1:-1)*2,a+6,-11-(e>>1)*3,.3,15,`y`,`#8b86a0`,8)}C6(e,3,(t,r)=>{let i=n();if(i<.5)return tb(e,t+1.3,r+1.7+n(),1.5,(n()-.5)*.8),3;if(i<.85)return eb(e,t+.8,r,4+n()*4),2;for(let e=0;e<3;e++)l.box(t+.8+e*1.5,r+1.6,-3,1.35,2.2,.1,`#2b2f7a`,.02),u.box(t+.8+e*1.5,r+1.6,-2.93,1.2,.03,.02,`#8f9cff`,0),u.box(t+.8+e*1.5,r+2.2,-2.93,1.2,.03,.02,`#5a66d8`,0);return l.cyl(t+2.3,r+.3,-3,.08,.8,`y`,`#8b86a0`,6),5})}},rb=({e,g:t,sim:n})=>{let r=$(),i=$(),a=new xm;r.box(0,.5,-.2,4,2.5,1.6,`#4a3438`,.16).box(0,.5,.62,3.7,2.2,.1,`#1c1012`,.1).box(0,1.85,-.2,3,.4,1.2,`#75595a`,.1).box(0,-.92,.1,3,.5,1.3,`#75595a`,.1);for(let e of[-1,1])r.box(e*2.15,.5,-.1,.4,1.7,1.2,`#d3352a`,.08).cyl(e*1.1,2.35,-.2,.05,.8,`y`,`#8d8073`,6);i.box(0,-1.3,.1,1.5,.5,.9,`#d8cdb8`,.1).box(0,-1.5,.1,.5,.3,.7,`#efe6d6`,.05);for(let e=0;e<5;e++)i.box(-1.1+e*.55,-1.12,.72,.3,.34,.16,`#d8cdb8`,.03);a.add(Q(r),Q(i,u6.metal),o8(`bigvu`,1.7,.62,0,-.32,.7));let o=[-1,1].map(e=>{let t=l8(.74,`#efe0c0`,`#2a0c0a`);t.position.set(e*.95,.78,.76);let n=new Y(new g_(.24,16,12),new J({color:`#ff4a36`})),r=f8(`#ff4a36`,2.8,.8);return n.position.set(e*.95,.78,.9),r.position.set(e*.95,.78,1.1),a.add(t,n,r),{r:t,p:n,l:r,s:e}}),s=$();for(let e of[-1,1])s.tri([e*.25,1.62,.95],[e*1.7,1.95,.95],[e*.35,1.36,.95],`#1c1012`);a.add(new Y(s.geo(),new J({vertexColors:!0,side:2})));let c=[];for(let e=0;e<6;e++){let t=$();t.cyl(0,-.7,0,.06,1.4,`y`,e%2?`#d3352a`:`#241416`,6);let n=a8(Q(t));n.position.set(-1.7+e*.68,-.7,-.5),a.add(n),c.push(n)}let l=new xm,u=new Y(new m_(1.1,12),new J({color:`#fff0ea`})),d=new Y(new m_(3.4,12),new J({map:y8(),color:`#ff3a24`,transparent:!0,blending:2,depthWrite:!1}));d.position.z=.1,l.add(u,d),l.position.y=-7.4,t.add(a,l);let f=[...[,,,,,,]].map(()=>{let e=$();e.box(0,.45,0,.34,.9,2,`#ff8a6a`,.1);let n=new Y(e.geo(),u8(`#ff6a4a`,.8));return t.add(n),n}),p=[...Array(8)].map(()=>{let e=$();e.cyl(0,.45,0,.4,.8,`y`,`#b32c22`,16).cyl(0,.9,0,.16,.14,`y`,`#d8cdb8`,10).cyl(0,.45,0,.42,.2,`y`,`#ffd24a`,16);let n=Q(e);return t.add(n),n});return new q(`#fff`),(r,i)=>{t.position.set(e.x,e.y,0);let s=e.dead;a.visible=!s||(e.dieT=(e.dieT??2.6)-i)>0,s||(e.dieT=2.6);let m=e.mode===`slam`&&e.k,h=e.phase||0;a.rotation.z=s?Math.sin(r*50)*.15:m?Math.sin(r*30)*.04:Math.sin(r*1.7)*.06,a.position.x=e.flash>0?(Math.random()-.5)*.3:0;let g=e.mode===`slam`&&e.mt<.75;a.position.y=g?Math.sin(r*45)*.08+.2:0,a.scale.setScalar(e.on||s?1:.96);let _=e.flash>0?`#ffffff`:m?`#6dffb0`:[`#ffb23c`,`#ff7a2a`,`#ff2a1a`][h];if(o.forEach(t=>{t.r.rotation.z+=i*t.s*(m?1:3+h*4),t.p.material.color.set(e.on||s?_:`#3a0f0a`),t.l.material.color.set(_),t.l.material.opacity=e.on||s?.8:0;let r=n.p.x-e.x,a=n.p.y-e.y,o=Math.hypot(r,a)||1;t.p.position.x=t.s*.95+r/o*.2,t.p.position.y=.78+a/o*.16}),c.forEach((e,t)=>e.rotation.z=Math.sin(r*2.4+t)*.3),l.visible=!!e.beam,e.beam){let t=e.beam.k;u.visible=!!t,u.scale.x=.8+Math.random()*.4,d.material.opacity=t?1:.25,d.scale.x=t?1:.4}f.forEach((t,n)=>{let r=e.waves?.[n];t.visible=!!r,r&&(t.position.set(r.x-e.x,e.room.y+3-e.y,0),t.scale.y=.8+Math.random()*.5)});let v=(e.bombs||[]).filter(e=>!e.dead);p.forEach((t,n)=>{let i=v[n];t.visible=!!i,i&&(t.position.set(i.x-e.x,i.y-e.y,0),t.rotation.z=i.ref?r*20:0,t.scale.setScalar(1+.12*Math.max(0,Math.sin(i.fuse*20))))})}},ib=({e,g:t,sim:n})=>{let r=$();r.box(0,.1,0,1,.22,.8,`#8b8f94`,.05).box(0,.56,0,.9,.62,.5,`#e9e2d4`,.1).box(0,.56,.26,.72,.4,.03,`#1c1012`,.03).box(0,.93,0,.5,.14,.3,`#ff7a1c`,.04);let i=$();i.box(-.17,.58,.29,.18,.05,.02,`#ffc04a`,0).box(.17,.58,.29,.18,.05,.02,`#ffc04a`,0).box(0,.45,.29,.3,.04,.02,`#ffc04a`,0);let a=a8(Q(r,u6.metal),Q(i,u6.glow,!1)),o=new xg(new f_(new nm(1,1,.7)),new lg({color:`#ffc04a`,transparent:!0}));return t.add(a,o),n=>{t.visible=!e.dead,t.position.set(e.x+.5,e.y,0);let r=e.ph??1;a.scale.set(r<.12?.2+r*6.6:1,r<.12?1.5-r*4:r>.88?1-(r-.88)*5:1,1),a.position.x=r>.7?Math.sin(n*70)*.04:0;let i=e.k?e.x0:e.room.x+(e.x2??0),s=e.k?e.y0:e.room.y+(e.y2??0);o.visible=e.x2!==void 0,o.position.set(i-e.x,s-e.y+.5,0),o.material.opacity=.15+r*.85,o.scale.setScalar(1.35-r*.35)}},ab=({e,g:t,sim:n})=>{let r=$(),i=$();r.box(0,.34,0,1.05,.34,.5,`#3c3538`,.1).box(-.4,-.08,0,.28,.72,.5,`#b32c22`,.06).box(.4,-.08,0,.28,.72,.5,`#b32c22`,.06).box(-.4,-.46,0,.3,.16,.52,`#d8cdb8`,.03).box(.4,-.46,0,.3,.16,.52,`#d8cdb8`,.03);for(let e=0;e<4;e++)i.ring(-.4,.12-e*.11,0,.22,.045,`y`,`#e08a3c`,12,5).ring(.4,.12-e*.11,0,.22,.045,`y`,`#e08a3c`,12,5);let a=$();a.box(-.15,.36,.26,.16,.1,.03,`#ffb23c`,.01).box(.15,.36,.26,.16,.1,.03,`#ffb23c`,.01);let o=a8(Q(r),Q(i,u6.metal),Q(a,u6.glow,!1)),s=[0,1,2].map(()=>new Y(new h_(.94,1,56),u8(`#ff7a2c`,.3)));return t.add(o,...s),r=>{t.visible=!e.dead,t.position.set(e.x+e.w/2,e.y+e.h/2,0);let i=n.p;o.rotation.z=Math.atan2(i.y+.6-e.y-.6,i.x-e.x-.6)+Math.PI/2;let a=e.pull||0;o.scale.setScalar(1+Math.sin(r*30)*.03*(a>0)),s.forEach((e,t)=>{let n=1-(r*.8+t/3)%1;e.scale.setScalar(.6+n*5.9),e.material.opacity=(1-n)*(.16+a*.7)})}},ob={glowLip:!0,decals:[`stripes`,`type4`,`knobs`,`bigvu`,`vu`],build:e=>{let{R:t,G:n,W:r,T:i,X0:a,X1:o,Y0:s,Y1:c,r:l,lit:u,met:d,glo:f,anim:p,runs:m}=e;for(let e=s;e<c;e++)m(a,o,t=>r.at(t,e)===i.SPIKE_U,(n,r)=>{f.box((n+r)/2,e+.1,-1.4,r-n,.22,6,`#ff4a0c`,0);for(let i=0;i<(r-n)*1.5;i++)f.box(n+.3+t()*(r-n-.6),e+.22,-3.8+t()*4,.3+t()*.8,.05,.2+t()*.3,`#ffc04a`,0)});C6(e,3.6,(n,r)=>{let i=0;for(;i<12&&!e.S(Math.floor(n+1.6),r+i)&&r+i<c;)i++;if((i-=.4)<4)return 1;d.cyl(n+1.6,r+i/2,-3.3,.5,i,`y`,`#3a3032`,14);for(let e=.7;e<i-.5;e+=.62){let a=e/i<.45;(a?f:d).ring(n+1.6,r+e,-3.3,.82,.2,`y`,a?[`#ff5a1c`,`#ff7a2c`,`#c9320c`][t()*3|0]:`#8a4a30`,18,6)}return d.box(n+1.6,r+.3,-3.3,2.6,.6,1.8,`#2b2326`,.06),3.6+t()*2.4});for(let n=0;n<l.W/5;n++){let n=a+2+t()*(l.W-4),r=2+t()*5,i=c-3;if(!e.S(Math.floor(n),Math.floor(i-1))){for(let t=0;t<r/.42&&(i-=.42,!e.S(Math.floor(n),Math.floor(i)));t++)d.ring(n,i,-2.4,.16,.05,t%2?`x`:`z`,`#6d5f5c`,8,5);d.box(n,i-.35,-2.4,.5,.4,.4,`#4b4346`,.05)}}for(let e=0;e<5;e++){let t=s+l.H*.38+e*.5;u.box(a+l.W/2,t,-4.45,l.W-2,.14,.2,e%2?`#3a2422`:`#251c1f`,.02)}}},sb=({e,g:t,sim:n})=>{let r=$(),i=$();r.box(-.05,.68,0,1,.8,.7,`#5d6d70`,.1).box(-.05,1.16,0,.7,.12,.14,`#8d8073`,.04).box(-.05,.2,0,.9,.2,.6,`#241816`,.05),i.box(.56,.62,0,.2,1.1,.95,`#c9c2b8`,.06);for(let e=0;e<3;e++)i.box(.67,.3+e*.32,0,.04,.12,.8,e===1?`#e2622b`:`#5d6d70`,.01);let a=$();a.cyl(-.25,.72,.36,.17,.04,`z`,`#ff5a3c`,14).cyl(.18,.72,.36,.17,.04,`z`,`#ff5a3c`,14);let o=Q(a,u6.glow,!1),s=$();s.ring(-.25,.72,.36,.21,.04,`z`,`#1c1210`).ring(.18,.72,.36,.21,.04,`z`,`#1c1210`);let c=a8(Q(r),Q(i,u6.metal),o,Q(s));return t.add(c),n=>{t.visible=!e.dead,t.position.set(e.x+e.w/2,e.y,0),c.scale.x=e.dir>0?1:-1,c.rotation.z=e.rush===1?Math.sin(n*60)*.05+e.dir*.12:e.rush===2?-e.dir*.14:0,c.position.y=e.rush===2?Math.abs(Math.sin(n*22))*.07:Math.abs(Math.sin(n*5))*.03,o.visible=e.rush!==1||Math.sin(n*40)>0}},cb=({e,g:t,sim:n})=>{let r=$();r.box(0,.47,0,.82,.56,.5,`#e9ac38`,.08).box(0,.47,.25,.6,.36,.04,`#2a1a17`,.03).box(.3,.82,0,.06,.2,.06,`#8d8073`,.01).ball(.3,.95,0,.08,.08,.08,`#ff5a3c`,8).box(0,.7,.27,.66,.06,.03,`#e2622b`,.01);let i=$();i.ball(.12,.48,.27,.13,.13,.08,`#ff5a3c`,10);let a=[-.27,.27].map(e=>{let t=l8(.21,`#efe0c0`,`#3a2620`);return t.position.set(e,.2,.24),t}),o=a8(Q(r),Q(i,u6.glow,!1));return t.add(o,...a),n=>{t.visible=!e.dead,t.position.set(e.x+e.w/2,e.y,0),o.position.y=Math.abs(Math.sin(n*9))*.04,o.rotation.y=e.dir>0?.5:-.5+Math.PI*0,o.scale.x=e.dir>0?1:-1,a.forEach(t=>t.rotation.z=-e.x*4)}},lb={band:!0,decals:[`cargo`,`label`,`stripes`,`warn`,`arrow`,`type1`,`cargo`,`lamp`],build:e=>{let{R:t,X0:n,X1:r,Y1:i,r:a,lit:o,met:s,dec:c,dq:l,col:u,P:d}=e;C6(e,5,(n,r,i)=>{if(t()<.25||i<5.4)return o.box(n+.8,r+.5,-3,1.4,1,1.2,`#b98a4e`,.06),o.box(n+.8,r+.5,-2.38,1.44,.16,.04,`#5a3828`,.01),t()<.6&&o.box(n+.9,r+1.35,-3.1,1,.7,1,`#cbb48a`,.05),1.6;let a=1+(t()*2.4|0),s=[`#c9502a`,`#d99a2e`,`#1f8a83`,`#8c3a2b`,`#b7a27a`];for(let i=0;i<a;i++){let a=(t()-.5)*.8,d=s[t()*5|0],f=r+i*2.35;if(e.S(Math.floor(n+2),Math.floor(f+2.5)))break;o.box(n+2.4+a,f+1.15,-3.2,4.7,2.3,1.9,d,.08);for(let e=0;e<9;e++)o.box(n+.4+a+e*.5,f+1.15,-2.23,.2,1.9,.08,u(d,`#1c0f0a`,.22),.02);t()<.55&&l(c,`cargo`,n+1.4+a,f+.5,-2.17,2,1.35)}return 5});let f=i-3.45;o.box(n+a.W/2,f,-2.6,a.W-2,.36,.5,`#d99a2e`,.04),o.box(n+a.W/2,f-.28,-2.6,a.W-2,.12,.7,`#5a3828`,.02);for(let i=n+6+t()*3;i<r-5;i+=9+t()*5){let n=1.6+t()*2,r=f-.4-n;e.S(Math.floor(i),Math.floor(r-1.8))||e.S(Math.floor(i),Math.floor(r))||(o.box(i,f-.3,-2.6,1.5,.5,1,`#3a2620`,.06),s.cyl(i,f-.4-n/2,-2.6,.05,n,`y`,`#8d8073`,6),o.box(i,r-.1,-2.6,.5,.4,.4,`#e2622b`,.05),t()<.65&&(o.box(i,r-1.1,-2.6,1.9,1.35,1.2,[`#e6d6b2`,`#1f8a83`,`#c9502a`][t()*3|0],.08),l(c,`cassette`,i-.8,r-1.65,-1.97,1.6,1.07),x6(o,i-.8,r-.45,i,r,-2.2,.04,`#2a1a17`),x6(o,i+.8,r-.45,i,r,-2.2,.04,`#2a1a17`)))}}},ub={decals:[`reel`,`type3`,`tapes`,`reel`,`arrow`],build:e=>{let{R:t,G:n,X0:r,Y0:i,r:a,lit:o,met:s,glo:c,anim:l}=e,u=(e,t,r,i)=>{let a=l8(r,`#efe0c0`,`#6b3018`);a.position.set(e,t,-3.7),a.scale.z=4,n.add(a),l.push([a,i]),o.ring(e,t,-4,r*1.06,.22,`z`,`#f0c63a`,40,6)};for(let e=0;e*9.6+5<a.H-2;e++){let t=i+5.6+e*9.6;u(r+9.2,t,4.3,.22),u(r+20.8,t+4,4.3,-.22);for(let[e,n]of[[4.75,0],[25.25,0]])o.box(r+e+n,t+2,-3.5,.12,9.6,.7,`#7a3a1c`,.01);x6(o,r+11,t+4.1,r+18.6,t+7.7,-3.55,.3,`#7a3a1c`),x6(o,r+18.6,t+.1,r+11.6,t-3.4,-3.58,.3,`#8c4522`)}for(let e=i+3;e<i+a.H-3;e+=3)for(let t of[1.6,28.4])s.cyl(r+t,e,-3.2,.35,.5,`z`,`#d8cdb8`,14),c.box(r+t,e+1.5,-4.2,.4,.1,.05,`#ffe169`,0)}},db=({e,g:t,sim:n})=>{let r=$(),i=$();r.box(0,.32,0,.94,.46,.66,`#b8322a`,.09).box(0,.3,.33,.7,.22,.04,`#1c1210`,.03);for(let e=0;e<4;e++)for(let t of[-.18,.18])i.cyl(-.33+e*.22,.74,t,.09,.42,`y`,`#e6ded0`,7,0);let a=$();a.box(-.16,.31,.36,.16,.08,.02,`#ffd24a`,0).box(.16,.31,.36,.16,.08,.02,`#ffd24a`,0);let o=[-.3,.3].map(e=>{let t=l8(.16,`#cbb68f`,`#2a1a17`);return t.position.set(e,.15,.36),t}),s=a8(Q(r),Q(i,u6.metal),Q(a,u6.glow,!1));return t.add(s,...o),n=>{t.visible=!e.dead,t.position.set(e.x+e.w/2,e.y,0),s.position.x=Math.sin(n*60)*.012,o.forEach(t=>t.rotation.z=-e.x*5)}},fb=({e,g:t,sim:n})=>{let r=$();r.box(0,0,0,.74,.46,.2,`#26363a`,.05).box(0,.02,.1,.62,.26,.03,`#fff4da`,.02).box(0,.08,.115,.62,.07,.02,`#e2622b`,.01);let i=$();for(let e of[-.15,.15])i.cyl(e,-.02,.13,.075,.03,`z`,`#ff5a3c`,10);let a=[-1,1].map(e=>{let t=$();for(let n=0;n<4;n++)t.quad([0,-.12+n*.02,-.05],[e*(.75-n*.08),.1+n*.13,-.05],[e*(.75-n*.08),.2+n*.13,-.05],[0,0+n*.02,-.05],n%2?`#8c3a1c`:`#5b2511`);let n=new Y(t.geo(),new __({vertexColors:!0,side:2,roughness:.25,metalness:.4,emissive:`#2a0d04`}));return n.position.x=e*.32,n}),o=a8(Q(r),Q(i,u6.glow,!1),...a);return t.add(o),n=>{t.visible=!e.dead,t.position.set(e.x+e.w/2,e.y+e.h/2,0),a.forEach((t,r)=>{let i=Math.sin(n*(e.st===2?40:24))*.8;t.rotation.z=(r?1:-1)*i}),o.rotation.y=e.dir*.4,o.rotation.z=e.st===1?Math.sin(n*50)*.12:e.st===2?-e.vx*.04:0}},pb=({e,g:t,sim:n})=>{let r=$();r.box(0,.1,0,.9,.2,.8,`#2a1a17`,.05).cyl(0,.3,0,.1,.3,`y`,`#8d8073`,10),t.add(Q(r));let i=$();i.cyl(.05,0,0,.16,.5,`x`,`#7a4a86`,16,.42).cyl(-.3,0,0,.18,.3,`x`,`#2a1a17`,14).ring(.31,0,0,.42,.05,`x`,`#e7ab3c`,20,6);let a=$();a.ball(.2,0,0,.12,.16,.16,`#ff8adf`,10);let o=Q(a,u6.glow,!1),s=a8(Q(i),o);return s.position.y=.62,t.add(s),r=>{t.visible=!e.dead,t.position.set(e.x+.45,e.y,0);let i=n.p,a=Math.atan2(i.y-e.y,i.x-e.x-.45);s.rotation.set(0,0,0),s.rotation.z=a;let c=e.t>1.4?1+(e.t-1.4)*.5:1;s.scale.setScalar(c),o.scale.setScalar(e.t>1.4?1.6:1)}},mb={chrome:!0,glowLip:!0,decals:[`rack`,`zero`,`ports`,`type2`,`wave`,`bars`],build:e=>{let{R:t,X0:n,X1:r,Y1:i,Y0:a,r:o,lit:s,met:c,glo:l,dec:u,dq:d}=e;for(let[n,r,a]of e.floors)for(let o=n+.3;o<r-2;o+=2.35){if(!e.clear(o,a,2))continue;let n=0;for(;n<11&&!e.S(Math.floor(o+1),a+n)&&!e.S(Math.floor(o),a+n)&&a+n<i-1;)n++;if(!((n=Math.min(n-.6,9.4))<3)){c.box(o+1,a+n/2,-3.7,2.1,n,1.4,`#8fb4bd`,.06);for(let e=0;e*2+2.2<n;e++)d(u,`rack`,o+.1,a+.2+e*2,-2.98,1.8,1.9);l.box(o+2.13,a+n/2,-3.05,.07,n-.3,.07,`#35e6ff`,0),t()<.35&&(s.box(o+1,a+2.6,-2.9,1.9,.8,.12,`#04141a`,.04),d(u,`zero`,o+.12,a+2.3,-2.82,1.76,.6))}}for(let t=n+3;t<r-3;t+=5.5){let n=i-3.15;e.S(Math.floor(t),Math.floor(n))||(c.box(t+1.4,n,-1.6,3.2,.16,.6,`#cfe6ea`,.04),l.box(t+1.4,n-.1,-1.6,2.9,.06,.3,`#dffbff`,0))}for(let e=0;e<o.W/5;e++)S6(s,n+2+t()*(o.W-7),i-3.1,3+t()*2,.8+t(),-2.5,[`#0b5a6a`,`#0f2a35`,`#35c9dd`][e%3],.06)}},hb=({e,g:t})=>{let n=l8(.62,`#d9e6c4`,`#5a3a1c`),r=$();for(let e=0;e<10;e++){let t=e/10*6.283;r.box(Math.cos(t)*.62,Math.sin(t)*.62,0,.16,.16,.16,`#c9502a`,.03)}let i=$();i.cyl(0,0,.13,.17,.05,`z`,`#ff5a3c`,14);let a=a8(n,Q(r)),o=Q(i,u6.glow,!1),s=[-.13,0,.13].map((e,t)=>{let n=new Y(new m_(.11,1,1,8),new __({color:[`#6b3018`,`#8c4522`,`#5b2511`][t],roughness:.25,metalness:.4,side:2,emissive:`#2a0d04`}));return n.userData.x=e,n}),c=a8(...s);return t.add(a,o,c),n=>{t.visible=!e.dead;let r=e.len??4.2,i=e.a??0;t.position.set(e.x+e.w/2,e.y+e.h/2,0),a.rotation.z=n*3,c.rotation.z=i,s.forEach((e,t)=>{e.position.set(e.userData.x+Math.sin(n*6+t*2)*.03,r/2,-.05+t*.03),e.scale.y=r,e.rotation.y=Math.sin(n*2+t)*.5})}},gb=({e,g:t})=>{let n=$();n.box(0,.26,0,1.24,.52,1,`#4b5a49`,.08).cyl(0,.26,.5,.2,.06,`z`,`#1b241a`,18).cyl(0,.26,.54,.09,.05,`z`,`#a8e05a`,12);for(let[e,t]of[[-.45,.5],[.42,.46],[-.5,.18]])n.ball(e,t,.42,.12,.08,.1,`#cfe39a`,8);let r=$();r.cyl(0,.12,0,.17,.3,`y`,`#e9efd0`,12).ball(0,.36,0,.62,.34,.58,`#d8713c`,20);let i=$();for(let[e,t,n]of[[-.3,.52,.11],[.1,.6,.13],[.38,.44,.09],[-.05,.38,.08]])i.ball(e,t,.42,n,n*.8,.09,`#fff3c0`,10);let a=a8(Q(r),Q(i,u6.glow,!1));a.position.y=.48,t.add(Q(n),a);let o=new xm,s=Array.from({length:9},(e,t)=>{let n=f8(t%3?`#b6e06a`:`#f2f7b8`,1,.5);return n.userData.a=t/9*6.283,o.add(n),n});return t.add(o),n=>{let r=e.cl;t.visible=!e.dead,t.position.set(e.x+e.w/2,e.y,0);let i=e.st===1?Math.min(1,e.t/.6):Math.max(0,1-e.t*5)*(e.t<.2&&r?1:0);if(a.scale.set(1+i*.4,1+i*.5+Math.sin(n*2.2+e.x)*.03,1+i*.4),a.rotation.z=e.st===1?Math.sin(n*45)*.06:0,o.visible=!!r,!r)return;o.position.set(r.x-t.position.x,r.y-e.y,.3);let c=Math.min(1,(3-r.t)*1.6);s.forEach((e,t)=>{let i=e.userData.a+n*(t%2?.7:-.5),a=(r.r??.5)*(.35+t%3*.27);e.position.set(Math.cos(i)*a,Math.sin(i)*a*.85,t%3*.1),e.scale.setScalar((r.r??.5)*1.5),e.material.opacity=.42*c})}},_b=({e,g:t})=>{let n=new __({color:`#6b3414`,roughness:.12,metalness:.25,emissive:`#3a1606`,emissiveIntensity:.7}),r=new g_(1,18,14),i=[[0,.42,0,.56,.46,.5],[-.34,.3,.12,.3,.3,.32],[.36,.28,.1,.28,.27,.3],[.1,.72,0,.26,.3,.26]].map(([e,t,i,a,o,s])=>{let c=new Y(r,n);return c.position.set(e,t,i),c.scale.set(a,o,s),c}),a=$();a.box(-.12,.66,.26,.46,.3,.1,`#e8dcc0`,.03).box(-.12,.64,.32,.3,.12,.03,`#a8e05a`,.01);let o=$();for(let e of[-.17,.19])o.cyl(e,.38,.47,.085,.05,`z`,`#d8ff7a`,12);let s=a8(...i,Q(a),Q(o,u6.glow,!1)),c=new Y(new m_(.16,1),new __({color:`#7a3c18`,roughness:.2,metalness:.4,side:2,emissive:`#3a1606`}));t.add(s,c);let l=-1;return(n,r)=>{t.visible=!e.dead,l<0&&(l=e.y0+1),t.position.set(e.x+e.w/2,e.y,0);let i=e.st===3?Math.min(1,e.t*9):0,a=e.st===1?Math.sin(n*60)*.05:0,o=e.st===0?Math.sin(n*2+e.x)*.06:0,u=e.st===2?1.35:1-i*.45+o;s.scale.set(e.st===2?.8:1+i*.55-o,u,1+i*.3),s.position.x=a,c.visible=e.st!==3||e.t>1.3;let d=Math.max(.1,l-e.y-.7);c.scale.set(1-Math.min(.6,d*.05),d,1),c.position.set(a,.7+d/2,-.05)}},vb={dock:lb,server:mb,hub:ub,wet:{water:!0,decals:[`tapes`,`label`,`reel`,`cassette`,`type4`,`warn`],build:e=>{let{R:t,X0:n,X1:r,Y0:i,Y1:a,r:o,lit:s,met:c,glo:l,dec:u,dq:d,S:f,runs:p,col:m}=e;C6(e,4,(e,n,r)=>{let i=0;for(;i<8&&!f(Math.floor(e+1),n+i)&&!f(Math.floor(e+3),n+i)&&n+i<a-3;)i++;if(r<4.4||i<4||t()<.22)return s.cyl(e+.6,n+.35,-2.4,.38,.7,`y`,`#6d7f7c`,14),s.cyl(e+.6,n+.68,-2.4,.33,.06,`y`,`#9be0c8`,14),h(e+1.5,n,-2.2,.8+t()*.5),1.8;let o=Math.min(4,Math.floor((i-.6)/1.75)),c=o*1.75+.3,l=(t()-.5)*.16;for(let t of[.1,3.9])s.box(e+t+l,n+c/2,-3.5,.22,c,1.3,`#5d4a33`,.04);for(let r=0;r<=o;r++){let i=n+.12+r*1.75;if(s.box(e+2+l,i,-3.5,4,.18,1.4,`#75603f`,.03),r===o)break;for(let n=0;n<9;n++){if(t()<.18)continue;let r=[`#b9a884`,`#7d9a80`,`#a8603c`,`#d3c79d`,`#5f7f86`][t()*5|0],a=1+t()*.3,o=e+.42+n*.39+l;s.box(o,i+.09+a/2,-3.35,.33,a,.95,m(r,`#26331f`,t()*.45),.03),s.box(o,i+.35,-2.86,.24,.2,.02,`#efe6c4`,0)}t()<.5&&S6(s,e+.6+t()*1.4,i+.1,.9+t(),.8+t()*.8,-2.75,`#5b2d18`,.05)}return t()<.6&&h(e+.8+t()*2.4,n+c-.05,-3.2,.6+t()*.4),4.2});function h(e,t,n,r){for(let[i,a]of[[0,1],[.42,.62],[-.36,.5]])s.cyl(e+i*r,t+.25*a*r,n,.07*r,.5*a*r,`y`,`#e6ecd0`,8),s.ball(e+i*r,t+.5*a*r,n,.32*a*r,.2*a*r,.32*a*r,`#d8713c`,12),l.ball(e+i*r,t+.44*a*r,n+.18*a*r,.06*r,.05*r,.05,`#d8ff7a`,6)}for(let e=i+4;e<a;e++)p(n,r,t=>f(t,e)&&!f(t,e-1)&&!f(t,e-2)&&!f(t,e-3),(n,r)=>{for(let i=n+.4+t();i<r-.3;i+=.7+t()*1.9){let n=.6+t()*t()*4.2,r=-3.8+t()*2.4,a=[`#4a2412`,`#6b3018`,`#3c2416`,`#7a4a22`][t()*4|0],o=i,c=e;for(let t=1;t<=6;t++){let l=i+Math.sin(t*.9+i)*.12*t*.4,u=e-n*t/6;x6(s,o,c,l,u,r,.055,a),o=l,c=u}t()<.16&&(s.box(o,c-.25,r,.62,.42,.12,`#cfc49c`,.03),s.box(o,c-.25,r+.07,.4,.16,.02,`#4f7a4a`,0))}});let g=a-3.7;for(let e=n+1;e<r-1;e+=4)f(Math.floor(e+2),Math.floor(g))||(c.cyl(e+2,g,-3.4,.24,4,`x`,`#8a6a3c`,12),c.cyl(e+.05,g,-3.4,.32,.3,`x`,`#b98a4e`,12),t()<.4&&c.cyl(e+2.6,g-1,-3.4,.13,2,`y`,`#6f8f7a`,10),t()<.35&&d(u,`warn`,e+1.2,g+.4,-3.1,.6,.6));for(let[r,a,c,l]of o.windows){for(let t=0;t<c;t+=1.5)s.box(n+r+t,i+a+l/2,e.WALL-.1,.07,l,.1,`#7f9a72`,0);for(let t=1.5;t<l;t+=1.5)s.box(n+r+c/2,i+a+t,e.WALL-.1,c,.07,.1,`#7f9a72`,0);for(let o=0;o<4;o++){let o=n+r+t()*(c-1);s.ball(o,i+a+.3,e.WALL+.5,.7+t()*.5,.5+t()*.5,.3,`#4f7a3c`,8)}}}},anechoic:v6,antenna:nb,core:ob},yb={walker:cb,dropout:sb,feedback:db,flutter:fb,hiss:pb,hum:ab,click:ib,crosstalk:y6,preecho:b6,shed:_b,puff:gb,chewed:hb,boss:rb},bb=1.5,xb=-4.6,Sb=e=>e===_.SOLID||e===_.CONV_L||e===_.CONV_R,Cb,wb;function Tb(){Cb=g6(),wb={panel:new __({map:m6(),vertexColors:!0,roughness:.72,metalness:.03}),decal:new __({map:Cb.map,emissiveMap:Cb.emissiveMap,emissive:`#ffffff`,emissiveIntensity:1.5,roughness:.5}),chrome:new __({vertexColors:!0,roughness:.16,metalness:.8,envMapIntensity:2.6}),noise:new J({map:f6(d6(64,128,(e,t,n)=>{let r=s6(5);for(let i=0;i<n;i+=2)for(let n=0;n<t;n+=2){let t=r();e.fillStyle=`rgba(${200+t*55|0},${225+t*30|0},255,${t>.45?.25+t*.6:.08})`,e.fillRect(n,i,2,2)}}),{near:1,rep:1}),transparent:!0,depthWrite:!1,side:2,color:`#8fb4d8`,opacity:.8,blending:2}),fall:new J({map:f6(d6(64,256,(e,t,n)=>{let r=s6(9);e.fillStyle=`rgba(150,225,205,.4)`,e.fillRect(0,0,t,n);for(let i=0;i<70;i++)e.fillStyle=`rgba(235,255,248,${.2+r()*.6})`,e.fillRect(r()*t|0,r()*n|0,1+r()*3,20+r()*70)}),{rep:1}),transparent:!0,depthWrite:!1,side:2,opacity:.8}),water:new __({color:`#5fae92`,emissive:`#0f3a30`,transparent:!0,opacity:.8,roughness:.12,metalness:.35,side:2,map:f6(d6(256,64,(e,t,n)=>{let r=s6(3);e.fillStyle=`#8fc9b4`,e.fillRect(0,0,t,n);for(let i=0;i<60;i++)e.fillStyle=r()>.5?`rgba(240,255,250,.55)`:`rgba(20,70,60,.35)`,e.fillRect(r()*t,r()*n,20+r()*60,1+r()*2)}),{rep:1})}),conv:(()=>{let e=d6(128,32,e=>{e.fillStyle=`#2b2422`,e.fillRect(0,0,128,32),e.fillStyle=`#e7ab3c`;for(let t of[10,74])e.beginPath(),e.moveTo(t,4),e.lineTo(t+18,4),e.lineTo(t+34,16),e.lineTo(t+18,28),e.lineTo(t,28),e.lineTo(t+16,16),e.fill()}),t=()=>new __({map:f6(e,{rep:1}),roughness:.8});return{1:t(),"-1":t()}})()}}var Eb=(e,t,n,r,i,a,o)=>{let[s,c,l,u]=Cb.uv(t);e.quad([n,r,i],[n+a,r,i],[n+a,r+o,i],[n,r+o,i],`#ffffff`,[s,c,l,u])},e8={decals:[],build(){}},t8=e=>{let t=(e,t,n)=>`#`+new q(t).lerp(new q(e),n).getHexString();return{...e,wall:t(e.wall,`#a3a3a6`,.22),wall2:t(e.wall2,`#96969a`,.22),deep:`#1b1b1e`,lip:t(e.lip,`#d8d8da`,.5),lip2:`#4d4d52`,bg:`#3b3b40`,bg2:`#33333a`,acc2:`#bdbdc0`}},n8=(e,t)=>{let n=new Y(new m_(12,3),new J({transparent:!0,opacity:.55,depthWrite:!1,map:f6(d6(768,192,n=>{n.textAlign=`center`,n.fillStyle=t,n.font=`72px Galmuri11, sans-serif`,n.fillText(e.name,384,88),n.fillStyle=`#d8d8da`,n.font=`34px Galmuri11, sans-serif`,n.fillText(`회색 맵 · 지형만 있음`,384,150)}))}));return n.position.set(e.x+e.W/2,e.y+Math.min(e.H/2,10),-4.5),n};function r8(e,t,n){let r=ct[t.zone],i=t.gray?e8:vb[t.zone],a=new xm,o=t.gray?t8(r.palette):r.palette,s=s6(t.x*31+t.y*7+5),c=new l6,l=new l6,u=new l6,d=new l6,f=new l6,p=[0,1,2,3].map(()=>new l6),m=t.x,h=t.y,g=m+t.W,v=h+t.H,y=(t,n)=>Sb(e.at(t,n)),b=[],x=new Set,S=[],C=(t,n)=>n*e.W+t;for(let e=h;e<v;e++)for(let t=m;t<g;t++)(t===m||t===g-1||e===h||e===v-1)&&y(t,e)&&(x.add(C(t,e)),S.push([t,e]));for(;S.length;){let[e,t]=S.pop();for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let i=e+n,a=t+r;i>=m&&i<g&&a>=h&&a<v&&y(i,a)&&!x.has(C(i,a))&&(x.add(C(i,a)),S.push([i,a]))}}let w=(e,t)=>x.has(C(e,t))?xb:-1.4,T=(e,t)=>{for(let n=1;n<4;n++)for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)if(Math.max(Math.abs(i),Math.abs(r))===n&&!y(e+i,t+r)&&e+i>0&&t+r>0)return n;return 4},E=(e,t,n)=>`#`+new q(e).lerp(new q(t),n).getHexString(),D=()=>{let e=s()*64|0,t=e%8/8,n=1-(e>>3)/8,r=.003;return[t+r,n-1/8+r,t+1/8-r,n-r]},O=new Set;for(let t=h;t<v;t++)for(let n=m;n<g;n++){let r=e.at(n,t);if(Sb(r)){let e=[0,0,.42,.72,.86][T(n,t)],r=w(n,t),i=E(s()<.25?o.wall2:o.wall,o.deep,e);c.quad([n,t,bb],[n+1,t,bb],[n+1,t+1,bb],[n,t+1,bb],i,D());let a=E(o.wall2,o.deep,.25);y(n,t+1)||c.quad([n,t+1,bb],[n+1,t+1,bb],[n+1,t+1,r],[n,t+1,r],o.wall,D()),y(n,t-1)||c.quad([n,t,r],[n+1,t,r],[n+1,t,bb],[n,t,bb],a,D()),y(n+1,t)||c.quad([n+1,t,bb],[n+1,t,r],[n+1,t+1,r],[n+1,t+1,bb],a,D()),y(n-1,t)||c.quad([n,t,r],[n,t,bb],[n,t+1,bb],[n,t+1,r],a,D())}else if(!(r===_.SPIKE_U&&i.water)&&(r===_.SPIKE_U||r===_.SPIKE_D)){let e=r===_.SPIKE_U;for(let r=0;r<3;r++)for(let i of[-.7,.15,.95]){let a=n+.18+r*.32,c=.5+s()*.16;f.cyl(a,e?t+c/2:t+1-c/2,i,e?.12:0,c,`y`,o.spike||`#c9c2b8`,6,e?0:.12),l.cyl(a,e?t+.05:t+.95,i,.15,.1,`y`,o.lip,6)}}if(r===_.ONEWAY){f.box(n+.5,t+.88,0,.98,.2,2.3,`#8d8073`,.04);for(let e=0;e<4;e++)l.box(n+.14+e*.24,t+.97,0,.1,.06,2.1,o.lip2,.01);u.box(n+.5,t+.87,1.16,.5,.06,.03,o.acc,0)}}let k=(e,t,n,r)=>{let i=null;for(let a=e;a<=t;a++){let e=a<t&&n(a);e&&i===null&&(i=a),!e&&i!==null&&(r(i,a),i=null)}};for(let e=h;e<v;e++)k(m,g,t=>y(t,e)&&!y(t,e+1),(t,n)=>{(i.chrome?f:l).box((t+n)/2,e+.87,1.53,n-t+.06,.26,.22,o.lip,.05),(i.glowLip?u:l).box((t+n)/2,e+.69,1.52,n-t,.1,.14,o.acc2,.02),l.box((t+n)/2,e+.6,1.515,n-t,.06,.1,o.lip2,.02)}),k(m,g,t=>y(t,e)&&!y(t,e-1),(t,n)=>{l.box((t+n)/2,e+.1,1.52,n-t+.04,.22,.18,o.lip2,.05);for(let r=t+1;r<n-.5;r+=3)s()<.8&&u.box(r+.5,e-.01,1,.9,.05,.12,o.key,0)});for(let e=m;e<g;e++)for(let t of[1,-1])k(h,v,n=>y(e,n)&&!y(e+t,n),(n,r)=>l.box(e+(t>0?.95:.05),(n+r)/2,1.52,.16,r-n,.16,o.lip2,.04));for(let t=h;t<v;t++)for(let[n,r]of[[_.CONV_R,1],[_.CONV_L,-1]])k(m,g,r=>e.at(r,t)===n,(e,n)=>{let i=new l6;i.quad([e,t+1.03,1.35],[n,t+1.03,1.35],[n,t+1.03,-1.35],[e,t+1.03,-1.35],`#ffffff`,r>0?[0,0,(n-e)/3,1]:[(n-e)/3,0,0,1]);let o=Q(i,wb.conv[r]);o.castShadow=!1,a.add(o);for(let r of[e+.1,n-.1])f.cyl(r,t+.85,0,.2,3.1,`z`,`#8d8073`,12)});if(i.water){let t=new l6,n=1.15;for(let r=h;r<v;r++)k(m,g,t=>e.at(t,r)===_.SPIKE_U,(e,i)=>{let a=(i-e)/6;t.quad([e,r+n,1.35],[i,r+n,1.35],[i,r+n,xb],[e,r+n,xb],`#ffffff`,[0,0,a,2]),t.quad([e,r,1.36],[i,r,1.36],[i,r+n,1.36],[e,r+n,1.36],`#5a9a86`,[0,0,a,.5]),u.box((e+i)/2,r+n,1.38,i-e,.05,.03,`#d8fff0`,0)});if(!t.empty){let e=Q(t,wb.water,!1);e.renderOrder=4,a.add(e)}}let A=new l6;for(let t=m;t<g;t++)k(h,v,n=>e.at(t,n)===_.NOISE,(e,n)=>{for(let r of[-1,1])A.quad([t+.02,e,r],[t+.98,e,r],[t+.98,n,r],[t+.02,n,r],`#fff`,[s(),s(),s()+.5,s()+(n-e)/6]);for(let r of[e+.06,n-.06])l.box(t+.5,r,0,1.04,.16,3.2,o.lip2,.04),u.box(t+.5,r,1.62,.7,.08,.04,`#bfe6ff`,0)});if(!A.empty){let e=Q(A,wb.noise,!1);e.renderOrder=5,a.add(e)}let ee=(e,n,r)=>{for(let i=0;i<14;i++){let i=m+(s()*(t.W-n)|0),a=h+(s()*(t.H-r)|0),c=!0;for(let e=0;e<r&&c;e++)for(let t=0;t<n&&c;t++)y(i+t,a+e)&&!O.has(C(i+t,a+e))&&y(i+t,a+e+1)||(c=!1);if(c){for(let e=0;e<r;e++)for(let t=0;t<n;t++)O.add(C(i+t,a+e));Eb(d,e,i+.06,a+.06,1.53,n-.12,r-.12),l.box(i+n/2,a+r/2,bb,n-.02,r-.02,.04,o.lip2,.01);return}}},j={slot:[3,2],keys:[3,1],ports:[2,2],reel:[2,2],bars:[2,2],tapes:[3,2],wave:[2,2],zero:[3,1],rack:[2,2],cargo:[3,2],bigvu:[4,2],lamp:[1,1],warn:[1,1],type1:[3,1],type2:[3,1],type3:[3,1],type4:[3,1],type5:[3,1]};for(let e=0;i.decals.length&&e<t.W*t.H/40;e++){let e=i.decals[s()*i.decals.length|0];ee(e,...j[e]||[2,1])}let M=(e,n)=>t.windows.some(([t,r,i,a])=>e>=m+t&&e<m+t+i&&n>=h+r&&n<h+r+a);if(!i.open)for(let e=h;e<v;e++)for(let n=m;n<g;n++){if(M(n,e)||x.has(C(n,e))&&T(n,e)>1)continue;let r=(e-h)/t.H;c.quad([n,e,xb],[n+1,e,xb],[n+1,e+1,xb],[n,e+1,xb],E(o.bg,o.bg2,s()*.5+.5*(1-r)),D())}for(let[e,n,r,i]of t.windows){let t=m+e,a=h+n;for(let[e,n,s,c]of[[t+r/2,a,r+.6,.5],[t+r/2,a+i,r+.6,.5],[t,a+i/2,.5,i],[t+r,a+i/2,.5,i]])l.box(e,n,-4.449999999999999,s,c,.7,o.lip2,.1);for(let e=3;e<r;e+=3)l.box(t+e,a+i/2,xb,.22,i,.3,o.lip2,.05);u.box(t+r/2,a+.3,-4.25,r*.8,.05,.05,o.acc,0)}if(i.band)for(let[e,n,r]of[[0,o.lip,.5],[-.55,o.acc2,.26],[-.88,`#e8dcc0`,.14]])for(let i=m+1;i<g-1;i++){let a=h+t.H*.42+e;!M(i,a|0)&&!x.has(C(i,a|0))&&c.quad([i,a,-4.58],[i+1,a,-4.58],[i+1,a+r,-4.58],[i,a+r,-4.58],E(n,o.bg2,.25),D())}t.gray&&a.add(n8(t,o.lip));let te=[];for(let e=h+1;e<v-5;e++)k(m,g,t=>y(t,e)&&x.has(C(t,e))&&!y(t,e+1)&&!y(t,e+2)&&!y(t,e+3)&&!y(t,e+4),(t,n)=>{n-t>3&&te.push([t,n,e+1])});let ne=t.ents.filter(e=>e.type===`deck`||e.type===`ability`);i.build({G:a,W:e,r:t,P:o,R:s,X0:m,Y0:h,X1:g,Y1:v,S:y,T:_,win:M,mass:(e,t)=>x.has(C(e,t)),runs:k,floors:te,clear:(e,t,n)=>!ne.some(r=>r.type===`deck`?Math.abs(r.y-t)<1&&e+n>r.x-1.2&&e<r.x+3.4:e+n>r.x-.8&&e<r.x+1.8),lit:l,glo:u,met:f,dec:d,scrQ:(e,t,n,r,i)=>p[s()*4|0].quad([e,t,n],[e+r,t,n],[e+r,t+i,n],[e,t+i,n],`#fff`,[0,0,1,1]),dq:Eb,anim:b,col:E,WALL:xb,FZ:bb});for(let[e,t,n]of[[c,wb.panel,1],[l,u6.lit,1],[f,i.chrome?wb.chrome:u6.metal,1],[u,u6.glow,0],[d,wb.decal,1]])if(!e.empty){let r=Q(e,t,!!n);t===wb.decal&&(r.castShadow=!1),a.add(r)}return p.forEach((e,t)=>{if(!e.empty){let r=Q(e,n.S[t].m,!1);a.add(r)}}),a.userData={anim:b,room:t},a.traverse(e=>{e.matrixAutoUpdate=b.some(t=>t[0]===e),e.updateMatrix()}),a}function i8(){let e=new xm,t=s6(44),n=new Float32Array(2700);for(let e=0;e<900;e++)n[e*3]=(t()-.5)*150,n[e*3+1]=(t()-.5)*90,n[e*3+2]=-t()*12;let r=new hp;r.setAttribute(`position`,new ip(n,3)),e.add(new e_(r,new Sg({color:`#ffe9c9`,size:.22,fog:!1})));let i=f6(d6(512,512,e=>{let n=[`#e2622b`,`#e7ab3c`,`#efe0c0`,`#c9502a`,`#8c3a2b`,`#e7ab3c`,`#2a9d95`,`#efe0c0`,`#e2622b`];for(let t=0;t<512;t+=2)e.fillStyle=n[Math.floor(t/512*9+Math.sin(t*.09)*.35+.4)%9],e.fillRect(0,t,512,2);e.fillStyle=`rgba(40,16,10,.14)`;for(let n=0;n<300;n++)e.fillRect(t()*512,t()*512,40+t()*160,2)})),a=new Y(new g_(11,48,32),new v_({map:i,fog:!1}));a.position.set(9,3,-16),a.rotation.z=.35,e.add(a);let o=new Y(new h_(14,20,80,1),new J({color:`#e7ab3c`,transparent:!0,opacity:.38,side:2,fog:!1}));return o.position.copy(a.position),o.rotation.set(1.25,.3,.1),e.add(o),e.userData.planet=a,e}var $=()=>new l6,a8=(...e)=>{let t=new xm;return e.forEach(e=>t.add(e)),t},o8=(e,t,n,r=0,i=0,a=0)=>{let o=$(),[s,c,l,u]=Cb.uv(e);o.quad([r-t/2,i-n/2,a],[r+t/2,i-n/2,a],[r+t/2,i+n/2,a],[r-t/2,i+n/2,a],`#fff`,[s,c,l,u]);let d=Q(o,wb.decal);return d.castShadow=!1,d};function s8(e,t,n=0,r=`#efe0c0`,i=`#5b2d1c`,a=.1){e.cyl(0,0,n,t*.82,a*.7,`z`,i,20),e.ring(0,0,n,t*.92,t*.09,`z`,r,20,6),e.cyl(0,0,n,t*.32,a*1.2,`z`,r,12);for(let i=0;i<3;i++){let o=i*2.094+.4,s=Math.cos(o),c=Math.sin(o),l=-c*t*.1,u=s*t*.1,d=n+a*.5;e.quad([s*t*.2+l,c*t*.2+u,d],[s*t*.2-l,c*t*.2-u,d],[s*t*.92-l,c*t*.92-u,d],[s*t*.92+l,c*t*.92+u,d],r)}return e.cyl(0,0,n+.02,t*.12,a*1.3,`z`,`#1c1210`,8),e}var c8={};function l8(e,t,n){let r=e+(t||``);c8[r]??=s8($(),e,0,t,n).geo();let i=new Y(c8[r],u6.lit);return i.castShadow=!0,i}var u8=(e,t=1)=>new J({color:e,transparent:!0,opacity:t,blending:2,depthWrite:!1,side:2}),d8;function f8(e,t,n=.7){d8??=f6(d6(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.3,`rgba(255,255,255,.35)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}));let r=new gh(new nh({map:d8,color:e,transparent:!0,opacity:n,blending:2,depthWrite:!1}));return r.scale.set(t,t,1),r}var p8={},m8=(e,t)=>(p8[e]??=t(),p8[e].clone()),h8=(e,t=`#ffb23c`,n=`#170c04`,r=!1)=>f6(d6(320,200,(i,a,o)=>{i.fillStyle=n,i.fillRect(0,0,a,o);let s=e.length;e.forEach((e,c)=>{let l=44;for(;l>18&&tr(i,e,r,null,0,l,t,n)>a-26;)l-=2;tr(i,e,r,a/2,o/2+(c-(s-1)/2)*66,l,t,n)}),i.fillStyle=`rgba(0,0,0,.2)`;for(let e=0;e<o;e+=5)i.fillRect(0,e,a,2)})),g8=(e,t,n)=>{let r=h8(e,t,n);return[r,e.some(e=>e.includes(`{`))?h8(e,t,n,!0):r]},_8=e=>f6(d6(240,150,(t,n,r)=>{t.fillStyle=`rgba(6,20,14,.88)`,t.beginPath(),t.roundRect(4,4,n-8,r-8,22),t.fill(),t.strokeStyle=`#7dffbe`,t.lineWidth=5,t.stroke();let i=92;for(;i>30&&tr(t,`{${e}}`,_n.pad,null,0,i,`#7dffbe`,`#06140e`)>n-44;)i-=4;tr(t,`{${e}}`,_n.pad,n/2,r/2,i,`#7dffbe`,`#06140e`)})),v8;function y8(){return v8??=f6(d6(64,4,e=>{let t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.5,`rgba(255,255,255,.9)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,4)}))}var b8=(e,t)=>{let n=$();return n.box(0,.6,0,.62,.5,.3,e,.07).box(0,1.08,0,.6,.44,.34,e,.08).box(-.15,.14,0,.18,.24,.26,e,.04).box(.15,.14,0,.18,.24,.26,e,.04),new Y(n.geo(),u8(e,t))},x8=class{parts;echoes;replay;shield;dome;notes;cones=[];pull;heels=[];world=new xm;legs;constructor(e,t,n,r){this.legs=n;let i=e=>ei[e].col,a=new xm;for(let e of n){let t=$();t.cyl(0,-.2,-.18,.1,.16,`x`,`#e7ab3c`,14).cyl(0,-.2,-.18,.05,.2,`x`,`#2a1a17`,10).box(0,-.06,-.17,.1,.14,.05,`#e7ab3c`,.01);let n=f8(`#ffcf5a`,.8,.8);n.position.set(0,-.2,-.26);let r=a8(Q(t,u6.metal),n);r.userData.heel=!0,e.add(r),this.heels.push(n)}let o=new xm;for(let e of[-1,1]){let t=$();t.box(e*.5,.95,0,.3,.32,.34,`#c9502a`,.05).box(e*.5,.95,.17,.24,.26,.02,`#2a1a17`,.02);let n=$();n.cyl(0,0,0,.1,.05,`z`,`#efe0c0`,16,.04);let r=Q(n);r.position.set(e*.5,.95,.2),this.cones.push(r),o.add(Q(t),r)}let s=$();for(let e=0;e<=10;e++){let t=e/10*Math.PI;s.box(Math.cos(t)*.27,.42-Math.sin(t)*.12,0,.11,.11,.13,i(`magnet`),.02)}for(let e of[-1,1])s.box(e*.27,.53,0,.11,.14,.13,i(`magnet`),.02).box(e*.27,.65,0,.12,.1,.14,`#efe6d6`,.02);let c=Q(s);r.add(c);let l=new xm;this.notes=[0,1,2].map(()=>{let e=$();e.ball(0,0,0,.075,.055,.05,i(`lull`),8).box(.06,.14,0,.025,.28,.025,i(`lull`),0).box(.11,.25,0,.1,.05,.025,i(`lull`),0);let t=Q(e,u6.glow,!1);return l.add(t),t}),this.shield=new Y(new g_(1.02,24,16),u8(i(`cancel`),.16)),this.shield.position.y=.68,t.add(l,this.shield),e.add(a,o),this.echoes=[0,1].map(e=>b8(i(`echo`),.34-e*.14)),this.replay=b8(`#8fc0ff`,.85),this.replay.add(f8(`#5a96f0`,3.2,.7)),this.dome=new Y(new g_(2.3,32,20),u8(`#7ff0e6`,.2)),this.pull=[0,1,2,3].map(()=>new Y(new h_(.95,1,60),u8(i(`magnet`),.4))),this.world.add(...this.echoes,this.replay,this.dome,...this.pull),this.parts={up:a,bass:o,magnet:c,lull:l,cancel:this.shield,echo:new xm,blank:new xm}}static white(e){return e.has(`blank`)}update(e,t,n,r,i,a){let o=t=>e.has(t);for(let e of Object.keys(this.parts))this.parts[e].visible=o(e);for(let e of this.legs)for(let t of e.children)t.userData.heel&&(t.visible=o(`up`));let s=Math.min(1,Math.abs(t.vx)/8),c=e.dropping(`up`);for(let e of this.heels)e.scale.setScalar(.5+s*.6+(c?1.6:0)),e.material.opacity=.3+s*.6;let l=Math.max(0,Math.sin(i*11));this.cones.forEach(t=>t.scale.setScalar(1+l*.35+e.flow*.004)),this.notes.forEach((e,t)=>{let n=i*1.1+t*2.09;e.position.set(Math.cos(n)*.85,1.35+Math.sin(i*2+t)*.12,Math.sin(n)*.5)});let u=this.shield.material,d=e.shield?1:e.shieldT/14;this.shield.scale.setScalar(e.shield?1+Math.sin(i*3)*.015:.4+d*.4),u.opacity=e.shield?.2:.05+d*.05;let f=e.hist;this.echoes.forEach((e,t)=>{let i=f[f.length-1-(t+1)*9];e.visible=a&&o(`echo`)&&!!i&&Math.hypot(i[0]-n,i[1]-r)>.25,i&&(e.position.set(i[0],i[1],-.4-t*.2),e.rotation.y=i[4]*1.05)});let p=e.drop;if(this.replay.visible=p?.k===`echo`&&!!p.path?.length,this.replay.visible){let e=p.path[Math.min(p.path.length-1,Math.floor(p.t/p.dur*p.path.length))];this.replay.position.set(e[0],e[1],.1),this.replay.rotation.y=e[4]*1.05}this.dome.visible=p?.k===`cancel`,this.dome.visible&&(this.dome.position.set(n,r+.7,0),this.dome.scale.setScalar(Math.min(1,p.t*7)*(1+Math.sin(i*9)*.02))),this.pull.forEach((e,t)=>{if(e.visible=p?.k===`magnet`,!e.visible)return;let a=1-(i*1.6+t/4)%1;e.position.set(n,r+.6,.2),e.scale.setScalar(.5+a*10.5),e.material.opacity=(1-a)*.7})}},S8=class{constructor(e){let t=`#f0e2c2`,n=`#1f9f97`,r=`#f0603a`,i=`#e9ac38`,a=`#2a1a17`;this.g=new xm,this.body=new xm,this.g.add(this.body),e.add(this.g);let o=$();o.box(0,.6,0,.66,.5,.38,t,.07).box(0,.6,.19,.54,.34,.04,a,.03).box(0,.4,.2,.56,.07,.05,r,.02).box(0,.335,.19,.56,.05,.04,i,.02);for(let e=0;e<4;e++)o.box(-.2+e*.13,.87,.06,.1,.05,.14,e===1?r:`#cbb68f`,.015);o.box(0,.32,0,.4,.12,.3,a,.03),this.torso=Q(o),this.reels=[-1,1].map(e=>{let t=l8(.115,`#fff4da`,`#8c3a2b`);return t.position.set(e*.13,.61,.225),t});let s=$();s.box(0,0,0,.62,.46,.44,t,.09).box(0,.01,.21,.52,.36,.05,a,.05).box(0,0,-.24,.42,.32,.1,`#cbb68f`,.05);for(let e of[-1,1])s.cyl(e*.35,0,0,.17,.1,`x`,r,18).cyl(e*.41,0,0,.1,.06,`x`,a,14);for(let e=0;e<=12;e++){let t=e/12*Math.PI;s.box(Math.cos(t)*.37,.1+Math.sin(t)*.24,0,.1,.07,.1,n,.02)}s.cyl(.16,.38,-.08,.018,.3,`y`,`#8d8073`,6).ball(.16,.55,-.08,.05,.05,.05,r,8),this.head=new xm,this.head.position.y=1.08,this.head.add(Q(s)),this.fc=document.createElement(`canvas`),this.fc.width=52,this.fc.height=36,this.ft=f6(this.fc,{near:1});let c=new Y(new m_(.46,.31),new J({map:this.ft}));c.position.set(0,.01,.238),this.head.add(c),this.expr=``,this.arms=[-1,1].map(e=>{let t=$();t.cyl(0,-.09,0,.045,.18,`y`,`#8d8073`,8).ball(0,-.23,.02,.125,.125,.13,n,12).box(0,-.16,0,.17,.06,.17,i,.02);let r=a8(Q(t));return r.position.set(e*.39,.74,0),r}),this.legs=[-1,1].map(e=>{let t=$();t.cyl(0,-.1,0,.05,.2,`y`,`#8d8073`,8).box(0,-.24,.05,.2,.14,.33,i,.05).box(0,-.295,.05,.21,.04,.35,a,.01);let n=a8(Q(t));return n.position.set(e*.15,.315,0),n}),this.body.add(this.torso,...this.reels,this.head,...this.arms,...this.legs);let l=$();l.ring(0,0,0,.345,.068,`y`,`#7a3a1c`,22,8).ring(0,.045,0,.33,.03,`y`,`#a85628`,22,6).box(-.2,-.03,.27,.15,.17,.1,`#8c4522`,.03);let u=Q(l,u6.metal);u.position.y=.865,u.scale.z=.86,this.body.add(u),this.M=40,this.blades=[0,1].map(()=>{let e=new hp,t=new Float32Array(this.M*6),n=new Float32Array(this.M*6),r=new q,i=[];for(let e=0;e<this.M;e++)if(r.set(e>this.M-5?`#ff9a3c`:e%9<2?`#c56a34`:`#7a3a1c`),n.set([r.r,r.g,r.b,r.r,r.g,r.b],e*6),e){let t=(e-1)*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}e.setAttribute(`position`,new ip(t,3)),e.setAttribute(`color`,new ip(n,3)),e.setIndex(i);let a=new Y(e,new __({vertexColors:!0,side:2,roughness:.22,metalness:.35,emissive:`#5a2408`,emissiveIntensity:.7}));return a.frustumCulled=!1,a.castShadow=!0,a.visible=!1,this.g.add(a),a});let d=$();for(let e=0;e<48;e++){let t=e/48*6.283,n=(e+1)/48*6.283,r=e%24/24,i=(e,t,n)=>[Math.cos(e)*t,n,Math.sin(e)*t],a=r<.5?`#ff8a3c`:r<.75?`#8c4522`:`#ffd98a`;d.quad(i(t,1.24,.62),i(n,1.24,.62),i(n,1.2,.8),i(t,1.2,.8),a)}this.spin=new Y(d.geo(),new J({vertexColors:!0,transparent:!0,opacity:.4,side:2,blending:2,depthWrite:!1})),this.g.add(this.spin),this.N=18,this.tp=[...Array(this.N)].map(()=>({x:0,y:0,px:0,py:0})),this.tg=new hp,this.ta=new Float32Array(this.N*2*3),this.tg.setAttribute(`position`,new ip(this.ta,3));let f=[];for(let e=0;e<this.N-1;e++){let t=e*2;f.push(t,t+1,t+2,t+1,t+3,t+2)}this.tg.setIndex(f),this.tail=new Y(this.tg,new __({color:`#6b3018`,roughness:.25,metalness:.4,side:2,emissive:`#3a1408`})),this.tail.frustumCulled=!1,e.add(this.tail),this.holo=new Y(new m_(1.5,.94),new J({transparent:!0,opacity:0,depthTest:!1})),this.holo.position.set(0,2.35,.4),this.holo.renderOrder=9,this.holoC={},this.g.add(this.holo),this.looks=new x8(this.body,this.g,this.legs,this.head),e.add(this.looks.world),this.cBrown=new q(`#6b3018`),this.cWhite=new q(`#f4efe4`),this.lamp=new v1(`#ffd9a8`,14,9,1.8),e.add(this.lamp),this.yaw=1,this.ph=0,this.sq=0,this.blink=0,this.rt=0}face(e){if(this.expr===e)return;this.expr=e;let t=this.fc.getContext(`2d`),n={hurt:`#ff5a3c`,rew:`#ffb23c`,dash:`#7fe6ff`,dead:`#ff5a3c`}[e]||`#7dffbe`;t.fillStyle=e===`rew`?`#1c0e02`:`#06140e`,t.fillRect(0,0,52,36),t.fillStyle=n;let r=(e,n,r,i)=>t.fillRect(e,n,r,i),i=(e,t)=>{for(let n=0;n<9;n++)r(t>0?e+n:e+8-n,9+n,1.6,18-n*2)};if(e===`rew`)i(12,-1),i(27,-1);else if(e===`dash`)i(14,1),i(28,1);else if(e===`hurt`){for(let e of[11,33])for(let t=0;t<4;t++)r(e+t*2,9+t*2,3,3),r(e+6-t*2,9+t*2,3,3);r(20,25,12,3)}else if(e===`dead`)r(8,17,36,2);else if(e===`blink`)r(12,15,8,3),r(33,15,8,3),r(22,25,9,2);else if(e===`happy`){for(let e of[11,32])r(e,14,3,5),r(e+2,11,6,3),r(e+7,14,3,5);r(20,22,12,2),r(22,24,8,3)}else e===`air`?(r(12,8,8,13),r(33,8,8,13),r(24,25,5,5)):(r(12,9,8,11),r(33,9,8,11),t.fillStyle=`#eafff4`,r(13,10,3,3),r(34,10,3,3),t.fillStyle=n,r(21,25,10,2),r(19,23,2,2),r(31,23,2,2));t.fillStyle=`rgba(0,0,0,.3)`;for(let e=1;e<36;e+=3)r(0,e,52,1);this.ft.needsUpdate=!0}update(e,t,n,r,i,a){{let e=this.holo,t=a.hint;if(t){let n=t+_n.pad;this.holoC[n]??=_8(t),e.material.map!==this.holoC[n]&&(e.material.map=this.holoC[n],e.material.needsUpdate=!0)}e.material.opacity+=((t?.92:0)-e.material.opacity)*Math.min(1,r*5),e.visible=e.material.opacity>.02,e.rotation.z=-this.g.rotation.z,e.position.y=2.35+Math.sin(i*3)*.05}let o=this.g,s=e.state,c=Math.abs(e.vx)/8,l=e.face*1.05;o.position.set(t,n,0),this.yaw+=(l-this.yaw)*Math.min(1,r*16);let u=!e.ground,d=s===`rew`,f=e.spinT>0,p=e.dashT>0||e.inNoise;this.wasAir&&!u&&(this.sq=1),this.wasAir=u,this.sq=Math.max(0,this.sq-r*6),this.ph+=r*(3+c*15)*(e.ground?1:.5);let m=Math.sin(this.ph),h=e.ground?Math.min(1,c):.3,g=Math.max(-1,Math.min(1,e.vy/18)),_=1-this.sq*.22+(u?Math.abs(g)*.1:0)-(p?.18:0),v=2-_;this.body.scale.set(v,_,p?1.35:v);let y=f?1-e.spinT/.36:0;this.body.rotation.y=this.yaw+(f?Math.sin(y*Math.PI)*-.55*e.face:0),this.body.rotation.z=0;let b=e.hook,x=b?t-b.x-.5:0,S=b?b.y+.5-n-.95:1,C=b?Math.atan2(x,S):0;if(o.rotation.z=b?C:p?-e.dashDir*.35:-e.vx*.012-(s===`dying`?e.face*.9:0),b&&o.position.set(t+Math.sin(C)*.95,n+.95-Math.cos(C)*.95,0),this.legs.forEach((t,n)=>{t.rotation.x=u?(n?-.7:.5)*(g>0?1:.5):(n?m:-m)*1.05*h,t.position.y=.315+(e.ground?Math.max(0,(n?-1:1)*Math.cos(this.ph))*.09*h:.05)}),this.arms.forEach((e,t)=>{let n=t?1:-1;b?e.rotation.set(-2.7,0,n*.25):f?e.rotation.set(-.5,0,n*.75):e.rotation.set(u?-g*1.6-.3:(t?-m:m)*1.1*h,0,n*(.16+(u?.7:0)+ +!!d+Math.sin(i*2.4)*.04))}),this.head.position.y=1.08+(e.ground?Math.abs(Math.cos(this.ph))*.045*h:0)+Math.sin(i*2.4)*.012,this.head.rotation.x=-g*.22,this.head.rotation.y=-.18*e.face+(f?Math.sin(y*Math.PI)*.5*e.face:0),this.rt+=r*(d?-22:f?26:1.5+c*9),this.reels.forEach(e=>e.rotation.z=-this.rt),this.blink-=r,this.blink<-.12&&(this.blink=1.6+Math.random()*3),this.face(d?`rew`:s===`dying`||s===`dead`?`dead`:s===`hazard`||e.inv>.8&&this.hurtF?`hurt`:p?`dash`:s===`cut`||a.dropReady?`happy`:u?`air`:this.blink<0?`blink`:`idle`),e.inv<=0&&(this.hurtF=!1),o.visible=s!==`dead`&&!(e.inv>0&&s===`play`&&this.hurtF&&Math.sin(i*50)>.2),this.spin.visible=f,this.spin.rotation.y=-i*30*e.face,this.spin.material.opacity=.4*Math.sin(Math.min(1,y*1.1)*Math.PI),this.blades.forEach((t,n)=>{if(t.visible=f||!!b,b)return this.rope(t,n,Math.hypot(x,S),i);if(!f)return;let r=Math.min(1,y*5)*Math.min(1,(1-y)*6+.25),o=t.geometry.attributes.position,s=this.M;for(let t=0;t<s;t++){let i=t/(s-1),c=(-y*15+i*7.2)*e.face+n*Math.PI,l=.33+(.9*a.spinR()+(a.spinR()-1)*.3)*i**.7*r,u=.87-.22*i+Math.sin(i*9+y*26+n)*.05*i,d=.085*(1-i*.25);o.setXYZ(t*2,Math.cos(c)*l,u-d,Math.sin(c)*l),o.setXYZ(t*2+1,Math.cos(c)*l*1.02,u+d,Math.sin(c)*l*1.02)}o.needsUpdate=!0,t.geometry.computeVertexNormals()}),this.wasSpin&&!f){let e=this.blades[0].geometry.attributes.position;this.tp.forEach((r,i)=>{let a=Math.min(this.M-1,i*2)*2;r.x=r.px=t+e.getX(a)*.6,r.y=r.py=n+e.getY(a)})}this.wasSpin=f,this.lamp.position.set(t,n+1.8,3.2);let w=a.title;this.lamp.color.set(d?`#ffb23c`:p?`#7fe6ff`:a.drop?ei[a.drop.k].col:w?ei[w].col:`#ffd9a8`).lerp(this.cWhite,a.drop?0:.55),this.lamp.intensity=a.drop?34:14+(a.dropReady?8+Math.sin(i*8)*6:0),this.spin.scale.setScalar(a.spinR()),this.looks.update(a,e,t,n,i,s!==`dead`);{let t=x8.white(a);this.tail.material.color.copy(t?this.cWhite:this.cBrown).multiplyScalar(e.wet>0?.5:1),this.tail.material.roughness=e.wet>0?.05:.25,this.blades.forEach(e=>e.material.color.set(`#ffffff`)),this.blades.forEach(e=>e.material.emissive.set(t?`#8f8a80`:`#5a2408`))}this.tail.material.emissiveIntensity=1+a.flowLv()*1.6,this.tail.material.emissive.set([`#3a1408`,`#7a2c08`,`#c2480c`,`#ff6a1c`,`#ff8a2c`][a.flowLv()]);let T=this.tp,E=t-e.face*.27,D=n+.86;Math.hypot(T[0].x-E,T[0].y-D)>4&&T.forEach((t,n)=>{t.x=t.px=E-e.face*n*.1,t.y=t.py=D}),T[0].x=E,T[0].y=D;let O=Math.min(r,.033);for(let t=1;t<this.N;t++){let r=T[t],a=(r.x-r.px)*.93,o=(r.y-r.py)*.93;r.px=r.x,r.py=r.y,r.x+=a-e.face*3.2*O*O+Math.sin(i*7+t*.6)*.0022,r.y+=o-7*O*O+Math.cos(i*6+t*.7)*.003,e.ground&&r.y<n+.06&&(r.y=n+.06)}for(let e=0;e<4;e++)for(let e=1;e<this.N;e++){let t=T[e-1],n=T[e],r=n.x-t.x,i=n.y-t.y,a=Math.hypot(r,i)||.001,o=(a-.11)/a;e===1?(n.x-=r*o,n.y-=i*o):(t.x+=r*o*.5,t.y+=i*o*.5,n.x-=r*o*.5,n.y-=i*o*.5)}for(let e=0;e<this.N;e++){let t=T[e],n=T[Math.min(this.N-1,e+1)],r=T[Math.max(0,e-1)],a=n.x-r.x,o=n.y-r.y,s=Math.hypot(a,o)||1,c=.075,l=-.12+Math.sin(i*5+e*.5)*.05;this.ta.set([t.x-o/s*c,t.y+a/s*c,l,t.x+o/s*c,t.y-a/s*c,l+.05],e*6)}this.tg.attributes.position.needsUpdate=!0,this.tg.computeVertexNormals(),this.tail.visible=o.visible&&!f&&!b}rope(e,t,n,r){let i=e.geometry.attributes.position,a=this.M,o=t?.1:-.1;for(let e=0;e<a;e++)if(e<26){let a=e/25,s=o*(1-a)+(t?.2:-.2)*a,c=.9+(n+.05)*a,l=Math.sin(a*7+r*5+t*2)*.5;i.setXYZ(e*2,s-.075*Math.cos(l),c,.12-.075*Math.sin(l)),i.setXYZ(e*2+1,s+.075*Math.cos(l),c,.12+.075*Math.sin(l))}else{let r=(e-26)/(a-26-1)*6.283*1.5*(t?1:-1)+(t?0:Math.PI),o=.2+(e-26)*.004;i.setXYZ(e*2,Math.cos(r)*o,.95+n+Math.sin(r)*o,.05+t*.2),i.setXYZ(e*2+1,Math.cos(r)*o,.95+n+Math.sin(r)*o,.22+t*.2)}i.needsUpdate=!0,e.geometry.computeVertexNormals()}},C8=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=m8(`crate`,()=>{let e=$();return e.box(0,.5,0,.98,.98,.98,`#d9c49b`,.06),a8(Q(e),o8(`crate`,.9,.9,0,.5,.497))});return t.add(o),e=>{t.visible=!a(),i()}},w8=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=m8(`tnt`,()=>{let e=$();return e.box(0,.48,0,.94,.92,.94,`#b32c22`,.1).box(0,.97,0,.4,.1,.4,`#8d8073`,.03),a8(Q(e),o8(`tnt`,.8,.8,0,.48,.475))});t.add(o);let s=[1,2,3].map(e=>{let n=new Y(new m_(.95,.95),new J({map:h8([String(e)],`#ff5a3c`,`#1c0503`)}));return n.position.set(0,.48,.5),n.visible=!1,t.add(n),n}),c=f8(`#ff4a2a`,3,0);return c.position.set(0,.5,.7),t.add(c),n=>{t.visible=!e.dead,i();let r=Math.ceil(e.fuse);s.forEach((t,n)=>t.visible=e.fuse>0&&n+1===r);let a=e.fuse>0?1+.1*Math.max(0,Math.sin(e.fuse*14)):1;t.scale.set(a,a,a),c.material.opacity=e.fuse>0?.5+.5*Math.sin(e.fuse*14):0}},T8=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.box(0,.42,0,1,.84,1,`#2f6a67`,.08);let s=$();s.cyl(0,.88,0,.46,.12,`y`,`#123232`,20).cyl(0,.95,0,.4,.08,`y`,`#3fe0cf`,20,.2).ball(0,.97,0,.16,.1,.16,`#ffb23c`,10);let c=Q(s);if(t.add(Q(o),o8(`speaker`,.84,.72,0,.42,.505),c),e.type===`bouncepad`){let e=$();e.cyl(0,-1.5,0,.1,3,`y`,`#8d8073`,8),t.add(Q(e))}return n=>{i();let r=Math.max(0,e.sq||0);c.position.y=Math.sin(r*9)*.22*r+Math.sin(n*6)*.015,t.scale.y=1-r*.16}},E8=({e:t,g:n,sim:r})=>{let i=t.need===`null`?null:e[t.need],a=i?.col??`#ffffff`,o=i?.keyName??`SIDE B`,s=t.w>t.h,c=$();if(s)for(let e of[.12,t.w-.12])c.box(e,t.h/2,0,.24,t.h,2.8,`#2a1a17`,.04);else for(let e of[.12,t.h-.12])c.box(t.w/2,e,0,t.w,.24,2.8,`#2a1a17`,.04);let l=new Y(new nm(s?t.w-.4:.22,s?.22:t.h-.4,2.5),u8(a,.5));l.position.set(t.w/2,t.h/2,0);let u=new Y(new m_(1.5,.45),new J({transparent:!0,map:f6(d6(200,60,e=>{e.fillStyle=`#140c08`,e.fillRect(0,0,200,60),e.fillStyle=a,e.font=`26px Michroma, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(o,100,32)}))}));return u.position.set(t.w/2,s?t.h/2:t.h+.35,1.56),n.add(Q(c),l,u),e=>{n.position.set(t.x,t.y,0),n.visible=!r.passes(t.need),l.material.opacity=.42+Math.sin(e*5+t.x)*.12}},ex=e=>f6(d6(136,84,t=>{if(t.fillStyle=`#06140e`,t.fillRect(0,0,136,84),t.strokeStyle=t.fillStyle=`#7dffbe`,t.lineWidth=4,e===`map`){for(let[e,n,r,i]of[[14,44,34,26],[48,44,26,26],[74,14,24,56],[98,14,24,24]])t.strokeRect(e,n,r,i);t.beginPath(),t.arc(86,30,5,0,7),t.fill()}if(e===`mixer`&&[[24,30],[52,54],[80,22],[108,44]].forEach(([e,n])=>{t.fillRect(e-1,12,3,60),t.fillRect(e-9,n,19,9)}),e===`scope`){t.beginPath();for(let e=8;e<128;e+=3){let n=42+Math.sin(e*.16)*26*Math.sin(e*.024);e>8?t.lineTo(e,n):t.moveTo(e,n)}t.stroke()}if(e===`manual`){t.strokeRect(28,14,40,56),t.strokeRect(68,14,40,56);for(let e=0;e<4;e++)t.fillRect(35,24+e*11,26,3),t.fillRect(75,24+e*11,26,3)}e===`slides`&&(t.strokeRect(40,14,56,40),t.beginPath(),t.moveTo(46,50),t.lineTo(62,30),t.lineTo(74,42),t.lineTo(82,34),t.lineTo(92,50),t.fill(),t.fillRect(12,24,16,24),t.fillRect(108,24,16,24),t.fillRect(30,62,76,5)),t.fillStyle=`rgba(0,0,0,.28)`;for(let e=0;e<84;e+=4)t.fillRect(0,e,136,2)})),tx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.ring(0,0,0,.36,.12,`y`,`#7a3a1c`,24,8).ring(0,.1,0,.34,.05,`y`,`#c56a34`,24,6).box(.3,-.28,.1,.16,.5,.06,`#8c4522`,.02);let s=Q(o,u6.metal),c=f8(`#ffb23c`,3.2,.8);return t.add(s,c),n=>{t.visible=!a(),t.position.set(e.x+.4,e.y+.9+Math.sin(n*2.4)*.12,0),s.rotation.set(.45,n*1.4,0)}},nx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=a8(o8(`cassette`,.72,.48,0,0,.07)),s=$();s.box(0,0,0,.74,.5,.13,`#efe3c6`,.03),o.add(Q(s));let c=f8(`#ffd98a`,2.2,.5);return t.add(o,c),n=>{t.visible=!a(),t.position.set(e.x+.4,e.y+.75+Math.sin(n*2.4)*.12,0),o.rotation.y=Math.sin(n*1.4)*.7}},rx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=ei[e.k].col,s=$();s.box(0,0,0,.8,.54,.14,`#2a1a17`,.04).box(0,.1,.075,.68,.2,.02,o,.01).box(0,-.1,.075,.5,.16,.02,`#efe3c6`,.03).cyl(-.13,-.1,.09,.055,.02,`z`,`#2a1a17`,10).cyl(.13,-.1,.09,.055,.02,`z`,`#2a1a17`,10);let c=Q(s),l=f8(o,2.8,.75);return t.add(c,l),n=>{t.visible=!a(),t.position.set(e.x+.4,e.y+.8+Math.sin(n*2.4+e.x)*.12,0),c.rotation.y=Math.sin(n*1.7)*.8}},ix=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=l8(.42,`#fff4da`,`#8c3a1c`),s=f8(`#ffd98a`,2.8,.7);return t.add(o,s),n=>{t.visible=!a(),t.position.set(e.x+.4,e.y+.85+Math.sin(n*2.4)*.12,0),o.rotation.set(0,Math.sin(n*1.3)*.7,-n*2)}},ax=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.box(0,0,0,.95,.8,.34,`#e6d6b2`,.08).box(0,.07,.17,.76,.5,.04,`#2a1a17`,.04).box(-.28,-.3,.17,.16,.08,.05,`#e2622b`,.02).box(-.06,-.3,.17,.16,.08,.05,`#cbb68f`,.02).cyl(.28,-.3,.18,.07,.06,`z`,`#1f9f97`,12).cyl(.34,.5,0,.02,.3,`y`,`#8d8073`,6).ball(.34,.67,0,.05,.05,.05,`#ff5a3c`,8);let s=new xm;s.add(Q(o));let c=new Y(new m_(.68,.42),new J({map:ex(e.k)}));c.position.set(0,.07,.195),s.add(c);let l=f8(`#6dffb0`,3.4,.7),u=new Y(new a_(.5,.6,6,18,1,!0),u8(`#6dffb0`,.1));return u.position.y=2.6,t.add(s,l,u),n=>{t.visible=!a(),t.position.set(e.x+.4,e.y+.85,0),s.position.y=Math.sin(n*2.2)*.1,s.rotation.y=Math.sin(n*1.2)*.6}},ox=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.cyl(0,0,0,.26,.7,`y`,`#1f9f97`,18).cyl(0,.4,0,.11,.1,`y`,`#d8cdb8`,12).cyl(0,.17,0,.27,.16,`y`,`#e7ab3c`,18).cyl(0,-.34,0,.27,.06,`y`,`#2a1a17`,18);let s=Q(o),c=f8(`#3fe0cf`,3,.7);return t.add(s,c),n=>{t.visible=!a(),t.position.set(e.x+.4,e.y+.8+Math.sin(n*2.4)*.12,0),s.rotation.y=n*1.6,s.rotation.z=.25}},sx=({e:t,g:n,sim:r,P:i,at:a,got:o})=>{let s=e[t.a].col,c={rew:`cassette`,dash:`cassette2`,dbl:`cassette3`,wire:`cassette`,pause:`cassette2`,mag:`cassette3`}[t.a],l=$();l.box(0,.12,0,2,.24,1.6,`#3a2620`,.06).box(0,.3,0,1.4,.14,1.2,`#cbb68f`,.05),n.add(Q(l));let u=new xm,d=$();d.box(0,0,0,1.24,.84,.18,`#efe3c6`,.05),u.add(Q(d),o8(c,1.2,.8,0,0,.095));let f=f8(s,5,.8),p=new Y(new a_(.7,.9,9,20,1,!0),u8(s,.13));return p.position.y=4.6,n.add(u,f,p),e=>{let n=!!r.abil[t.a],i=t.arena&&!r.save.got[`arena:`+t.arena];u.visible=f.visible=p.visible=!n&&!i,a(),u.position.y=1.35+Math.sin(e*2)*.14,f.position.y=1.35,u.rotation.y=Math.sin(e*1.2)*.6}},cx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$(),s=$();o.box(1,1.75,-1.7,3.2,3.5,1.2,`#e6d6b2`,.12).box(1,2.55,-1.08,2.9,1.5,.08,`#2a1a17`,.06).box(1,1.5,-1.08,2.9,.12,.1,`#e2622b`,.03).box(1,1.36,-1.08,2.9,.1,.1,`#e7ab3c`,.02).box(1,.3,-1.5,3.5,.5,1.6,`#5a3828`,.08),s.box(1.6,1.62,-1.02,.01,.01,.01,`#000`,0),t.add(Q(o),o8(`keys`,1.6,.55,.45,.95,-1.08),o8(`vu`,1.1,.55,1.85,.95,-1.08));let c=[.3,1.7].map(e=>{let n=l8(.6,`#efe0c0`,`#5b2d1c`);return n.position.set(e,2.6,-.98),t.add(n),n}),l=new Y(new o_(.17,.28,3),new J({color:`#6dffb0`}));l.rotation.z=-Math.PI/2,l.position.set(1,3.85,-1.3);let u=f8(`#6dffb0`,4.5,.45);u.position.set(1,2.6,-.6);let d=new Y(new m_(2.5,1.56),new J),f=g8([`{up} ●`],`#6dffb0`,`#04140c`),p=g8([`{up} ●`,`{down} ♪`],`#6dffb0`,`#04140c`);return d.material.map=f[0],d.position.set(1,4.75,-.6),t.add(l,u,d),e.pulse=0,(t,r)=>{i(0),e.pulse=Math.max(0,(e.pulse||0)-r),c.forEach((t,n)=>t.rotation.z-=r*(e.pulse>0?14:1.2+n*.4)),d.visible=!!e.near;let a=(n.save.mods.mixer?p:f)[+!!_n.pad];d.material.map!==a&&(d.material.map=a),u.material.opacity=.35+e.pulse*.6+Math.sin(t*2)*.08}},lx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$(),s=Math.ceil(e.h);for(let t=0;t<s;t++)o.box(e.w/2,t+.5,0,e.w-.06,.94,2.7,t%2?`#cbb68f`:`#b99c72`,.06);let c=a8(Q(o));for(let t=0;t<s;t++)e.w>1&&c.add(o8(`stripes`,e.w-.3,.36,e.w/2,t+.5,1.36));t.add(c);let l=$();l.box(e.w/2,e.h+.1,1.55,.5,.2,.1,`#fff`,.02);let u=new Y(l.geo(),new J({color:`#f00`}));return t.add(u),e.k??=0,(t,n)=>{i(0),e.k+=(+!e.closed-e.k)*Math.min(1,n*14),c.position.y=e.k*(e.h-.15),c.scale.y=1-e.k*.85,u.material.color.set(e.closed||e.openT>0&&e.openT<.7&&Math.sin(t*30)>0?`#ff3a24`:`#6dffb0`)}};function ux(e){let t=e.room.ents.find(t=>t.type===`door`&&t.key===e.door);if(!t)return null;let n=t.y-e.y,r=n?t.x+t.w/2-e.x:(t.x<e.x?t.x+t.w:t.x)-e.x,i=Math.sign(r-.45)*.7+.45,a=[];for(let e=0,t=Math.floor(Math.abs(r-i)/.55);e<=t;e++)a.push([i+(r-i)*e/Math.max(1,t),.1,1.36]);for(let e=.55;e<n;e+=.55)a.push([r,e,1.58]);let o=new eg(new nm(.2,.2,.1),new J,a.length),s=new ad,c=new q;a.forEach((e,t)=>o.setMatrixAt(t,s.makeTranslation(...e))),o.frustumCulled=!1;let l=-1,u=e=>{if(e!==l){l=e;for(let t=0;t<a.length;t++)o.setColorAt(t,c.set(t<e?`#6dffb0`:`#5a2f1c`).multiplyScalar(t<e?1.8:1));o.instanceColor.needsUpdate=!0}};return u(0),{m:o,light:e=>u(Math.ceil(Math.max(0,e)*a.length))}}var dx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.box(.45,.25,0,1.1,.5,1,`#3a2620`,.08).box(.45,.52,0,.8,.08,.8,`#cbb68f`,.03),t.add(Q(o));let s=new Y(new a_(.3,.3,.3,20),new __({color:`#e2622b`,emissive:`#ff5a1c`,emissiveIntensity:.8}));t.add(s);let c=f8(`#ff8a3c`,2.4,.5);c.position.set(.45,.8,.4),t.add(c);let l=ux(e);return l&&t.add(l.m),t=>{i(0),l?.light(e.t/e.time),s.position.set(.45,e.t>0?.56:.7,0),s.material.emissive.set(e.t>0?`#6dffb0`:`#ff5a1c`),c.material.color.set(e.t>0?`#6dffb0`:`#ff8a3c`)}},fx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();for(let t of[.16,e.h-.16])o.box(.5,t,0,.7,.34,1.1,`#3a2620`,.06).cyl(.5,t+(t<1?.2:-.2),0,.13,.12,`y`,`#ff8a6a`,10);t.add(Q(o));let s=new Y(new m_(.2,e.h-.6),new J({color:`#ffd9cc`})),c=new Y(new m_(1.1,e.h-.4),new J({map:y8(),color:`#ff3a24`,transparent:!0,blending:2,depthWrite:!1}));return s.position.set(.5,e.h/2,.02),c.position.set(.5,e.h/2,.05),t.add(s,c),()=>{i(0);let t=ae(e,n.t),r=oe(e,n.t);s.visible=t,c.visible=t||r,s.scale.x=.8+Math.random()*.4,c.material.opacity=t?1:.22}},px=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.cyl(0,.5,0,.28,1,`y`,`#b9b2a6`,14);let s=Q(o,u6.metal),c=$();c.box(0,.4,0,e.w-.1,.8,2,`#5d6d70`,.08).box(0,.06,0,e.w-.3,.12,1.8,`#d8cdb8`,.03);let l=a8(Q(c,u6.metal),o8(`stripes`,e.w-.3,.34,0,.48,1.02));return t.add(s,l),()=>{i(e.w/2,0);let t=ce(e,n.t);l.position.y=t.y-e.y,s.position.y=l.position.y+.7,s.scale.y=Math.max(.1,e.h-s.position.y)}},mx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.box(e.w/2,.25,0,e.w,.5,2.1,`#e6d6b2`,.08).box(e.w/2,.44,0,e.w-.1,.1,2,r.lip,.03),t.add(Q(o),o8(`arrow`,e.w-.6,.32,e.w/2,.2,1.06));let s=[.45,e.w-.45].map(e=>{let n=l8(.24);return n.position.set(e,.02,1.12),t.add(n),n});return()=>{i(0),s.forEach(t=>t.rotation.z=-(e.x+e.y)*3)}},hx=({e,g:t,sim:n,P:r,at:i,got:a})=>{let o=$();o.box(e.w/2,.25,0,e.w-.06,.48,1.8,`#a98f68`,.08);for(let e=0;e<3;e++)o.box(.4+e*.6,.49,(e-1)*.4,.5,.03,.05,`#3a2620`,0);t.add(Q(o));let s=new Y(new nm(e.w*.6,.1,.04),new J);return s.position.set(e.w/2,.22,.93),t.add(s),n=>{i(0),t.visible=e.y>e.y0-14,e.state===1&&(t.position.x+=Math.sin(n*70)*.05),s.material.color.set(e.state===1?Math.sin(n*40)>0?`#ff3a24`:`#3a0a04`:`#ffb23c`)}},gx=({e,g:t,sim:n})=>{let r=$();r.box(0,0,-.42,1.5,.86,.3,`#3a2f28`,.12).box(0,0,-.24,1.3,.12,.08,`#e7ab3c`,.02);let i=$();i.cyl(0,0,.1,.16,1.1,`z`,`#f3ead2`,18).cyl(0,0,.68,.21,.08,`z`,`#e7ab3c`,18);for(let e=0;e<4;e++){let t=e/4*6.283;i.box(Math.cos(t)*.16,Math.sin(t)*.16,.2,.06,.06,.8,`#b98a4e`,.01)}let a=$();a.cyl(0,0,.1,.25,.7,`z`,`#1d1715`,18).cyl(0,0,.47,.1,.06,`z`,`#cbb68f`,12);let o=Q(i,u6.metal),s=Q(a);s.position.set(.44,0,0);let c=new Y(new h_(.5,.6,40),u8(`#ffcf5a`,0)),l=f8(`#ffb23c`,2.2,.25);if(c.position.z=.75,l.position.z=.5,t.add(Q(r),o,s,c,l),t.scale.setScalar(1.3),e.per){let n=(e.room.y+e.room.H-3-e.y-.5)/1.3,r=$();r.box(0,n/2+.2,-.45,.14,n-.4,.14,`#8d8073`,.02).box(0,n-.15,-.45,1.6,.3,.8,`#e2622b`,.06),t.add(Q(r))}return(r,i)=>{t.position.set(e.x+.5,e.y+.5,0);let a=n.p,u=a.hook===e,d=Math.hypot(e.x+.5-a.x,e.y+.5-a.y-.95),f=!u&&!!n.abil.wire&&!a.ground&&d<b.hookR&&e.y+.8>a.y+.95;o.rotation.z-=i*(u?9:1.6),s.rotation.z+=i*(u?6:1.1);let p=c.material;p.opacity+=((f?.95:0)-p.opacity)*Math.min(1,i*14),c.scale.setScalar(f?1+Math.sin(r*14)*.08:1.7-p.opacity*.7),l.material.opacity=u?.75:f?.6:n.abil.wire?.3:.12}},_x=({e,g:t})=>{let n=new hp,r=new Float32Array(174),i=[];for(let e=0;e<28;e++){let t=e*2;i.push(t,t+2,t+1,t+1,t+2,t+3)}n.setAttribute(`position`,new ip(r,3)),n.setIndex(i);let a=new __({color:`#7a3c1c`,roughness:.2,metalness:.4,side:2,emissive:`#ff8a2c`,emissiveIntensity:.05}),o=new Y(n,a);o.frustumCulled=!1,o.receiveShadow=!0,t.add(o);let s=[];for(let[n,r,i]of[[e.l,-1.1,1],[e.r,e.w+1.1,-1]]){let e=$();e.box(r,.35,-.5,.36,.7,.4,`#5a4632`,.05).box(r,.06,-.3,1.1,.14,1.4,`#3a2f28`,.04),t.add(Q(e));let a=a8(l8(.62,`#efe0c0`,`#5b2d1c`));if(n){let e=$();e.cyl(.12,0,.62,.085,1.15,`z`,`#f2b632`,6).cyl(.12,0,1.23,.09,.12,`z`,`#d8d2c4`,8).cyl(.12,0,1.33,.085,.12,`z`,`#e87f7a`,8);let t=Q(e);t.rotation.x=-.5,a.add(t)}a.position.set(r,.85,.1),a.userData.s=i,s.push(a),t.add(a)}let c=0,l=0;return(i,o)=>{t.position.set(e.x,e.y0,0);let u=(e.turn??0)*6.283;c+=(u-c)*Math.min(1,o*9),l+=(e.k-l)*Math.min(1,o*12);let d=e.hold<=0&&e.k>0?Math.sin(i*22)*.02:0;s.forEach(e=>e.rotation.z=-c*e.userData.s+l*0+d);let f=(1-l)*(e.deep??3);for(let t=0;t<=28;t++){let n=t/28,a=-.02-f*4*n*(1-n)+Math.sin(i*3+n*9)*.03*(1-l);r.set([n*e.w,a,-.62,n*e.w,a,.72],t*6)}n.attributes.position.needsUpdate=!0,n.computeVertexNormals(),a.emissiveIntensity=l>.9?.28:l>.12&&l<.45?.15+Math.abs(Math.sin(i*9))*.45:.06+l*.15}},vx=({e,g:t,sim:n})=>{let r=$();r.cyl(.5,e.h+.12,0,.42,.5,`y`,`#8a6a3c`,14).cyl(.5,e.h-.14,0,.5,.14,`y`,`#b98a4e`,14),t.add(Q(r,u6.metal));let i=[-.12,.2].map((t,n)=>{let r=new m_(.62-n*.18,e.h-.2),i=r.attributes.uv;for(let t=0;t<i.count;t++)i.setY(t,i.getY(t)*(e.h/5));let a=new Y(r,wb.fall);return a.position.set(.5,(e.h-.2)/2,t),a}),a=f8(`#bfeee0`,1.7,.5);a.position.set(.5,.15,.5),t.add(...i,a);let o=0;return(r,s)=>{t.position.set(e.x,e.y,0);let c=!e.on||ae(e,n.t);o+=(+!!c-o)*Math.min(1,s*16),i.forEach(e=>{e.scale.x=.08+o*.92+Math.sin(r*21)*.04*o,e.visible=o>.03||!c}),a.material.opacity=.5*o,a.scale.setScalar(1.5+Math.sin(r*17)*.2)}},yx=({e,g:t,sim:n})=>{let r=e.w>e.h,i=r?e.w:e.h,a=Math.round(i/.5),o=$();for(let e=0;e<a;e++){let t=(e+.5)*(i/a),n=e%4==0?`#e7ab3c`:e%2?`#8d8273`:`#a59a88`;r?o.box(t,.5,0,i/a-.03,.5,2.6,n,.05):o.box(.5,t,0,.5,i/a-.03,2.6,n,.05)}let s=Q(o,u6.metal),c=$();c.cyl(0,0,0,.3,.5,`z`,`#2a1a17`,18).ring(0,0,.3,.34,.07,`z`,`#ffcf5a`,22,8).cyl(0,0,.3,.1,.2,`z`,`#fff4da`,12);let l=Q(c),u=f8(`#ffb23c`,2.4,.5);l.position.set(e.w/2,e.h/2,1.5),u.position.set(e.w/2,e.h/2,1.8),t.add(s,l,u);let d=+!!n.gateOpen(e);return(i,a)=>{t.position.set(e.x,e.y,0),d+=(+!!n.gateOpen(e)-d)*Math.min(1,a*5),r?s.scale.x=1-d*.94:(s.scale.y=1-d*.94,s.position.y=d*e.h*.94),l.rotation.z=d*14+Math.sin(i*2)*.1,l.visible=d<.6,u.material.opacity=(1-d)*(n.abil.wire?.55+Math.sin(i*5)*.2:.2)}},bx={crate:C8,tnt:w8,bounce:T8,bouncepad:T8,log:nx,track:rx,spool:ix,mod:ax,cell:ox,scarf:tx,ability:sx,deck:cx,door:lx,switch:dx,laser:fx,press:px,mover:mx,fall:hx,gate:e=>e.e.need===`wire`?yx(e):E8(e),hook:gx,strap:_x,drip:vx};function xx(e,t){let n=bx[e.type]??yb[e.type];if(!n)return null;let r=new xm,i=n({e,g:r,sim:t,P:ct[e.room.zone].palette,at:(t=.5,n=0)=>r.position.set(e.x+t,e.y+n,0),got:()=>t.got(e.id)});if(e.hard&&![`crosstalk`,`preecho`].includes(e.type)){let e=f8(`#c86aff`,2.4,.8);e.position.set(0,.6,.5),r.add(e)}return r.userData={up:i,e},r}var Sx=16,Cx=32,wx=21.6,Tx=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,Ex=class{sim;constructor(e,t){this.sim=t;let n=this.r=new i6({canvas:e,antialias:!1,powerPreference:`high-performance`});n.shadowMap.enabled=!0,n.shadowMap.type=2,n.autoClear=!0,this.scene=new Tm,this.cam=new hm(Cx,16/9,1,120),this.cx=t.p.x,this.cy=t.p.y+2,this.zoom=1,this.shake=0,this.fxs={rew:0,hurt:0,flash:0,low:0};let r=new av(n);this.scene.environment=r.fromScene(new a6,.04).texture,this.scene.environmentIntensity=.32,this.hemi=new l1(`#ffd9ae`,`#3a1d14`,1.15),this.sun=new x1(`#ffe2bd`,2.7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let i=this.sun.shadow.camera;i.left=-20,i.right=20,i.top=15,i.bottom=-15,i.near=2,i.far=60,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.hemi,this.sun,this.sun.target),this.scene.fog=new wm(`#2a1712`,26,74),this.scene.background=new q(`#0b0608`),Tb(),this.scr=_6(),this.space=i8(),this.scene.add(this.space),this.rooms={},this.used={},this.tick=0,this.queue=[],this.ents=new Map,this.dekki=new S8(this.scene);let a=this.reels=t.W.list.flatMap(e=>e.reels.map(t=>({...t,room:e})));this.reelM=new eg(s8(new l6,.3,0,`#ffdf8a`,`#e2622b`,.13).geo(),new __({vertexColors:!0,roughness:.35,metalness:.2,emissive:`#ff8a2a`,emissiveIntensity:.28}),a.length),this.reelM.castShadow=!0,this.reelM.frustumCulled=!1,this.scene.add(this.reelM),this.PN=420,this.ps=[...Array(this.PN)].map(()=>({l:0})),this.pi=0,this.pm=new eg(new nm(1,1,1),new J,this.PN),this.pm.frustumCulled=!1,this.pm.instanceMatrix.setUsage(xc);for(let e=0;e<this.PN;e++)this.pm.setColorAt(e,new q(`#fff`));this.scene.add(this.pm),this.orbs=[...Array(24)].map(()=>{let e=new xm,t=new Y(new p_(.22,1),new J({color:`#ffc9f2`})),n=f8(`#ff6adf`,1.9,.8);return e.add(t,n),e.userData.s=n,e.visible=!1,this.scene.add(e),e}),this.rings=[...Array(10)].map(()=>{let e=new Y(new h_(.8,1,40),new J({transparent:!0,blending:2,depthWrite:!1,side:2}));return e.visible=!1,e.l=0,this.scene.add(e),e}),this.dust(),this.trail=new eg(new nm(.13,.13,.13),new J({color:`#ffb23c`}),64),this.trail.frustumCulled=!1,this.scene.add(this.trail),this.mt=new ad,this.q=new al,this.v=new W,this.sv=new W,this.eu=new hd,this.post(),this.pr=Math.min(window.devicePixelRatio||1,1.75),this.resize(),this.ft=16,this.slow=0,this.zoneSet=0}dust(){let e=s6(8),t=new Float32Array(480);for(let n=0;n<160;n++)t.set([(e()-.5)*34,(e()-.5)*20,-3+e()*6],n*3);let n=new hp;n.setAttribute(`position`,new ip(t,3)),this.dustP=new e_(n,new Sg({color:`#ffd9ae`,size:.05,transparent:!0,opacity:.5,depthWrite:!1})),this.dustP.frustumCulled=!1,this.scene.add(this.dustP)}post(){let e={type:po};this.rt=new nu(4,4,{...e,samples:4}),this.b1=new nu(4,4,e),this.b2=new nu(4,4,e),this.b3=new nu(4,4,e),this.b4=new nu(4,4,e);let t=(e,t)=>new um({vertexShader:Tx,fragmentShader:`varying vec2 v;`+e,uniforms:t,depthTest:!1,depthWrite:!1});this.qs=new Tm,this.qc=new y1(-1,1,1,-1,0,1),this.qm=new Y(new m_(2,2)),this.qm.frustumCulled=!1,this.qs.add(this.qm),this.mBright=t(`uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);c+=min(texture2D(t,v+o*p).rgb,vec3(4.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.75,1.5,l),1.);}`,{t:{value:null},p:{value:new U}}),this.mBlur=t(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.38).rgb+texture2D(t,v-d*1.38).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`,{t:{value:null},d:{value:new U}}),this.mOut=t(`uniform sampler2D t,b,b2;uniform float T,rew,hurt,flash,low,tn;uniform vec3 tc;uniform vec2 res;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){x*=1.0;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=v;float ln=floor(u.y*res.y/3.);if(rew>0.){float bd=smoothstep(.06,0.,abs(fract(u.y*1.3+T*1.7)-.5)-.02)+smoothstep(.03,0.,abs(fract(u.y*.9-T*2.3)-.5));u.x+=rew*(bd*.02*(h(vec2(ln,floor(T*40.)))-.3)+(h(vec2(ln,floor(T*60.)))-.5)*.0018);}
vec2 c=u-.5;float ca=.0011+rew*.0032+hurt*.006;vec3 o;o.r=texture2D(t,u+c*ca*2.).r;o.g=texture2D(t,u).g;o.b=texture2D(t,u-c*ca*2.).b;o+=texture2D(b,u).rgb*.55+texture2D(b2,u).rgb*.6;
o*=1.-dot(c,c)*.85;o=aces(o);if(rew>0.){float g=dot(o,vec3(.3,.59,.11));o=mix(o,g*vec3(1.18,.92,.62),rew*.55);o+=rew*step(.9965,h(vec2(floor(u.x*res.x/14.),ln+floor(T*30.))))*.5;}
o=mix(o,vec3(1.,.16,.08),(hurt*.38+low*.3)*smoothstep(.18,.62,length(c)));o=mix(o,o*tc*1.7+tc*.05*smoothstep(.1,.7,length(c)),tn);o+=flash;o=pow(o,vec3(1./2.2));o*=.965+.035*sin(v.y*res.y*1.5708);o+=(h(v+fract(T))-.5)*.022;gl_FragColor=vec4(o,1.);}`,{t:{value:null},b:{value:null},b2:{value:null},T:{value:0},rew:{value:0},hurt:{value:0},flash:{value:0},low:{value:0},tn:{value:0},tc:{value:new q},res:{value:new U}})}resize(){let e=innerWidth,t=innerHeight;this.r.setPixelRatio(this.pr),this.r.setSize(e,t,!1);let n=Math.max(2,e*this.pr|0),r=Math.max(2,t*this.pr|0);this.rt.setSize(n,r),this.b1.setSize(n>>2,r>>2),this.b2.setSize(n>>2,r>>2),this.b3.setSize(n>>4,r>>4),this.b4.setSize(n>>4,r>>4),this.mOut.uniforms.res.value.set(e,t),this.asp=e/t,this.cam.aspect=this.asp,this.cam.updateProjectionMatrix()}*build(){let e=this.near(this.sim.room),t=0;for(let n of e)this.ensure(n),yield++t/e.length}near(e){return[e,...e.doors.map(e=>this.sim.W.rooms[e.to])]}ensure(e,t=!1){if(this.used[e.id]=++this.tick,this.rooms[e.id]){if(!t&&this.queue.length){for(let t of this.queue)t.room===e&&this.addEnt(t);this.queue=this.queue.filter(t=>t.room!==e)}return!1}let n=r8(this.sim.W,e,this.scr);if(this.scene.add(n),this.rooms[e.id]=n,t)this.queue.push(...e.ents);else for(let t of e.ents)this.addEnt(t);return!0}release(e){let t=e=>{this.scene.remove(e),e.traverse(e=>{e.isMesh&&!e.geometry.userData.shared&&e.geometry.dispose()})};t(this.rooms[e]),delete this.rooms[e];for(let[n,r]of this.ents)n.room.id===e&&(t(r),this.ents.delete(n));this.queue=this.queue.filter(t=>t.room.id!==e)}stream(e){let t=this.near(this.sim.room);for(let e of t)this.rooms[e.id]&&(this.used[e.id]=++this.tick);for(let t of this.sim.W.list)e(t)&&this.ensure(t);let n=t.find(e=>!this.rooms[e.id]);if(this.queue.length)for(let e of this.queue.splice(0,5))this.addEnt(e);else n&&this.ensure(n,!0);let r=Object.keys(this.rooms);r.length>Sx&&this.release(r.sort((e,t)=>this.used[e]-this.used[t])[0])}addEnt(e){let t=xx(e,this.sim);t&&(this.scene.add(t),this.ents.set(e,t),t.traverse(e=>{e.isMesh&&!e.material.transparent&&(e.castShadow=!0)}))}burst(e,t,n,r,i=7,a={}){for(let o=0;o<n;o++){let n=this.ps[this.pi=(this.pi+1)%this.PN],o=a.dir===void 0?Math.random()*6.283:a.dir+(Math.random()-.5)*(a.arc||1),s=i*(.3+Math.random()*.8);Object.assign(n,{x:e,y:t,z:(Math.random()-.5)*.8+.3,vx:Math.cos(o)*s,vy:Math.sin(o)*s+(a.up||0),vz:(Math.random()-.5)*4,l:(a.life||.6)*(.6+Math.random()*.7),s:(a.size||.13)*(.5+Math.random()),g:a.g??18,r:Math.random()*6}),n.m=n.l,this.pm.setColorAt(this.pi,e5.set(r[Math.random()*r.length|0]).multiplyScalar(a.hot||1))}this.pm.instanceColor.needsUpdate=!0}ring(e,t,n,r=3,i=.35){let a=this.rings.find(e=>e.l<=0)||this.rings[0];a.l=a.ml=i,a.R=r,a.position.set(e,t,.6),a.material.color.set(n),a.visible=!0}event(e){let t=this.sim.p,n=e.x,r=e.y,i=[`#8c3a1c`,`#5b2511`,`#e2622b`],a=[`#efe0c0`,`#cbb48a`,`#e2622b`,`#e7ab3c`,`#2a9d95`];switch(e.type){case`jump`:this.burst(t.x,t.y,6,[`#e8dcc0`,`#cbb48a`],3,{up:1,life:.3});break;case`djump`:this.ring(t.x,t.y+.2,`#ff8adf`,1.4,.3),this.burst(t.x,t.y,10,[`#ff8adf`,`#fff`],5,{g:4,life:.35,hot:1.6});break;case`hook`:this.ring(n,r,`#ffcf5a`,1.6,.28),this.burst(n,r,12,[`#ffcf5a`,`#fff`,`#c56a34`],6,{g:4,life:.3,hot:1.7}),this.shake=Math.max(this.shake,.12);break;case`letgo`:this.burst(t.x,t.y+.5,10,[`#ffcf5a`,`#c56a34`],6,{g:6,life:.35});break;case`slip`:this.burst(n,r,9,e.wet?[`#bfeee0`,`#7fd0b8`]:[`#8d8073`,`#ffd98a`],5,{life:.35,up:1});break;case`soak`:case`shake`:this.burst(t.x,t.y+.8,18,[`#bfeee0`,`#7fd0b8`,`#fff`],7,{up:2,life:.5});break;case`crank`:this.burst(n,r,10,[`#f2b632`,`#efe0c0`],5,{up:2,life:.35}),this.ring(n,r,`#ffcf5a`,.9+e.k*1.2,.3);break;case`winch`:this.ring(n,r,`#ffcf5a`,3,.5),this.burst(n,r,26,[`#ffcf5a`,`#a59a88`,`#fff`],9,{up:3,life:.7,hot:1.4}),this.shake=Math.max(this.shake,.35);break;case`splat`:this.burst(n,r+.2,16,[`#6b3414`,`#8c4a20`,`#a8e05a`],7,{up:3,life:.5}),this.shake=Math.max(this.shake,.12);break;case`puff`:this.burst(n,r,16,[`#b6e06a`,`#f2f7b8`],4,{g:-2,life:.7});break;case`clearAir`:this.burst(n,r,22,[`#b6e06a`,`#f2f7b8`,`#fff`],10,{g:0,life:.4});break;case`land`:e.v>9&&this.burst(t.x,t.y,7,[`#e8dcc0`,`#cbb48a`],4,{up:1,life:.35});break;case`dash`:this.burst(t.x,t.y+.6,14,[`#7fe6ff`,`#fff`],7,{dir:t.dashDir>0?Math.PI:0,arc:.8,g:0,life:.35,hot:1.7}),this.shake=Math.max(this.shake,.12);break;case`crate`:this.burst(n,r,20,a,8,{up:3}),this.shake=Math.max(this.shake,.1);break;case`reel`:e.n>1?this.burst(n,r,e.n*2,[`#ffdf8a`,`#ff8a3c`],5,{up:4,hot:1.6}):this.burst(n,r,4,[`#ffdf8a`],3,{g:2,life:.3,size:.08,hot:1.8});break;case`kill`:this.burst(n,r,24,[...i,`#ffb23c`,`#efe0c0`],10,{up:3}),this.ring(n,r,`#ffb23c`,2.2,.28),this.shake=Math.max(this.shake,.2);break;case`stomp`:this.burst(n,r,8,[`#fff`,`#ffd98a`],6,{hot:1.5,life:.3});break;case`boom`:this.burst(n,r,46,[`#ffd98a`,`#ff8a3c`,`#ff4a24`,`#3a2620`],15,{up:4,hot:2,size:.22,life:.8}),this.ring(n,r,`#ff8a3c`,4.5,.4),this.shake=.7,this.fxs.flash=.25;break;case`hurt`:this.fxs.hurt=1,this.shake=.5,this.dekki.hurtF=!0,this.burst(t.x,t.y+.6,14,[`#ff5a3c`,`#fff`,`#efe0c0`],9,{hot:1.4});break;case`dying`:this.fxs.hurt=1.4,this.shake=.6;break;case`dead`:this.burst(t.x,t.y+.6,40,[...a,...i],11,{up:5,life:1});break;case`deflect`:this.ring(n,r,`#7fe6ff`,1.8,.25),this.burst(n,r,12,[`#7fe6ff`,`#fff`],9,{hot:1.8,life:.3}),this.shake=Math.max(this.shake,.15);break;case`pop`:this.burst(n,r,6,[`#ff8adf`,`#fff`],4,{hot:1.4,life:.25,g:0});break;case`clang`:this.burst(n,r,12,[`#fff`,`#ffd98a`],9,{hot:2,life:.3}),this.shake=.15;break;case`boing`:this.ring(n,r,`#3fe0cf`,1.6,.3);break;case`press`:this.burst(n,r,10,[`#cbb48a`,`#8d8073`],6,{up:1}),Math.abs(n-t.x)<10&&(this.shake=Math.max(this.shake,.16));break;case`deck`:for(let e=0;e<3;e++)this.ring(n,r+1,`#6dffb0`,2+e*1.6,.5+e*.2);this.burst(n,r,26,[`#6dffb0`,`#fff`],6,{g:-4,life:.9,hot:1.5});break;case`ability`:case`cell`:case`log`:this.ring(n,r,`#fff`,5,.6),this.burst(n,r,36,[`#ffd98a`,`#7fe6ff`,`#ff8adf`,`#fff`],9,{g:2,life:1,hot:1.7}),this.fxs.flash=.2;break;case`drop`:{let t=ei[e.k].col;for(let e=0;e<3;e++)this.ring(n,r,t,2.4+e*1.7,.3+e*.1);this.burst(n,r,60,[t,`#fff`,t],17,{g:3,life:.9,hot:2,size:.18}),this.fxs.flash=.4,this.shake=.8,this.punch=1;break}case`wave`:this.ring(n,r,`#ff8a3c`,e.r*1.05,.45),this.ring(n,r,`#ffd98a`,e.r*.8,.4),this.burst(n,r,34,[`#e2622b`,`#ffd98a`,`#efe0c0`],20,{g:0,life:.5,hot:1.7}),this.shake=.9;break;case`dropReady`:this.ring(t.x,t.y+.6,ei[e.k].col,4.5,.7),this.ring(t.x,t.y+.6,`#fff`,2.5,.5);break;case`shield`:this.ring(t.x,t.y+.6,`#3fe0cf`,1.8,.5);break;case`scarf`:case`gotTrack`:case`spool`:case`mod`:this.ring(n,r,`#6dffb0`,5,.6),this.burst(n,r,36,[`#6dffb0`,`#ffd98a`,`#fff`],9,{g:2,life:1,hot:1.7}),this.fxs.flash=.15;break;case`guard`:this.ring(t.x,t.y+.6,`#3fe0cf`,2.6,.4),this.burst(t.x,t.y+.6,18,[`#3fe0cf`,`#fff`],8,{g:0,life:.4,hot:1.7});break;case`echo`:this.ring(n,r,`#3d7fd0`,2,.3),this.burst(n,r,16,[`#7fb4ff`,`#fff`],9,{g:0,life:.3,hot:1.6});break;case`ghost`:break;case`comet`:this.burst(n,r,10,[`#a78bff`,`#fff`],5,{g:0,life:.4,hot:1.8});break;case`clickOn`:this.burst(n,r,8,[`#ffc04a`,`#fff`],5,{g:0,life:.22,hot:1.8});break;case`flow`:this.ring(t.x,t.y+.6,[`#6dffb0`,`#ffb23c`,`#ff4a36`][e.v-1]||`#ff4a36`,1.6+e.v*.8,.4),this.burst(t.x,t.y+.8,8+e.v*6,[`#6dffb0`,`#ffb23c`,`#fff`],6,{g:0,life:.5,hot:1.8});break;case`spawn`:this.ring(n,r,`#ff5a3c`,1.8,.4),this.burst(n,r,14,[`#ff5a3c`,`#fff`],6,{g:0,life:.5,hot:1.5});break;case`slam`:this.shake=.9,this.burst(n,r,40,[`#cbb48a`,`#ff8a6a`,`#5b2511`],13,{up:4,life:.8}),this.ring(n,r+.3,`#ff8a6a`,5,.4);break;case`bossHit`:this.burst(n,r,26,[`#fff`,`#ffb23c`,`#ff4a36`],12,{hot:2}),this.shake=.35,this.fxs.flash=.08;break;case`bossDead`:this.shake=1.4,this.fxs.flash=.5;break;case`safe`:case`respawn`:this.fxs.flash=.12,this.ring(t.x,t.y+.6,`#ffb23c`,2,.4);break;case`rewEnd`:this.ring(t.x,t.y+.6,`#ffb23c`,2.4,.35);break;case`switch`:this.ring(n+.5,r+.6,`#6dffb0`,2,.4);break;case`crack`:this.burst(n+1,r+.3,6,[`#cbb48a`],3)}}shot(e,t,n,r){let i=this.r,a=new nu(n,r,{type:fo,samples:4}),o=new Float32Array(n*r*4);i.setRenderTarget(a),i.render(e,t),i.readRenderTargetPixels(a,0,0,n,r,o),i.setRenderTarget(null),a.dispose();let s=document.createElement(`canvas`);s.width=n,s.height=r;let c=s.getContext(`2d`),l=c.createImageData(n,r),u=e=>(e=Math.max(0,e),255*Math.min(1,e*(2.51*e+.03)/(e*(2.43*e+.59)+.14))**(1/2.2));for(let e=0;e<r;e++)for(let t=0;t<n;t++){let i=(e*n+t)*4,a=((r-1-e)*n+t)*4;l.data[a]=u(o[i]),l.data[a+1]=u(o[i+1]),l.data[a+2]=u(o[i+2]),l.data[a+3]=255}return c.putImageData(l,0,0),s.toDataURL(`image/jpeg`,.86)}portrait(e){if(this.pc??={},this.pc[e])return this.pc[e];let t=this.sim,n=ct[lt[e]?.zone||`core`].palette,r=e===`boss`,i=t.W.list.find(t=>t.zone===(lt[e]?.zone||`core`)&&!t.gray),a=r?{...t.boss,x:0,y:0,on:!0,dead:!1,mode:`idle`,k:0,flash:0,beam:null,waves:[],bombs:[],phase:0}:{type:e,x:0,y:0,id:`portrait`,room:i};r||(t.initEnt(a,i),a.dir=1,a.t=0);let o=new Tm;o.background=new q(n.bg===`#000`?`#15122a`:n.bg);{let e=new l6;e.quad([-9,-.02,3],[9,-.02,3],[9,-.02,-4],[-9,-.02,-4],`#8d6a48`),r||o.add(Q(e));for(let[e,t,i]of[[.9,n.lip,.34],[.52,n.acc2,.2],[.28,n.acc,.12]]){let n=new l6;n.quad([-9,e*(r?1.6:1),-3],[9,e*(r?1.6:1),-3],[9,e*(r?1.6:1)+i,-3],[-9,e*(r?1.6:1)+i,-3],t),o.add(Q(n,u6.glow,!1))}}o.environment=this.scene.environment,o.environmentIntensity=.5;let s=new x1(`#ffe2bd`,3.2);s.position.set(-3,5,6),o.add(s,new l1(`#ffd9ae`,`#3a1d14`,1.5));let c=xx(a,t);c.userData.up(.4,.016),c.visible=!0,o.add(c),c.updateMatrixWorld(!0);let l=new au;c.traverse(e=>{if(e.isMesh&&e.visible&&!e.material.transparent){let t=!0;for(let n=e;n;n=n.parent)n.visible||(t=!1);t&&l.expandByObject(e)}});let u=l.getCenter(new W),d=l.getSize(new W),f=new hm(26,4/3,.1,60),p=Math.max(d.y,d.x*.75)*1.12/Math.tan(13*Math.PI/180)/2+d.z*.5;return f.position.set(u.x+p*.22,u.y+p*.14,u.z+p),f.lookAt(u),this.pc[e]=this.shot(o,f,480,360)}dekkiPic(){let e=new Tm,t=this.dekki,n=this.sim,r=[[t.g,t.g.parent],[t.tail,t.tail.parent],[t.looks.world,t.looks.world.parent]],i={...n.p,x:0,y:0,vx:0,vy:0,face:1,ground:!0,state:`play`,spinT:0,dashT:0,inv:0,hook:null,wet:0},a=n.hist,o=n.shield;e.background=new q(`#5a3422`);{let t=new l6;t.quad([-9,-.02,3],[9,-.02,3],[9,-.02,-4],[-9,-.02,-4],`#8d6a48`),e.add(Q(t))}e.environment=this.scene.environment,e.environmentIntensity=.5;let s=new x1(`#ffe2bd`,3.2);s.position.set(-3,5,6),e.add(s,new l1(`#ffd9ae`,`#3a1d14`,1.5)),n.hist=n.has(`echo`)?[...Array(30)].map((e,t)=>[-1.5+t*.05,0,0,0,1,1,!0,0]):[],n.shield=n.has(`cancel`);for(let[t]of r)e.add(t);for(let e=0;e<40;e++)t.update(i,0,0,.016,.4+e*.016,n);let c=new hm(26,4/3,.1,60);c.position.set(1,1.1,5.4),c.lookAt(-.1,.82,0);let l=this.shot(e,c,440,330);for(let[e,t]of r)t.add(e);return n.hist=a,n.shield=o,t.tp.forEach(e=>{e.x=e.px=n.p.x,e.y=e.py=n.p.y+.8}),l}scenePic([e,t,n,r],i){let a=this.sim.W.rooms[e];this.ensure(a);let o=new hm(32,16/9,1,120),s=a.x+t,c=a.y+n,l=[],u=this.sim.boss,d={on:u.on,dead:u.dead,mode:u.mode,y:u.y,x:u.x};i&&Object.assign(u,{on:!0,dead:!1,mode:`idle`,x:u.x0,y:u.y0});for(let[t,n]of this.ents)t.room.id===e&&n.userData.up(1,0);let f=(e,t)=>{l.push([e,e.visible]),e.visible=t};for(let t in this.rooms)f(this.rooms[t],t===e);for(let[t,n]of this.ents)f(n,n.visible&&t.room.id===e||t.room.id===e&&![`laser`,`crate`,`log`,`track`,`mod`,`spool`,`cell`,`ability`].includes(t.type)&&!t.dead);f(this.dekki.g,!1),f(this.dekki.tail,!1),f(this.pm,!1);let p=this.space.position.clone(),m=this.sun.target.position.clone(),h=this.sun.position.clone(),g=ct[a.zone].palette,_=this.scene.fog.color.clone();this.scene.fog.color.set(g.fog);let v=[this.hemi.color.clone(),this.hemi.groundColor.clone(),this.sun.color.clone(),this.sun.intensity,this.hemi.intensity];this.hemi.color.set(g.amb),this.hemi.groundColor.set(g.gnd),this.sun.color.set(g.key),this.sun.intensity=g.sun,this.hemi.intensity=g.hemi,this.space.position.set(s*.94,c*.92+1,-20),this.sun.target.position.set(s,c,0),this.sun.position.set(s-9,c+15,19),o.position.set(s,c+1,r*1.35),o.lookAt(s,c-.3,0);let y=this.shot(this.scene,o,640,360);return l.reverse().forEach(([e,t])=>{e.visible=t}),this.space.position.copy(p),this.sun.target.position.copy(m),this.sun.position.copy(h),this.scene.fog.color.copy(_),this.hemi.color.copy(v[0]),this.hemi.groundColor.copy(v[1]),this.sun.color.copy(v[2]),this.sun.intensity=v[3],this.hemi.intensity=v[4],Object.assign(u,d),y}frame(e,t,n,r={}){let i=this.sim,a=i.p,o=r.prev||a,s=Math.hypot(a.x-o.x,a.y-o.y)>2.5,c=s?a.x:o.x+(a.x-o.x)*e,l=s?a.y:o.y+(a.y-o.y)*e,u=i.room,d=ct[u.zone].palette;if(this.zoneSet!==u.zone){let e=this.zoneSet?Math.min(1,t*3):1;for(let[t,n]of[[this.scene.fog.color,d.fog],[this.hemi.color,d.amb],[this.hemi.groundColor,d.gnd],[this.sun.color,d.key],[this.dustP.material.color,d.acc]])t.lerp(e5.set(n),e);this.sun.intensity+=(d.sun-this.sun.intensity)*e,this.hemi.intensity+=(d.hemi-this.hemi.intensity)*e,((this.zk=(this.zk||0)+t)>2.5||e===1)&&(this.zoneSet=u.zone,this.zk=0)}let f=r.title?.62:i.inBossFight?1.36:u.gravity<1?1.3:u.id===`arena`?1.24:u.id===`archive`&&a.x<u.x+40?1.32:u.W>60||u.H>34?1.14:1.06,p=a.state===`rew`?1.16:1;this.punch=Math.max(0,(this.punch||0)-t*2.5),this.zoom+=(f*p*(1-this.punch*.14)-this.zoom)*Math.min(1,t*(p>1?6:2.4));let m=Math.max(1,1.45/this.asp),h=wx*this.zoom*m,g=Math.tan(Cx*Math.PI/360)*h,_=g*this.asp,v=(e,t,n)=>t>n?(t+n)/2:Math.min(n,Math.max(t,e));this.scene.fog.near=h+4,this.scene.fog.far=h+52,this.look=(this.look||0)+(a.face*1.7+a.vx*.09-(this.look||0))*Math.min(1,t*2.2);let y=v(c+this.look,u.x+_-.2,u.x+u.W-_+.2),b=v(l+1.7+(a.vy<-14?-1.6:0),u.y+g-.4,u.y+u.H-g+.4);r.title&&(y=c+_*(this.asp>1?-.36:0),b=l+(this.asp>1?2:-.2));let x=Math.hypot(y-this.cx,b-this.cy)>34,S=x?1:1-Math.exp(-t*7.5),C=x?1:1-Math.exp(-t*(a.ground?6:5));this.cx+=(y-this.cx)*S,this.cy+=(b-this.cy)*C,r.title||(l-this.cy>g*.62&&(this.cy=l-g*.62),this.cy-l>g*.62&&(this.cy=l+g*.62)),this.shake=Math.max(0,this.shake-t*2.4);let w=this.shake**2*.7*!this.noShake,T=(Math.random()-.5)*w,E=(Math.random()-.5)*w,D=Math.sin(n*.3)*.12;this.cam.position.set(this.cx+T+D+(r.title?1.4:0),this.cy+1.5+E,h),this.cam.lookAt(this.cx+T,this.cy-.05+E,0),this.sun.target.position.set(this.cx,this.cy,0),this.sun.position.set(this.cx-9,this.cy+15,19),this.space.position.set(this.cx*.94,this.cy*.92+1,-20),this.space.userData.planet.rotation.y=n*.02,this.dustP.position.set(this.cx,this.cy,0),this.dustP.rotation.z=Math.sin(n*.05)*.1;let O=e=>e.x<this.cx+_+5&&e.x+e.W>this.cx-_-5&&e.y<this.cy+g+4&&e.y+e.H>this.cy-g-4;r.title&&this.first||(this.stream(O),this.first=!0);for(let e in this.rooms){let t=this.rooms[e],r=O(t.userData.room);if(t.visible=r,r)for(let[e,r]of t.userData.anim)e.rotation.z=-n*r*(a.state===`rew`?-3:1)}for(let e of i.live)this.ents.has(e)||this.addEnt(e);for(let[e,r]of this.ents){if(e.id.startsWith(`wave:`)&&!i.live.includes(e)){this.scene.remove(r),this.ents.delete(e);continue}let a=O(e.room);if(r.visible=a,a){let e=r.userData;r.visible=!0,e.up(n,t)}}let k=this.mt;this.reels.forEach((e,t)=>{!i.got(e.id)&&O(e.room)?(this.eu.set(0,n*2.6+e.x*.7,0),k.compose(this.v.set(e.x,e.y+Math.sin(n*3+e.x)*.07,0),this.q.setFromEuler(this.eu),this.sv.set(1,1,1))):k.makeScale(0,0,0),this.reelM.setMatrixAt(t,k)}),this.reelM.instanceMatrix.needsUpdate=!0,this.ps.forEach((e,r)=>{if(e.l>0){e.l-=t,e.vy-=e.g*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;let r=e.s*Math.min(1,e.l/e.m*2);this.eu.set(e.r+n*5,e.r,n*7),k.compose(this.v.set(e.x,e.y,e.z),this.q.setFromEuler(this.eu),this.sv.set(r,r,r))}else k.makeScale(0,0,0);this.pm.setMatrixAt(r,k)}),this.pm.instanceMatrix.needsUpdate=!0,this.orbs.forEach((e,t)=>{let r=i.shots[t];if(e.visible=!!r,r){e.position.set(r.x,r.y,.2),e.rotation.z=n*9;let t=r.ref?`#7fe6ff`:`#ff6adf`;e.userData.s.material.color.set(t),e.userData.s.material.opacity=.6+Math.random()*.4}}),this.rings.forEach(e=>{if(e.l>0){e.l-=t;let n=1-e.l/e.ml;e.scale.setScalar(.2+e.R*t5(n)),e.material.opacity=1-n,e.visible=e.l>0}});let A=i.hist,ee=a.state===`rew`||a.state===`dying`||a.state===`hazard`;for(let e=0;e<64;e++){let t=ee&&i.abil.rew?A[A.length-1-e*3]:null;t?k.makeTranslation(t[0],t[1]+.6,-.3).scale(this.sv.setScalar(1-e/80)):k.makeScale(0,0,0),this.trail.setMatrixAt(e,k)}this.trail.instanceMatrix.needsUpdate=!0,this.dekki.update(a,c,l,t,n,i),wb.noise.map.offset.set(Math.random(),Math.random()),wb.fall.map.offset.y=n*1.7,wb.water.map.offset.x=n*.05,a.wet>0&&Math.random()<t*26&&this.burst(c+(Math.random()-.5)*.7,l+.8,1,[`#bfeee0`,`#7fd0b8`],1.5,{g:16,life:.5,size:.1}),wb.conv[1].map.offset.x=-n*1.4,wb.conv[-1].map.offset.x=-n*1.4,this.scT=(this.scT||0)+t,this.scT>.05&&(this.scT=0,this.scr.up(n));let j=this.fxs;j.rew+=((a.state===`rew`?.5:0)-j.rew)*Math.min(1,t*18),j.rew<.01&&(j.rew=0),j.hurt=Math.max(0,j.hurt-t*2.6),j.flash=Math.max(0,j.flash-t*1.6),j.low=a.hp===1&&a.state===`play`?.5+.4*Math.sin(n*5):0;let M=this.r,te=(e,t)=>{this.qm.material=e,M.setRenderTarget(t),M.render(this.qs,this.qc)};M.setRenderTarget(this.rt),M.render(this.scene,this.cam),this.mBright.uniforms.t.value=this.rt.texture,this.mBright.uniforms.p.value.set(1/this.rt.width,1/this.rt.height),te(this.mBright,this.b1);let ne=(e,t,n,r)=>{let i=this.mBlur.uniforms;i.t.value=e.texture,i.d.value.set(1/n,0),te(this.mBlur,t),i.t.value=t.texture,i.d.value.set(0,1/r),te(this.mBlur,e)};ne(this.b1,this.b2,this.b1.width,this.b1.height),this.mBlur.uniforms.t.value=this.b1.texture,this.mBlur.uniforms.d.value.set(1/this.b1.width,0),te(this.mBlur,this.b3),ne(this.b3,this.b4,this.b3.width,this.b3.height),ne(this.b3,this.b4,this.b3.width/2,this.b3.height/2);let re=this.mOut.uniforms;re.t.value=this.rt.texture,re.b.value=this.b1.texture,re.b2.value=this.b3.texture,re.T.value=n%100,re.rew.value=j.rew,re.hurt.value=Math.min(1,j.hurt),re.flash.value=j.flash,re.low.value=j.low;{let e=i.drop,n=e&&{lull:.7,cancel:.45,up:.22,magnet:.3,echo:.35}[e.k]||0;j.tn=(j.tn||0)+(n-(j.tn||0))*Math.min(1,t*7),e&&re.tc.value.set(ei[e.k].col),re.tn.value=j.tn,e?.k===`up`&&this.burst(a.x-a.face*.4,a.y+.5,2,[`#ffcf5a`,`#ff8a3c`,`#fff`],5,{dir:a.face>0?Math.PI:0,arc:.9,g:0,life:.4,hot:2,size:.16})}te(this.mOut,null),r.noAdapt||(this.ft+=(Math.min(100,t*1e3)-this.ft)*.04,this.ft>21?(this.slow+=t,this.slow>1.6&&this.pr>.6&&(this.pr=Math.max(.6,this.pr*.8),this.pr<1&&(this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.resize(),this.slow=0,this.ft=16)):this.slow=0)}},e5=new q,t5=e=>1-(1-e)**3,n5=1/60,r5=0,i5=0,a5=0,o5=0,s5=0,c5=0,l5=0,u5=0,d5={x:0,y:0},f5={kill:.055,bossHit:.06,hurt:.09,boom:.05,clang:.04,deflect:.04,drop:.13};function p5(t){let{sim:n,ren:r}=c,i=n.save;switch(an(t.type,t),r.event(t),wr[t.type]&&Er(...wr[t.type]),o5=Math.max(o5,f5[t.type]??0),t.type){case`rewEnd`:s5=.45;break;case`room`:mn(n.boss.on?`boss`:t.room.zone),t.fresh!==!1&&ri(t.room.name,ct[t.room.zone].tag+(t.room.gray?` · 회색 맵`:``));break;case`dying`:p(`#rewp`).hidden=!t.can;break;case`rewStart`:p(`#rewp`).hidden=!0;break;case`dead`:p(`#rewp`).hidden=!0,p(`#fade`).className=`on`,u();break;case`respawn`:p(`#fade`).className=``,ri(`되감아서 다시`,`쓰러진 횟수 ${i.deaths}`);break;case`deck`:u(),ri(`녹음 완료`,`이 지점에 저장했다`);break;case`ability`:{u();let n=e[t.a];setTimeout(()=>ea({kind:t.a,title:n.name,sub:n.keyName,body:n.planned?n.desc:n.quote,act:n.planned?void 0:n.act,twice:t.a===`dbl`}),420);break}case`gotTrack`:{u();let e=t.k,r=ei[e];setTimeout(()=>ea({kind:`log`,title:`새 곡 “${r.name}”`,sub:`${r.len}분`,body:`${r.look}: ${r.passive}.`+(n.has(e)?``:` 테이프가 모자라 보관해 두었다. 재생 덱에서 바꿔 끼울 수 있다.`)}),300);break}case`mod`:{u();let e=oi[t.k];setTimeout(()=>ea({kind:`mod`,title:e.name,sub:e.gives,body:e.desc,act:e.act}),420);break}case`log`:u(),setTimeout(()=>ea({kind:`log`,title:li[t.n][0],sub:`녹음 ${t.n+1} / ${li.length}`,body:li[t.n][1]}),300);break;case`spool`:u(),ri(`테이프 연장: C-${i.mix.cap}`,`곡을 더 끼울 수 있다`,`good`);break;case`scarf`:u(),ri(`목도리 +1초`,`감긴 만큼 되감을 수 있다`,`good`);break;case`cell`:u(),ri(`배터리 칸 +1`,`최대 체력이 늘었다`,`good`);break;case`heal`:ri(`배터리 +1`,t.why===`blank`?`맞은 자리에 덮어썼다`:`릴 충전 완료`,`good`);break;case`guard`:ri(`노이즈 캔슬`,`피해를 막았다`,`good`);break;case`hard`:ri(`${lt[t.kind].text.name}: 하이 바이어스`,`네가 익숙해진 만큼 이쪽도 빨라졌다. 릴 +3`,`bad`);break;case`codex`:{let e=lt[t.kind]?.text;e&&ri(t.n===1?`도감 기록: ${e.name}`:`${e.name}의 뒷이야기 해제`,t.n===1?e.def:`적 도감에서 읽을 수 있다`);break}case`lock`:ri(`격벽 폐쇄`,`전부 지워야 열린다`,`bad`);break;case`unlock`:ri(`격벽 해제`,`챔버가 열렸다`,`good`),u();break;case`bossStart`:mn(`boss`),ri(`소거 헤드 NULL`,`“아무도 듣지 않는 소리는 없는 소리다.”`,`bad`);break;case`bossDead`:u(),mn(`end`),setTimeout(fa,3300)}}function m5(){let{sim:e}=c,t=_r(),n=e.p;if(e.jumpHeld=t.jump,t.mixP&&e.save.mods.mixer&&n.state===`play`&&n.ground&&e.room.ents.some(e=>e.type===`deck`&&e.near))return sa();d5.x=n.x,d5.y=n.y,e.step(t,n5);for(let t of[...e.events])p5(t);let r=e.p;r.ground&&Math.abs(r.vx)>2&&r.state===`play`&&(l5+=Math.abs(r.vx)*n5)>1.5&&(l5=0,an(`step`)),r.state!==`dying`&&(p(`#rewp`).hidden=!0);let i=p(`#rewbar`),a=r.state===`rew`;i.hidden===a&&(i.hidden=!a),a&&(p(`#rewsec`).textContent=(e.rewBack/60).toFixed(1),p(`#rewfill`).style.width=`${100*e.rewBack/Math.max(1,e.rewMax)}%`);let o=e.room.ents.find(e=>e.type===`door`&&e.openT>0);o&&Math.floor(o.openT*5)!==Math.floor((o.openT+n5)*5)&&an(`tick`)}function h5(e){requestAnimationFrame(h5);let t=Math.min(.1,(e-i5)/1e3||.016),n=c.mode===`play`&&!c.overlay,r=!!c.overlay&&c.mode===`play`;if(i5=e,gr(),St(r&&!c.overlay?.card),r||(a5+=t),n){if(s5=Math.max(0,s5-t),o5>0)o5-=t;else{r5+=t*(1-.6*Math.min(1,s5/.3));let e=0;for(;r5>=n5&&e++<6&&(r5-=n5,m5(),!(o5>0||c.overlay)););e>6&&(r5=0)}(c5+=t)>10&&(c5=0,u()),++u5%3==0&&ai()}c.ren.frame(c.mode===`play`?Math.min(1,r5/n5):1,r?1e-4:t,a5,{prev:d5,title:c.mode===`title`||c.mode===`boot`,noAdapt:r||document.hidden})}function g5(e,t){let n=e.save,r=e=>(t.get(e)??``).split(`,`).filter(Boolean);for(let e of r(`abil`))n.abil[e]=1;for(let e of r(`mods`))for(let t of e===`all`?Object.keys(oi):[e])n.mods[t]=1;let i=r(`songs`);if(i.length){n.mods.mixer=1,n.mix.cap=90;for(let e of i)n.mix.own[e]=1,n.mix.order.includes(e)||n.mix.order.push(e)}for(let e of[`move`,`jump`,`spin`,`dash`,`rew`,`dbl`])n.used[e]=1;let a=e.W.rooms[t.get(`room`)??``];if(a){let[r,i]=t.get(`at`)?.split(`,`).map(Number)??[a.doors[0].at[0]-a.x,a.doors[0].at[1]-a.y];Object.assign(e.p,{x:a.x+r,y:a.y+i,safe:[a.x+r,a.y+i]}),e.room=a,e.resetRoom(a),n.visited[a.id]=1}e.flow=Number(t.get(`flow`)??0)}(async function(){let e=()=>new Promise(e=>setTimeout(e,0)),t=p(`#bar`),n=new URLSearchParams(location.search),r=n.has(`room`)||n.has(`abil`);await Promise.race([Promise.all([document.fonts.load(`20px Galmuri11`,`점프`),document.fonts.load(`20px Michroma`,`C`)]),new Promise(e=>setTimeout(e,4e3))]);let i=r?null:l(),a=c.sim=new Sa(i);r&&g5(a,n),Object.assign(d5,{x:a.p.x,y:a.p.y}),t.style.width=`15%`,await e();let o=c.ren=new Ex(p(`#cv`),a);ta();for(let n of o.build())t.style.width=`${15+n*80}%`,await e();o.r.compile(o.scene,o.cam),br(),Object.assign(cr,{pause:ia,map:oa,archive:()=>la(),toast:ri}),addEventListener(`resize`,()=>o.resize()),document.addEventListener(`visibilitychange`,()=>{wt(document.hidden),document.hidden&&c.mode===`play`&&!c.overlay&&ia()}),En(),h(`title`);let s=p(`#start`),u=p(`#fresh`),f=!!i&&(!!i.deck||Object.keys(i.got).length>0);f&&(s.textContent=`이어서 하기`,u.hidden=!1);let m=()=>{h(`play`),vr(),ri(c.sim.room.name,ct[c.sim.room.zone].tag)},g=e=>{_t(),ta(),an(`deck`),e&&f?(d(),location.reload()):(mn(a.room.zone),f||r?m():function(e){da([`디지털 기록은 하룻밤에 0이 됐다. 명령 하나가 모든 사본을 지웠다.`,`선반 위의 테이프만 남았다. 테이프는 하나씩 손에 넣어야 지울 수 있으니까.`,`방송국 C-90. 한쪽 면에 45분, 양면 90분. 남은 목소리는 이제 손으로 나른다.`,`배달 로봇 데키의 가슴 안에서, 마지막 테이프가 돌고 있다.`],``,`출발`,()=>{an(`respawn`),wi(),e()})}(m),ai())};s.onclick=()=>g(!1),u.onclick=()=>g(!0),s.focus({preventScroll:!0}),document.querySelectorAll(`.padnote`).forEach(e=>{e.textContent=ur()}),i5=performance.now(),requestAnimationFrame(h5),Object.assign(window,{game:{app:c,sim:a,ren:o,tick:m5,onEvent:p5,openMap:oa,openMix:sa,openPause:ia,openArchive:la,close:wi,setMode:h,drawHud:ai}})})().catch(e=>{console.error(e),p(`#err`).hidden=!1,p(`#err`).textContent=`3D 화면을 시작하지 못했습니다. WebGL을 켠 최신 브라우저에서 다시 열어 주세요. (${e.message})`});