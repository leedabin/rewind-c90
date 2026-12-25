/** 카메라, 조명, 후처리, 파티클. 방과 물체의 모델은 가까워질 때 만들고 멀어지면 버린다. */
import type { GameEvent } from '../engine/events.ts';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { Sim } from '../game/sim.ts';
import type { Ent, Pt, Room } from '../engine/types.ts';
import { thingOf } from '../things/index.ts';
import { SONGS, songOf } from '../songs/index.ts';
import { ENEMIES, ZONES } from '../zones/index.ts';
import { Dekki } from './dekki.ts';
import { makeEnt } from './entity.ts';
import { Builder, MAT, mesh, rng, screens } from './kit.ts';
import { addMat, glowSprite, reelB } from './parts.ts';
import { initWorldMats, mats } from './mats.ts';
import { buildRoom } from './room.ts';
import { K } from '../engine/constants.ts';
import { buildSpace, LOOK } from './sky.ts';
import { MINIS } from '../zones/minis/index.ts';
/** 동시에 들고 있을 방의 수 */
const KEEP = 16;
const FOV = 32,
  DIST = 21.6;
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Renderer {
  [k: string]: any;
  sim: Sim;
  constructor(cv: HTMLCanvasElement, sim: Sim) {
    this.sim = sim;
    const R = (this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' }));
    R.shadowMap.enabled = true;
    R.shadowMap.type = THREE.PCFSoftShadowMap;
    R.autoClear = true;
    this.scene = new THREE.Scene();
    this.cam = new THREE.PerspectiveCamera(FOV, 16 / 9, 1, 120);
    this.cx = sim.p.x;
    this.cy = sim.p.y + 2;
    this.zoom = 1;
    this.shake = 0;
    this.fxs = { rew: 0, hold: 0, hurt: 0, flash: 0, low: 0 };
    const pm = new THREE.PMREMGenerator(R);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.32;
    this.hemi = new THREE.HemisphereLight('#ffd9ae', '#3a1d14', 1.15);
    this.sun = new THREE.DirectionalLight('#ffe2bd', 2.7);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const s = this.sun.shadow.camera;
    s.left = -20;
    s.right = 20;
    s.top = 15;
    s.bottom = -15;
    s.near = 2;
    s.far = 60;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.hemi, this.sun, this.sun.target);
    this.scene.fog = new THREE.Fog('#2a1712', 26, 74);
    this.scene.background = new THREE.Color('#0b0608');
    initWorldMats();
    this.scr = screens();
    this.space = buildSpace();
    this.scene.add(this.space);
    this.rooms = {};
    this.used = {};
    this.tick = 0;
    this.queue = [];
    this.ents = new Map();
    this.dekki = new Dekki(this.scene);
    // 릴 (수집품)
    const all = (this.reels = sim.W.list.flatMap(r => r.reels.map(q => ({ ...q, room: r }))));
    this.reelM = new THREE.InstancedMesh(
      reelB(new Builder(), 0.3, 0, '#ffdf8a', '#e2622b', 0.13).geo(),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.2, emissive: '#ff8a2a', emissiveIntensity: 0.28 }),
      all.length,
    );
    this.reelM.castShadow = true;
    this.reelM.frustumCulled = false;
    this.scene.add(this.reelM);
    // 파티클
    this.PN = 420;
    this.ps = [...Array(this.PN)].map(() => ({ l: 0 }));
    this.pi = 0;
    this.pm = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), this.PN);
    this.pm.frustumCulled = false;
    this.pm.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < this.PN; i++) this.pm.setColorAt(i, new THREE.Color('#fff'));
    this.scene.add(this.pm);
    this.orbs = [...Array(24)].map(() => {
      const g = new THREE.Group(),
        o = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 1), new THREE.MeshBasicMaterial({ color: '#ffc9f2' })),
        s = glowSprite('#ff6adf', 1.9, 0.8);
      g.add(o, s);
      g.userData.s = s;
      g.visible = false;
      this.scene.add(g);
      return g;
    });
    this.rings = [...Array(10)].map(() => {
      const m = new THREE.Mesh(
        new THREE.RingGeometry(0.8, 1, 40),
        new THREE.MeshBasicMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
      );
      m.visible = false;
      (m as any).l = 0;
      this.scene.add(m);
      return m;
    });
    this.dust();
    this.trail = new THREE.InstancedMesh(new THREE.BoxGeometry(0.13, 0.13, 0.13), new THREE.MeshBasicMaterial({ color: '#ffb23c' }), 64);
    this.trail.frustumCulled = false;
    this.scene.add(this.trail);
    this.mt = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.v = new THREE.Vector3();
    this.sv = new THREE.Vector3();
    this.eu = new THREE.Euler();
    this.post();
    this.pr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.resize();
    this.ft = 16;
    this.slow = 0;
    this.zoneSet = 0;
  }
  dust() {
    const r = rng(8),
      n = 150;
    this.dustB = Array.from({ length: n }, () => [r() * 36, r() * 22, -3 + r() * 5, 0.5 + r()]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.dustP = new THREE.Points(
      g,
      new THREE.PointsMaterial({ color: '#ffd9ae', size: 0.05, transparent: true, opacity: 0.3, depthWrite: false }),
    );
    this.dustP.frustumCulled = false;
    this.scene.add(this.dustP);
  }
  /** 구역의 공기: 먼지, 쏟아지는 0, 포자, 불티 */
  air(zone, t) {
    const [c, size, o, vx, vy] = LOOK[zone].air,
      m = this.dustP.material,
      A = this.dustP.geometry.attributes.position,
      wrap = (v, w) => ((v % w) + w) % w;
    m.color.set(c);
    m.size = size;
    m.opacity = o;
    this.dustB.forEach(([x, y, z, v], i) => {
      const px = wrap(x + t * vx * v - this.cx + Math.sin(t * 0.5 + i) * 0.4, 36) - 18,
        py = wrap(y + t * vy * v - this.cy, 22) - 11;
      A.setXYZ(i, px, py, z);
    });
    A.needsUpdate = true;
  }
  post() {
    const o: any = { type: THREE.HalfFloatType };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...o, samples: 4 });
    this.b1 = new THREE.WebGLRenderTarget(4, 4, o);
    this.b2 = new THREE.WebGLRenderTarget(4, 4, o);
    this.b3 = new THREE.WebGLRenderTarget(4, 4, o);
    this.b4 = new THREE.WebGLRenderTarget(4, 4, o);
    const M: any = (fs, u) =>
      new THREE.ShaderMaterial({
        vertexShader: VS,
        fragmentShader: 'varying vec2 v;' + fs,
        uniforms: u,
        depthTest: false,
        depthWrite: false,
      });
    this.qs = new THREE.Scene();
    this.qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.qm = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.qm.frustumCulled = false;
    this.qs.add(this.qm);
    this.mBright = M(
      'uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);c+=min(texture2D(t,v+o*p).rgb,vec3(4.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.05,2.2,l),1.);}',
      { t: { value: null }, p: { value: new THREE.Vector2() } },
    );
    this.mBlur = M(
      'uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.38).rgb+texture2D(t,v-d*1.38).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}',
      { t: { value: null }, d: { value: new THREE.Vector2() } },
    );
    this.mOut = M(
      `uniform sampler2D t,b,b2;uniform float T,rew,hold,hurt,flash,low,tn;uniform vec3 tc,gt;uniform float gs,gc;uniform vec2 res;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){x*=1.0;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=v;float ln=floor(u.y*res.y/3.);if(rew>0.){float bd=smoothstep(.06,0.,abs(fract(u.y*1.3+T*1.7)-.5)-.02)+smoothstep(.03,0.,abs(fract(u.y*.9-T*2.3)-.5));u.x+=rew*(bd*.02*(h(vec2(ln,floor(T*40.)))-.3)+(h(vec2(ln,floor(T*60.)))-.5)*.0018);}
if(hold>0.){float tb=smoothstep(.05,0.,abs(u.y-.085));u.x+=hold*tb*(h(vec2(ln,floor(T*24.)))-.5)*.03;}vec2 c=u-.5;float ca=.0011+rew*.0032+hurt*.006;vec3 o;o.r=texture2D(t,u+c*ca*2.).r;o.g=texture2D(t,u).g;o.b=texture2D(t,u-c*ca*2.).b;o+=texture2D(b,u).rgb*.24+texture2D(b2,u).rgb*.13;
o*=1.-dot(c,c)*.6;o*=gt;o=aces(o);{float g0=dot(o,vec3(.3,.59,.11));o=mix(vec3(g0),o,gs);o=clamp((o-.18)*gc+.18,0.,1.);}if(hold>0.){float g=dot(o,vec3(.3,.59,.11));o=mix(o,g*vec3(.82,.97,1.22),hold*.62);float tb=smoothstep(.045,0.,abs(u.y-.085));o+=hold*tb*step(.72,h(vec2(floor(u.x*res.x/22.),ln+floor(T*24.))))*.35;o*=1.-hold*.06*mod(ln,2.);}if(rew>0.){float g=dot(o,vec3(.3,.59,.11));o=mix(o,g*vec3(1.18,.92,.62),rew*.55);o+=rew*step(.9965,h(vec2(floor(u.x*res.x/14.),ln+floor(T*30.))))*.5;}
o=mix(o,vec3(1.,.16,.08),(hurt*.38+low*.3)*smoothstep(.18,.62,length(c)));o=mix(o,o*tc*1.7+tc*.05*smoothstep(.1,.7,length(c)),tn);o+=flash;o=pow(o,vec3(1./2.2));o*=.965+.035*sin(v.y*res.y*1.5708);o+=(h(v+fract(T))-.5)*.022;gl_FragColor=vec4(o,1.);}`,
      {
        t: { value: null },
        b: { value: null },
        b2: { value: null },
        T: { value: 0 },
        rew: { value: 0 },
        hold: { value: 0 },
        hurt: { value: 0 },
        flash: { value: 0 },
        low: { value: 0 },
        tn: { value: 0 },
        tc: { value: new THREE.Color() },
        gt: { value: new THREE.Vector3(1, 1, 1) },
        gs: { value: 1 },
        gc: { value: 1 },
        res: { value: new THREE.Vector2() },
      },
    );
  }
  resize() {
    const w = innerWidth,
      h = innerHeight;
    this.r.setPixelRatio(this.pr);
    this.r.setSize(w, h, false);
    const W = Math.max(2, (w * this.pr) | 0),
      H = Math.max(2, (h * this.pr) | 0);
    this.rt.setSize(W, H);
    this.b1.setSize(W >> 2, H >> 2);
    this.b2.setSize(W >> 2, H >> 2);
    this.b3.setSize(W >> 4, H >> 4);
    this.b4.setSize(W >> 4, H >> 4);
    this.mOut.uniforms.res.value.set(w, h);
    this.asp = w / h;
    this.cam.aspect = this.asp;
    this.cam.updateProjectionMatrix();
  }
  /** 시작할 때는 지금 방과 문으로 이어진 방만 만든다 */
  *build() {
    const L = this.near(this.sim.room);
    let i = 0;
    for (const r of L) {
      this.ensure(r);
      yield ++i / L.length;
    }
  }
  near(r: Room): Room[] {
    return [r, ...r.doors.map(d => this.sim.W.rooms[d.to])];
  }
  /** soon이면 물체는 여러 프레임에 나눠 올린다. 플레이 중 끊김을 줄인다. */
  ensure(r: Room, soon = false) {
    this.used[r.id] = ++this.tick;
    if (this.rooms[r.id]) {
      if (!soon && this.queue.length) {
        for (const e of this.queue) if (e.room === r) this.addEnt(e);
        this.queue = this.queue.filter((e: Ent) => e.room !== r);
      }
      return false;
    }
    const g = buildRoom(this.sim.W, r, this.scr);
    this.scene.add(g);
    this.rooms[r.id] = g;
    if (soon) this.queue.push(...r.ents);
    else for (const e of r.ents) this.addEnt(e);
    return true;
  }
  release(id: string) {
    const free = (o: any) => {
      this.scene.remove(o);
      o.traverse((m: any) => {
        if (m.isMesh && !m.geometry.userData.shared) m.geometry.dispose();
      });
    };
    free(this.rooms[id]);
    delete this.rooms[id];
    for (const [e, g] of this.ents)
      if (e.room.id === id) {
        free(g);
        this.ents.delete(e);
      }
    this.queue = this.queue.filter((e: Ent) => e.room.id !== id);
  }
  /** 한 프레임에 하나씩만 미리 만들고, 오래 안 쓴 방부터 버린다 */
  stream(vis: (r: Room) => boolean) {
    const near = this.near(this.sim.room);
    for (const r of near) if (this.rooms[r.id]) this.used[r.id] = ++this.tick;
    for (const r of this.sim.W.list) if (vis(r)) this.ensure(r);
    const next = near.find(r => !this.rooms[r.id]);
    if (this.queue.length) for (const e of this.queue.splice(0, 5)) this.addEnt(e);
    else if (next) this.ensure(next, true);
    const ids = Object.keys(this.rooms);
    if (ids.length > KEEP) this.release(ids.sort((a, b) => this.used[a] - this.used[b])[0]);
  }
  addEnt(e: Ent) {
    const o = makeEnt(e, this.sim);
    if (o) {
      this.scene.add(o);
      this.ents.set(e, o);
      o.traverse((m: any) => {
        if (m.isMesh && !m.material.transparent) m.castShadow = true;
      });
    }
  }
  burst(x, y, n, cols, sp = 7, o: any = {}) {
    for (let i = 0; i < n; i++) {
      const p = this.ps[(this.pi = (this.pi + 1) % this.PN)],
        a = o.dir !== undefined ? o.dir + (Math.random() - 0.5) * (o.arc || 1) : Math.random() * 6.283,
        v = sp * (0.3 + Math.random() * 0.8);
      Object.assign(p, {
        x,
        y,
        z: (Math.random() - 0.5) * 0.8 + 0.3,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v + (o.up || 0),
        vz: (Math.random() - 0.5) * 4,
        l: (o.life || 0.6) * (0.6 + Math.random() * 0.7),
        s: (o.size || 0.13) * (0.5 + Math.random()),
        g: o.g ?? 18,
        r: Math.random() * 6,
      });
      p.m = p.l;
      this.pm.setColorAt(this.pi, C1.set(cols[(Math.random() * cols.length) | 0]).multiplyScalar(o.hot || 1));
    }
    this.pm.instanceColor.needsUpdate = true;
  }
  ring(x, y, c, r = 3, l = 0.35) {
    const m = this.rings.find(q => q.l <= 0) || this.rings[0];
    m.l = m.ml = l;
    m.R = r;
    m.position.set(x, y, 0.6);
    m.material.color.set(c);
    m.visible = true;
  }
  event(ev: GameEvent) {
    const p = this.sim.p,
      { x, y } = ev as Pt,
      tape = ['#8c3a1c', '#5b2511', '#e2622b'],
      cr = ['#efe0c0', '#cbb48a', '#e2622b', '#e7ab3c', '#2a9d95'];
    switch (ev.type) {
      case 'jump':
        this.burst(p.x, p.y, 6, ['#e8dcc0', '#cbb48a'], 3, { up: 1, life: 0.3 });
        break;
      case 'djump':
        this.ring(p.x, p.y + 0.2, '#ff8adf', 1.4, 0.3);
        this.burst(p.x, p.y, 10, ['#ff8adf', '#fff'], 5, { g: 4, life: 0.35, hot: 1.6 });
        break;
      case 'hook':
        this.ring(x, y, '#ffcf5a', 1.6, 0.28);
        this.burst(x, y, 12, ['#ffcf5a', '#fff', '#c56a34'], 6, { g: 4, life: 0.3, hot: 1.7 });
        this.shake = Math.max(this.shake, 0.12);
        break;
      case 'letgo':
        this.burst(p.x, p.y + 0.5, 10, ['#ffcf5a', '#c56a34'], 6, { g: 6, life: 0.35 });
        break;
      case 'slip':
        this.burst(x, y, 9, ev.wet ? ['#bfeee0', '#7fd0b8'] : ['#8d8073', '#ffd98a'], 5, { life: 0.35, up: 1 });
        break;
      case 'soak':
      case 'shake':
        this.burst(p.x, p.y + 0.8, 18, ['#bfeee0', '#7fd0b8', '#fff'], 7, { up: 2, life: 0.5 });
        break;
      case 'crank':
        this.burst(x, y, 10, ['#f2b632', '#efe0c0'], 5, { up: 2, life: 0.35 });
        this.ring(x, y, '#ffcf5a', 0.9 + ev.k * 1.2, 0.3);
        break;
      case 'winch':
        this.ring(x, y, '#ffcf5a', 3, 0.5);
        this.burst(x, y, 26, ['#ffcf5a', '#a59a88', '#fff'], 9, { up: 3, life: 0.7, hot: 1.4 });
        this.shake = Math.max(this.shake, 0.35);
        break;
      case 'splat':
        this.burst(x, y + 0.2, 16, ['#6b3414', '#8c4a20', '#a8e05a'], 7, { up: 3, life: 0.5 });
        this.shake = Math.max(this.shake, 0.12);
        break;
      case 'puff':
        this.burst(x, y, 16, ['#b6e06a', '#f2f7b8'], 4, { g: -2, life: 0.7 });
        break;
      case 'clearAir':
        this.burst(x, y, 22, ['#b6e06a', '#f2f7b8', '#fff'], 10, { g: 0, life: 0.4 });
        break;
      case 'kick':
        this.burst(x, y, 12, ['#ffcf5a', '#ff5a3c', '#fff'], 7, { up: 2, life: 0.3, hot: 1.5 });
        break;
      case 'rubble':
        this.burst(x, y, 46, ['#cbb48a', '#8d8073', '#5a4632', '#fff4da'], 13, { up: 5, life: 1.1, size: 0.28 });
        this.shake = 0.9;
        break;
      case 'parcel':
        this.dekki.say('♥', 2.6);
        this.ring(x, y, '#ffd98a', 4, 0.6);
        this.burst(x, y, 30, ['#ff8adf', '#ffd98a', '#fff'], 7, { g: 2, up: 3, life: 1, hot: 1.4 });
        break;
      case 'stamp':
        this.dekki.say('★', 2.4);
        this.ring(x, y, '#ffcf5a', 5, 0.7);
        this.burst(x, y, 40, ['#ffcf5a', '#fff', '#e2622b'], 10, { up: 4, life: 1, hot: 1.6 });
        break;
      case 'upgrade':
      case 'travel':
        this.ring(x, y, '#6dffb0', 4, 0.6);
        this.burst(x, y, 30, ['#6dffb0', '#fff'], 8, { g: -3, life: 0.9, hot: 1.4 });
        this.fxs.flash = 0.18;
        break;
      case 'miniStart':
        this.dekki.say('!', 1.6);
        this.shake = 0.6;
        break;
      case 'shut':
        this.ring(x, y, '#ff5a3c', 3.4, 0.35);
        break;
      case 'breaker':
        this.shake = 0.5;
        this.ring(x, y, '#6dffb0', 5, 0.5);
        this.burst(x, y, 34, ['#6dffb0', '#fff', '#ffcf5a'], 9, { up: 4, life: 0.7, hot: 1.6 });
        this.dekki.say(ev.on < ev.of ? '…' : '!', 2);
        break;
      case 'flop':
        this.burst(x, y, 10, ['#8c3a1c', '#fff4da'], 5, { up: 3, life: 0.4 });
        break;
      case 'miniDead':
        this.shake = 1.2;
        this.fxs.flash = 0.4;
        for (let i = 0; i < 4; i++) this.ring(x, y, i % 2 ? '#fff' : '#ffb23c', 3 + i * 2, 0.4 + i * 0.15);
        this.burst(x, y, 110, ['#ffb23c', '#fff', '#8c3a1c', '#6dffb0'], 18, { up: 5, life: 1.4, hot: 1.6, size: 0.22 });
        this.dekki.say('♪', 4);
        break;
      case 'cancelOut':
        this.ring(x, y, '#fff', 5, 0.4);
        break;
      case 'heard':
        this.dekki.say('♥', 3);
        break;
      case 'heal':
        this.dekki.say('♪', 1.6);
        break;
      case 'land':
        if (ev.v > 9) this.burst(p.x, p.y, 7, ['#e8dcc0', '#cbb48a'], 4, { up: 1, life: 0.35 });
        break;
      case 'dash':
        this.burst(p.x, p.y + 0.6, 14, ['#7fe6ff', '#fff'], 7, { dir: p.dashDir > 0 ? Math.PI : 0, arc: 0.8, g: 0, life: 0.35, hot: 1.7 });
        this.shake = Math.max(this.shake, 0.12);
        break;
      case 'crate':
        this.burst(x, y, 14 + Math.min(22, ev.n * 3), ev.n > 4 ? [...cr, '#ffcf5a', '#fff'] : cr, 8 + Math.min(6, ev.n * 0.6), { up: 3 });
        this.shake = Math.max(this.shake, 0.1 + Math.min(0.2, ev.n * 0.02));
        break;
      case 'reel':
        if (ev.n > 1) this.burst(x, y, ev.n * 2, ['#ffdf8a', '#ff8a3c'], 5, { up: 4, hot: 1.6 });
        else this.burst(x, y, 4, ['#ffdf8a'], 3, { g: 2, life: 0.3, size: 0.08, hot: 1.8 });
        break;
      case 'kill':
        this.burst(x, y, 24, [...tape, '#ffb23c', '#efe0c0'], 10, { up: 3 });
        this.ring(x, y, '#ffb23c', 2.2, 0.28);
        this.shake = Math.max(this.shake, 0.2);
        break;
      case 'stomp':
        this.burst(x, y, 8, ['#fff', '#ffd98a'], 6, { hot: 1.5, life: 0.3 });
        break;
      case 'boom':
        this.burst(x, y, 46, ['#ffd98a', '#ff8a3c', '#ff4a24', '#3a2620'], 15, { up: 4, hot: 2, size: 0.22, life: 0.8 });
        this.ring(x, y, '#ff8a3c', 4.5, 0.4);
        this.shake = 0.7;
        this.fxs.flash = 0.25;
        break;
      case 'hurt':
        this.fxs.hurt = 1;
        this.shake = 0.5;
        this.dekki.hurtF = true;
        this.burst(p.x, p.y + 0.6, 14, ['#ff5a3c', '#fff', '#efe0c0'], 9, { hot: 1.4 });
        break;
      case 'dying':
        this.fxs.hurt = 1.4;
        this.shake = 0.6;
        break;
      case 'dead':
        this.burst(p.x, p.y + 0.6, 40, [...cr, ...tape], 11, { up: 5, life: 1 });
        break;
      case 'deflect':
        this.ring(x, y, '#7fe6ff', 1.8, 0.25);
        this.burst(x, y, 12, ['#7fe6ff', '#fff'], 9, { hot: 1.8, life: 0.3 });
        this.shake = Math.max(this.shake, 0.15);
        break;
      case 'pop':
        this.burst(x, y, 6, ['#ff8adf', '#fff'], 4, { hot: 1.4, life: 0.25, g: 0 });
        break;
      case 'clang':
        this.burst(x, y, 12, ['#fff', '#ffd98a'], 9, { hot: 2, life: 0.3 });
        this.shake = 0.15;
        break;
      case 'boing':
        this.ring(x, y, '#3fe0cf', 1.6, 0.3);
        break;
      case 'press':
        this.burst(x, y, 10, ['#cbb48a', '#8d8073'], 6, { up: 1 });
        if (Math.abs(x - p.x) < 10) this.shake = Math.max(this.shake, 0.16);
        break;
      case 'deck':
        for (let i = 0; i < 3; i++) this.ring(x, y + 1, '#6dffb0', 2 + i * 1.6, 0.5 + i * 0.2);
        this.burst(x, y, 26, ['#6dffb0', '#fff'], 6, { g: -4, life: 0.9, hot: 1.5 });
        break;
      case 'ability':
      case 'cell':
      case 'log':
        this.ring(x, y, '#fff', 5, 0.6);
        this.burst(x, y, 36, ['#ffd98a', '#7fe6ff', '#ff8adf', '#fff'], 9, { g: 2, life: 1, hot: 1.7 });
        this.fxs.flash = 0.2;
        break;
      case 'drop': {
        const c = SONGS[ev.k].col;
        for (let i = 0; i < 3; i++) this.ring(x, y, c, 2.4 + i * 1.7, 0.3 + i * 0.1);
        this.burst(x, y, 60, [c, '#fff', c], 17, { g: 3, life: 0.9, hot: 2, size: 0.18 });
        this.fxs.flash = 0.4;
        this.shake = 0.8;
        this.punch = 1;
        break;
      }
      case 'wave':
        this.ring(x, y, '#ff8a3c', ev.r * 1.05, 0.45);
        this.ring(x, y, '#ffd98a', ev.r * 0.8, 0.4);
        this.burst(x, y, 34, ['#e2622b', '#ffd98a', '#efe0c0'], 20, { g: 0, life: 0.5, hot: 1.7 });
        this.shake = 0.9;
        break;
      case 'dropReady':
        this.ring(p.x, p.y + 0.6, SONGS[ev.k].col, 4.5, 0.7);
        this.ring(p.x, p.y + 0.6, '#fff', 2.5, 0.5);
        break;
      case 'shield':
        this.ring(p.x, p.y + 0.6, '#3fe0cf', 1.8, 0.5);
        break;
      case 'scarf':
      case 'gotTrack':
      case 'spool':
      case 'mod':
        this.ring(x, y, '#6dffb0', 5, 0.6);
        this.burst(x, y, 36, ['#6dffb0', '#ffd98a', '#fff'], 9, { g: 2, life: 1, hot: 1.7 });
        this.fxs.flash = 0.15;
        break;
      case 'guard':
        this.ring(p.x, p.y + 0.6, '#3fe0cf', 2.6, 0.4);
        this.burst(p.x, p.y + 0.6, 18, ['#3fe0cf', '#fff'], 8, { g: 0, life: 0.4, hot: 1.7 });
        break;
      case 'echo':
        this.ring(x, y, '#3d7fd0', 2, 0.3);
        this.burst(x, y, 16, ['#7fb4ff', '#fff'], 9, { g: 0, life: 0.3, hot: 1.6 });
        break;
      case 'ghost':
        break;
      case 'comet':
        this.burst(x, y, 10, ['#a78bff', '#fff'], 5, { g: 0, life: 0.4, hot: 1.8 });
        break;
      case 'clickOn':
        this.burst(x, y, 8, ['#ffc04a', '#fff'], 5, { g: 0, life: 0.22, hot: 1.8 });
        break;
      case 'flow':
        this.ring(p.x, p.y + 0.6, ['#6dffb0', '#ffb23c', '#ff4a36'][ev.v - 1] || '#ff4a36', 1.6 + ev.v * 0.8, 0.4);
        this.burst(p.x, p.y + 0.8, 8 + ev.v * 6, ['#6dffb0', '#ffb23c', '#fff'], 6, { g: 0, life: 0.5, hot: 1.8 });
        break;
      case 'spawn':
        this.ring(x, y, '#ff5a3c', 1.8, 0.4);
        this.burst(x, y, 14, ['#ff5a3c', '#fff'], 6, { g: 0, life: 0.5, hot: 1.5 });
        break;
      case 'slam':
        this.shake = 0.9;
        this.burst(x, y, 40, ['#cbb48a', '#ff8a6a', '#5b2511'], 13, { up: 4, life: 0.8 });
        this.ring(x, y + 0.3, '#ff8a6a', 5, 0.4);
        break;
      case 'bossHit':
        this.burst(x, y, 26, ['#fff', '#ffb23c', '#ff4a36'], 12, { hot: 2 });
        this.shake = 0.35;
        this.fxs.flash = 0.08;
        break;
      case 'bossDead':
        this.shake = 1.4;
        this.fxs.flash = 0.5;
        break;
      case 'safe':
      case 'respawn':
        this.fxs.flash = 0.12;
        this.ring(p.x, p.y + 0.6, '#ffb23c', 2, 0.4);
        break;
      case 'halt':
        this.ring(x, y, '#cfe6ff', 9, 0.45);
        this.shake = Math.max(this.shake, 0.1);
        break;
      case 'roll':
        this.ring(p.x, p.y + 0.6, '#9fd0ff', 2.6, 0.3);
        break;
      case 'perch':
        this.ring(x, y, '#cfe6ff', 1.3, 0.25);
        break;
      case 'dub':
        this.ring(x, y, '#ff8adf', 4, 0.5);
        this.burst(x, y, 24, ['#ff8adf', '#fff', '#ffcf5a'], 8, { up: 3, life: 0.7, hot: 1.5 });
        break;
      case 'jam':
        this.ring(x, y, '#9fd0ff', 4, 0.5);
        this.burst(x, y, 26, ['#9fd0ff', '#cfd8e8', '#fff'], 9, { up: 3, life: 0.7, hot: 1.5 });
        this.shake = Math.max(this.shake, 0.35);
        break;
      case 'rewEnd':
        this.ring(p.x, p.y + 0.6, '#ffb23c', 2.4, 0.35);
        break;
      case 'switch':
        this.ring(x + 0.5, y + 0.6, '#6dffb0', 2, 0.4);
        break;
      case 'crack':
        this.burst(x + 1, y + 0.3, 6, ['#cbb48a'], 3);
        break;
    }
  }
  // 도감과 스토리보드용 사진: 실제 모델과 방을 작은 화면에 찍는다
  shot(scene, cam, w, h) {
    const R = this.r,
      rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.FloatType, samples: 4 }),
      b = new Float32Array(w * h * 4);
    R.setRenderTarget(rt);
    R.render(scene, cam);
    R.readRenderTargetPixels(rt, 0, 0, w, h, b);
    R.setRenderTarget(null);
    rt.dispose();
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d'),
      d = g.createImageData(w, h),
      f = x => {
        x = Math.max(0, x);
        return 255 * Math.pow(Math.min(1, (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)), 1 / 2.2);
      };
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4,
          j = ((h - 1 - y) * w + x) * 4;
        d.data[j] = f(b[i]);
        d.data[j + 1] = f(b[i + 1]);
        d.data[j + 2] = f(b[i + 2]);
        d.data[j + 3] = 255;
      }
    g.putImageData(d, 0, 0);
    return c.toDataURL('image/jpeg', 0.86);
  }
  /** 도감에 실을 중간보스의 자세 */
  miniDoll(k, room) {
    const e: any = {
      type: 'mini',
      k,
      room,
      x: 0,
      y: 0,
      x1: -room.x - 6,
      x2: -room.x + 6,
      f: -room.y,
      id: 'portrait',
      on: false,
      dead: false,
      flash: 0,
      stun: 0,
      mode: 'idle',
      mt: 0,
      globs: [],
      copies: [],
      waves: [],
    };
    MINIS[k].init(e, -6, 6, 0);
    Object.assign(e, MINIS[k].pose?.(e));
    return e;
  }
  portrait(type) {
    this.pc ??= {};
    if (this.pc[type]) return this.pc[type];
    const S = this.sim,
      mini = MINIS[type],
      zn = mini?.zone ?? ENEMIES[type]?.zone ?? 'core',
      PZ = ZONES[zn].palette,
      boss = type === 'boss' || !!mini,
      room = S.W.list.find(q => q.zone === zn && !q.gray) ?? S.W.list.find(q => q.zone === zn),
      e: any = mini
        ? this.miniDoll(type, room)
        : boss
          ? { ...S.boss, x: 0, y: 0, on: true, dead: false, mode: 'idle', k: 0, flash: 0, beam: null, waves: [], bombs: [], phase: 0 }
          : { type, x: 0, y: 0, id: 'portrait', room };
    if (!boss) {
      S.initEnt(e, room);
      e.dir = 1;
      e.t = 0;
    }
    const sc = new THREE.Scene();
    sc.background = new THREE.Color(PZ.bg === '#000' ? '#15122a' : PZ.bg);
    {
      const f = new Builder();
      f.quad([-9, -0.02, 3], [9, -0.02, 3], [9, -0.02, -4], [-9, -0.02, -4], '#8d6a48');
      if (!boss) sc.add(mesh(f));
      for (const [y, c, h] of [
        [0.9, PZ.lip, 0.34],
        [0.52, PZ.acc2, 0.2],
        [0.28, PZ.acc, 0.12],
      ] as [number, string, number][]) {
        const q = new Builder();
        q.quad(
          [-9, y * (boss ? 1.6 : 1), -3],
          [9, y * (boss ? 1.6 : 1), -3],
          [9, y * (boss ? 1.6 : 1) + h, -3],
          [-9, y * (boss ? 1.6 : 1) + h, -3],
          c,
        );
        sc.add(mesh(q, MAT.glow, false));
      }
    }
    sc.environment = this.scene.environment;
    sc.environmentIntensity = 0.5;
    const k = new THREE.DirectionalLight('#ffe2bd', 3.2);
    k.position.set(-3, 5, 6);
    sc.add(k, new THREE.HemisphereLight('#ffd9ae', '#3a1d14', 1.5));
    const m = makeEnt(e, S);
    m.userData.up(0.4, 0.016);
    m.visible = true;
    sc.add(m);
    m.updateMatrixWorld(true);
    const bx = new THREE.Box3();
    m.traverse((q: any) => {
      if (q.isMesh && q.visible && !q.material.transparent) {
        let v = true;
        for (let a = q; a; a = a.parent) if (!a.visible) v = false;
        if (v) bx.expandByObject(q);
      }
    });
    const c = bx.getCenter(new THREE.Vector3()),
      z = bx.getSize(new THREE.Vector3()),
      cam = new THREE.PerspectiveCamera(26, 4 / 3, 0.1, 60),
      D = (Math.max(z.y, z.x * 0.75) * 1.12) / Math.tan((13 * Math.PI) / 180) / 2 + z.z * 0.5;
    cam.position.set(c.x + D * 0.22, c.y + D * 0.14, c.z + D);
    cam.lookAt(c);
    return (this.pc[type] = this.shot(sc, cam, 480, 360));
  }
  /** 장착한 곡이 몸에 보이는 모습 */
  dekkiPic() {
    const sc = new THREE.Scene(),
      D = this.dekki,
      S = this.sim,
      par = [
        [D.g, D.g.parent],
        [D.tail, D.tail.parent],
        [D.looks.world, D.looks.world.parent],
      ],
      p = { ...S.p, x: 0, y: 0, vx: 0, vy: 0, face: 1, ground: true, state: 'play', spinT: 0, dashT: 0, inv: 0, hook: null, wet: 0 },
      H = S.hist,
      sh = S.shield;
    sc.background = new THREE.Color('#5a3422');
    {
      const f = new Builder();
      f.quad([-9, -0.02, 3], [9, -0.02, 3], [9, -0.02, -4], [-9, -0.02, -4], '#8d6a48');
      sc.add(mesh(f));
    }
    sc.environment = this.scene.environment;
    sc.environmentIntensity = 0.5;
    const k = new THREE.DirectionalLight('#ffe2bd', 3.2);
    k.position.set(-3, 5, 6);
    sc.add(k, new THREE.HemisphereLight('#ffd9ae', '#3a1d14', 1.5));
    S.hist = S.give('echo') ? ([...Array(30)].map((_, i) => [-1.5 + i * 0.05, 0, 0, 0, 1, 1, true, 0]) as any) : [];
    S.shield = !!S.give('guard');
    for (const [o] of par) sc.add(o);
    for (let i = 0; i < 40; i++) D.update(p, 0, 0, 0.016, 0.4 + i * 0.016, S);
    const cam = new THREE.PerspectiveCamera(26, 4 / 3, 0.1, 60);
    cam.position.set(1, 1.1, 5.4);
    cam.lookAt(-0.1, 0.82, 0);
    const u = this.shot(sc, cam, 440, 330);
    for (const [o, q] of par) q.add(o);
    S.hist = H;
    S.shield = sh;
    D.tp.forEach((q: any) => {
      q.x = q.px = S.p.x;
      q.y = q.py = S.p.y + 0.8;
    });
    return u;
  }
  scenePic([room, x, y, d], nul) {
    const r = this.sim.W.rooms[room];
    this.ensure(r);
    const cam = new THREE.PerspectiveCamera(32, 16 / 9, 1, 120),
      X = r.x + x,
      Y = r.y + y,
      sv = [];
    const bo = this.sim.boss,
      bs: any = { on: bo.on, dead: bo.dead, mode: bo.mode, y: bo.y, x: bo.x };
    if (nul) Object.assign(bo, { on: true, dead: false, mode: 'idle', x: bo.x0, y: bo.y0 });
    for (const [e, g] of this.ents) if (e.room.id === room) g.userData.up(1, 0);
    const hide = (o, v) => {
      sv.push([o, o.visible]);
      o.visible = v;
    };
    for (const id in this.rooms) hide(this.rooms[id], id === room);
    for (const [e, g] of this.ents)
      hide(g, (g.visible && e.room.id === room) || (e.room.id === room && !thingOf(e.type)?.unseen && !thingOf(e.type)?.take && !e.dead));
    hide(this.dekki.g, false);
    hide(this.dekki.tail, false);
    hide(this.pm, false);
    const sp = this.space.position.clone(),
      t0 = this.sun.target.position.clone(),
      s0 = this.sun.position.clone(),
      Z = ZONES[r.zone].palette,
      f0 = this.scene.fog.color.clone();
    this.scene.fog.color.set(Z.fog);
    const li = [this.hemi.color.clone(), this.hemi.groundColor.clone(), this.sun.color.clone(), this.sun.intensity, this.hemi.intensity];
    this.hemi.color.set(Z.amb);
    this.hemi.groundColor.set(Z.gnd);
    this.sun.color.set(Z.key);
    this.sun.intensity = Z.sun;
    this.hemi.intensity = Z.hemi;
    this.space.position.set(X * 0.94, Y * 0.92 + 1, -20);
    this.space.userData.show(r.zone);
    this.sun.target.position.set(X, Y, 0);
    this.sun.position.set(X - 9, Y + 15, 19);
    cam.position.set(X, Y + 1, d * 1.35);
    cam.lookAt(X, Y - 0.3, 0);
    const u = this.shot(this.scene, cam, 640, 360);
    sv.reverse().forEach(([o, v]) => {
      o.visible = v;
    });
    this.space.position.copy(sp);
    this.sun.target.position.copy(t0);
    this.sun.position.copy(s0);
    this.scene.fog.color.copy(f0);
    this.hemi.color.copy(li[0]);
    this.hemi.groundColor.copy(li[1]);
    this.sun.color.copy(li[2]);
    this.sun.intensity = li[3];
    this.hemi.intensity = li[4];
    Object.assign(bo, bs);
    return u;
  }
  /** 멈춘 시간이 얼마나 남았는지 데키 둘레의 테이프 고리로 보인다 */
  drawStill(S: Sim, x: number, y: number) {
    this.stillM ??= (() => {
      const m = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.27, 72, 1, Math.PI / 2, Math.PI * 2), addMat('#cfe6ff', 0.9));
      this.scene.add(m);
      return m;
    })();
    const k = S.still / (S.fighting ? K.pauseFight : K.pause);
    this.stillM.visible = k > 0;
    this.stillM.position.set(x, y + 0.62, 0.9);
    this.stillM.geometry.setDrawRange(0, Math.ceil(Math.min(1, k) * 72) * 6);
  }
  frame(alpha: number, dt: number, t: number, o: any = {}) {
    const S = this.sim,
      p = S.p,
      pv = o.prev || p,
      far = Math.hypot(p.x - pv.x, p.y - pv.y) > 2.5,
      x = far ? p.x : pv.x + (p.x - pv.x) * alpha,
      y = far ? p.y : pv.y + (p.y - pv.y) * alpha,
      r = S.room,
      Z = ZONES[r.zone].palette;
    // 멈춘 동안 세상의 시계는 가지 않는다. 데키와 화면 효과만 t를 쓴다
    if (S.still > 0) this.lag = (this.lag ?? 0) + dt;
    const wt = t - (this.lag ?? 0),
      wdt = S.still > 0 ? 0 : dt;
    if (this.zoneSet !== r.zone) {
      const k = this.zoneSet ? Math.min(1, dt * 3) : 1;
      for (const [c, h] of [
        [this.scene.fog.color, Z.fog],
        [this.hemi.color, Z.amb],
        [this.hemi.groundColor, Z.gnd],
        [this.sun.color, Z.key],
      ])
        c.lerp(C1.set(h), k);
      this.sun.intensity += (Z.sun - this.sun.intensity) * k;
      this.hemi.intensity += (Z.hemi - this.hemi.intensity) * k;
      if ((this.zk = (this.zk || 0) + dt) > 2.5 || k === 1) {
        this.zoneSet = r.zone;
        this.zk = 0;
      }
    }
    // 카메라
    const m0 = S.mini,
      zt = o.title
        ? 0.62
        : S.fighting
          ? S.mini && MINIS[S.mini.k].zoom
            ? MINIS[S.mini.k].zoom
            : 1.34 + Math.max(0, (m0 ? m0.x2 - m0.x1 : 0) - 29) * 0.03
          : r.gravity < 1
            ? 1.3
            : r.zoom && p.x < r.x + (r.zoom.to ?? r.W)
              ? r.zoom.k
              : r.W > 60 || r.H > 34
                ? 1.14
                : 1.06,
      rz = p.state === 'rew' ? 1.16 : 1;
    this.punch = Math.max(0, (this.punch || 0) - dt * 2.5);
    this.zoom += (zt * rz * (1 - this.punch * 0.14) - this.zoom) * Math.min(1, dt * (rz > 1 ? 6 : 2.4));
    const fit = Math.max(1, 1.45 / this.asp),
      D = DIST * this.zoom * fit,
      hh = Math.tan((FOV * Math.PI) / 360) * D,
      hw = hh * this.asp;
    const cla = (v, a, b) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, v)));
    // 세로 화면에서는 카메라가 멀어지므로 안개도 함께 물린다
    this.scene.fog.near = D + 9;
    this.scene.fog.far = D + 78;
    this.look = (this.look || 0) + (p.face * 1.7 + p.vx * 0.09 - (this.look || 0)) * Math.min(1, dt * 2.2);
    // 중간보스와 싸울 때는 싸움터 전체가 되도록 한 화면에 들어오게 한다
    const [cL, cR] = m0 ? [r.x + m0.x1 - 1.4, r.x + m0.x2 + 1.4] : [r.x - 0.2, r.x + r.W + 0.2];
    let tx = cla(x + (m0 ? 0 : this.look), cL + hw, cR - hw),
      ty = cla(y + 1.7 + (p.vy < -14 ? -1.6 : 0), r.y + hh - 0.4, r.y + r.H - hh + 0.4);
    // 닿지 않는 소포가 화면 밖 가까이에 있으면 시선을 그쪽으로 조금 끌어 준다. 보여야 나중에 돌아온다
    const box = S.fighting
      ? null
      : r.ents.find(e => e.type === 'parcel' && !S.got(e.id) && Math.abs(e.x - x) < hw + 1 && Math.abs(e.y - y) < 14);
    let peek = 0;
    if (box) {
      const reach = hh - 1.7,
        lim = hh * 0.6;
      if (box.y - ty > reach) peek = Math.min(box.y - reach, y + lim) - ty;
      else if (ty - box.y > reach) peek = Math.max(box.y + reach, y - lim) - ty;
      if (box !== this.eyed && Math.abs(peek - (this.peek ?? 0)) < 0.4 && p.ground) {
        this.eyed = box;
        this.dekki.say('?', 2);
      }
    }
    this.peek = (this.peek ?? 0) + (peek - (this.peek ?? 0)) * Math.min(1, dt * 1.8);
    ty += this.peek;
    if (o.title) {
      tx = x + hw * (this.asp > 1 ? -0.36 : 0);
      ty = y + (this.asp > 1 ? 2 : -0.2);
    }
    const jump = Math.hypot(tx - this.cx, ty - this.cy) > 34;
    const k1 = jump ? 1 : 1 - Math.exp(-dt * 7.5),
      k2 = jump ? 1 : 1 - Math.exp(-dt * (p.ground ? 6 : 5));
    this.cx += (tx - this.cx) * k1;
    this.cy += (ty - this.cy) * k2;
    if (!o.title) {
      if (y - this.cy > hh * 0.62) this.cy = y - hh * 0.62;
      if (this.cy - y > hh * 0.62) this.cy = y + hh * 0.62;
    }
    this.shake = Math.max(0, this.shake - dt * 2.4);
    const sh = this.shake ** 2 * 0.7 * (this.noShake ? 0 : 1),
      sx = (Math.random() - 0.5) * sh,
      sy = (Math.random() - 0.5) * sh,
      sway = Math.sin(t * 0.3) * 0.12;
    this.cam.position.set(this.cx + sx + sway + (o.title ? 1.4 : 0), this.cy + 1.5 + sy, D);
    this.cam.lookAt(this.cx + sx, this.cy - 0.05 + sy, 0);
    this.sun.target.position.set(this.cx, this.cy, 0);
    this.sun.position.set(this.cx - 9, this.cy + 15, 19);
    this.space.position.set(this.cx * 0.94, this.cy * 0.92 + 1, -20);
    this.space.userData.show(r.zone);
    this.space.userData.up(wt);
    this.air(r.zone, wt);
    this.dustP.position.set(this.cx, this.cy, 0);
    // 보이는 방만
    const vis = q => q.x < this.cx + hw + 5 && q.x + q.W > this.cx - hw - 5 && q.y < this.cy + hh + 4 && q.y + q.H > this.cy - hh - 4;
    if (!o.title || !this.first) {
      this.stream(vis);
      this.first = true;
    }
    for (const id in this.rooms) {
      const g = this.rooms[id],
        v = vis(g.userData.room);
      g.visible = v;
      if (v) for (const [m, s] of g.userData.anim) m.rotation.z = -wt * s * (p.state === 'rew' ? -3 : 1);
    }
    for (const e of S.live) if (!this.ents.has(e)) this.addEnt(e);
    for (const [e, g] of this.ents) {
      if (e.id.startsWith('wave:') && !S.live.includes(e)) {
        this.scene.remove(g);
        this.ents.delete(e);
        continue;
      }
      const v = vis(e.room);
      g.visible = v;
      if (v) {
        const q = g.userData;
        g.visible = true;
        q.up(wt, dt);
      }
    }
    const m = this.mt;
    this.reels.forEach((q, i) => {
      const on = !S.got(q.id) && vis(q.room);
      if (on) {
        this.eu.set(0, wt * 2.6 + q.x * 0.7, 0);
        m.compose(this.v.set(q.x, q.y + Math.sin(wt * 3 + q.x) * 0.07, 0), this.q.setFromEuler(this.eu), this.sv.set(1, 1, 1));
      } else m.makeScale(0, 0, 0);
      this.reelM.setMatrixAt(i, m);
    });
    this.reelM.instanceMatrix.needsUpdate = true;
    this.ps.forEach((q, i) => {
      if (q.l > 0) {
        q.l -= wdt;
        q.vy -= q.g * wdt;
        q.x += q.vx * wdt;
        q.y += q.vy * wdt;
        q.z += q.vz * wdt;
        const s = q.s * Math.min(1, (q.l / q.m) * 2);
        this.eu.set(q.r + wt * 5, q.r, wt * 7);
        m.compose(this.v.set(q.x, q.y, q.z), this.q.setFromEuler(this.eu), this.sv.set(s, s, s));
      } else m.makeScale(0, 0, 0);
      this.pm.setMatrixAt(i, m);
    });
    this.pm.instanceMatrix.needsUpdate = true;
    this.orbs.forEach((g, i) => {
      const s = S.shots[i];
      g.visible = !!s && !s.crest; // 소리로 된 탄은 쏜 쪽이 그린다
      if (s) {
        g.position.set(s.x, s.y, 0.2);
        g.rotation.z = t * 9;
        const c = s.ref ? '#7fe6ff' : '#ff6adf';
        g.userData.s.material.color.set(c);
        g.userData.s.material.opacity = 0.6 + Math.random() * 0.4;
      }
    });
    this.rings.forEach(q => {
      if (q.l > 0) {
        q.l -= dt;
        const k = 1 - q.l / q.ml;
        q.scale.setScalar(0.2 + q.R * out(k));
        q.material.opacity = 1 - k;
        q.visible = q.l > 0;
      }
    });
    const H = S.hist,
      show = p.state === 'rew' || p.state === 'dying' || p.state === 'hazard';
    for (let i = 0; i < 64; i++) {
      const h = show && S.abil.rew ? H[H.length - 1 - i * 3] : null;
      if (h) m.makeTranslation(h[0], h[1] + 0.6, -0.3).scale(this.sv.setScalar(1 - i / 80));
      else m.makeScale(0, 0, 0);
      this.trail.setMatrixAt(i, m);
    }
    this.trail.instanceMatrix.needsUpdate = true;
    this.dekki.update(p, x, y, dt, t, S);
    mats.noise.map.offset.set(Math.random(), Math.random());
    mats.fall.map.offset.y = wt * 1.7;
    mats.water.map.offset.x = wt * 0.05;
    this.drawStill(S, x, y);
    if (p.wet > 0 && Math.random() < dt * 26)
      this.burst(x + (Math.random() - 0.5) * 0.7, y + 0.8, 1, ['#bfeee0', '#7fd0b8'], 1.5, { g: 16, life: 0.5, size: 0.1 });
    mats.conv[1].map.offset.x = -wt * 1.4;
    mats.conv[-1].map.offset.x = -wt * 1.4;
    this.scT = (this.scT || 0) + dt;
    if (this.scT > 0.05) {
      this.scT = 0;
      this.scr.up(t);
    }
    const f = this.fxs;
    f.rew += ((p.state === 'rew' ? 0.5 : 0) - f.rew) * Math.min(1, dt * 18);
    if (f.rew < 0.01) f.rew = 0;
    f.hold += ((S.still > 0 ? 1 : 0) - f.hold) * Math.min(1, dt * (S.still > 0 ? 30 : 9));
    if (f.hold < 0.01) f.hold = 0;
    f.hurt = Math.max(0, f.hurt - dt * 2.6);
    f.flash = Math.max(0, f.flash - dt * 1.6);
    f.low = p.hp === 1 && p.state === 'play' ? 0.5 + 0.4 * Math.sin(t * 5) : 0;
    const R = this.r,
      pass = (mat, tg) => {
        this.qm.material = mat;
        R.setRenderTarget(tg);
        R.render(this.qs, this.qc);
      };
    R.setRenderTarget(this.rt);
    R.render(this.scene, this.cam);
    this.mBright.uniforms.t.value = this.rt.texture;
    this.mBright.uniforms.p.value.set(1 / this.rt.width, 1 / this.rt.height);
    pass(this.mBright, this.b1);
    const bl = (a, b, w, h) => {
      const u = this.mBlur.uniforms;
      u.t.value = a.texture;
      u.d.value.set(1 / w, 0);
      pass(this.mBlur, b);
      u.t.value = b.texture;
      u.d.value.set(0, 1 / h);
      pass(this.mBlur, a);
    };
    bl(this.b1, this.b2, this.b1.width, this.b1.height);
    this.mBlur.uniforms.t.value = this.b1.texture;
    this.mBlur.uniforms.d.value.set(1 / this.b1.width, 0);
    pass(this.mBlur, this.b3);
    bl(this.b3, this.b4, this.b3.width, this.b3.height);
    bl(this.b3, this.b4, this.b3.width / 2, this.b3.height / 2);
    const u = this.mOut.uniforms;
    u.t.value = this.rt.texture;
    u.b.value = this.b1.texture;
    u.b2.value = this.b3.texture;
    {
      const L = LOOK[r.zone],
        k = Math.min(1, dt * 3);
      u.gt.value.lerp(this.v.set(...L.tint), k);
      u.gs.value += (L.sat - u.gs.value) * k;
      u.gc.value += (L.con - u.gc.value) * k;
    }
    u.T.value = t % 100;
    u.rew.value = f.rew;
    u.hold.value = f.hold;
    u.hurt.value = Math.min(1, f.hurt);
    u.flash.value = f.flash;
    u.low.value = f.low;
    {
      const d = S.drop,
        k = d ? (songOf(d.k).dim ?? 0) : 0;
      f.tn = (f.tn || 0) + (k - (f.tn || 0)) * Math.min(1, dt * 7);
      if (d) u.tc.value.set(SONGS[d.k].col);
      u.tn.value = f.tn;
      if (S.burst('ram'))
        this.burst(p.x - p.face * 0.4, p.y + 0.5, 2, ['#ffcf5a', '#ff8a3c', '#fff'], 5, {
          dir: p.face > 0 ? Math.PI : 0,
          arc: 0.9,
          g: 0,
          life: 0.4,
          hot: 2,
          size: 0.16,
        });
    }
    pass(this.mOut, null);
    // 느린 기기에서는 해상도를 스스로 낮춘다
    if (!o.noAdapt) {
      this.ft += (Math.min(100, dt * 1000) - this.ft) * 0.04;
      if (this.ft > 21) {
        this.slow += dt;
        if (this.slow > 1.6 && this.pr > 0.6) {
          this.pr = Math.max(0.6, this.pr * 0.8);
          if (this.pr < 1) {
            this.sun.shadow.mapSize.set(1024, 1024);
            this.sun.shadow.map?.dispose();
            this.sun.shadow.map = null;
          }
          this.resize();
          this.slow = 0;
          this.ft = 16;
        }
      } else this.slow = 0;
    }
  }
}
const C1 = new THREE.Color(),
  out = u => 1 - (1 - u) ** 3;
