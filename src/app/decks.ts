/** 재생 덱 앞에서 여는 화면: 녹음, 다른 덱으로 이동, 소포 부치기, 정비. 그냥 닫으면 녹음하지 않고 지나간다 */
import { UPGRADES, type UpgradeId } from '../items/upgrades.ts';
import { PARCELS } from '../story/parcels.ts';
import { play } from '../view/audio.ts';
import { ZONES } from '../zones/index.ts';
import { toast } from './hud.ts';
import { card, close, openMix, panelKeys, quit, show } from './screens.ts';
import { app, esc, persist } from './state.ts';

const held = () => {
  const s = app.sim.save;
  return PARCELS.map((_, i) => i).filter(i => s.got['parcel:' + i] && !s.sent[i]);
};

export function openDeck() {
  const { sim } = app,
    s = sim.save;
  // 되감기를 익히고 처음 앉는 덱에서 정비 팔이 깨어난다
  if (s.abil.rew && !s.seen.fix) return openLesson();
  const n = held().length,
    others = sim.decks.filter(r => r !== sim.room).length;
  play('ui');
  const row = (id: string, a: string, b: string) => `<button data-go="${id}"><span><b>${a}</b><small>${b}</small></span></button>`;
  const o = show(
    `<div class="panel deckm"><h2>${esc(sim.room.name)}<button class="shut" aria-label="닫기">×</button></h2>
    ${row('rec', '녹음하기', '체력이 가득 차고, 쓰러지면 여기서 다시 시작한다')}
    ${s.mods.travel && others ? row('go', '다른 덱으로 이동', '옮겨 간 덱에 바로 녹음된다') : ''}
    ${n ? row('mail', `소포 부치기 <i class="cnt">${n}</i>`, '받는 사람이 남겨 둔 답장이 온다') : ''}
    ${s.seen.fix ? row('fix', '정비', `릴 ${sim.purse}개, 배송 도장 ${sim.stamps}개`) : ''}
    ${s.mods.mixer ? row('mix', '믹스테이프', '곡을 끼우고 뺀다') : ''}</div>`,
    panelKeys,
  );
  const act: Record<string, () => void> = {
    rec() {
      close();
      sim.record();
      app.after();
    },
    go: openTravel,
    mail: openMail,
    fix: () => openFix(),
    mix: () => openMix(),
  };
  o.querySelectorAll<HTMLElement>('[data-go]').forEach(b => (b.onclick = act[b.dataset.go!]));
  o.querySelector<HTMLElement>('.shut')!.onclick = quit;
  o.querySelector<HTMLElement>('[data-go]')!.focus({ preventScroll: true });
}

const icon = (d: string) => `<svg viewBox="0 0 120 72" class="lesson" aria-hidden="true">${d}</svg>`;
const crate = (x: number, y: number, o = 1) =>
  `<g transform="translate(${x} ${y})" opacity="${o}"><rect width="24" height="22" rx="3" fill="#efe3c6" stroke="#2a1a17" stroke-width="2"/><rect x="5" y="7" width="14" height="6" rx="2" fill="#2a1a17"/></g>`;
const reel = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="7" fill="#e7ab3c" stroke="#2a1a17" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2" fill="#2a1a17"/>`;
/** 정비사 하나가 남긴 녹음. 정비 팔이 켜지면서 쓰는 법을 하나씩 알려 준다 */
const LESSON: [string, string][] = [
  [
    icon(
      `<rect x="8" y="46" width="104" height="18" rx="4" fill="#3a2620"/><path d="M60 46V28L84 14" fill="none" stroke="#8d8073" stroke-width="7" stroke-linecap="round"/><circle cx="60" cy="28" r="6" fill="#e2622b"/><path d="M84 14l12 2M84 14l6 11" stroke="#e7ab3c" stroke-width="5" stroke-linecap="round"/>`,
    ),
    '“아, 켜졌다. 데키지? 나 하나야, 샤프트 정비사. 네가 되감기를 쓸 줄 알게 되면 깨어나라고 덱마다 정비 팔을 달아 뒀어. 이제 내려가지 않아도 고쳐 줄 수 있겠네.”',
  ],
  [
    icon(crate(10, 40) + crate(36, 40, 0.6) + crate(62, 40, 0.3) + reel(48, 20) + reel(70, 12) + reel(92, 24) + reel(104, 44)),
    '“부품값은 릴로 받을게. 상자를 부수면 나와. 멈추지 말고 잇달아 부숴 봐. 뒤로 갈수록 더 많이 쏟아지거든.”',
  ],
  [
    icon(
      `<rect x="22" y="8" width="76" height="56" rx="4" fill="#efe3c6" stroke="#2a1a17" stroke-width="2"/><g stroke="#cbb48a" stroke-width="3"><path d="M32 22h34M32 32h26M32 42h30"/></g><circle cx="76" cy="42" r="15" fill="none" stroke="#c9382a" stroke-width="4"/><path d="M69 42l5 6 9-11" fill="none" stroke="#c9382a" stroke-width="4"/>`,
    ),
    '“한 방에 있는 상자를 전부 열면 배송 완료 도장이 찍혀. 도장이 모일수록 더 좋은 부품을 꺼내 줄게. 빠뜨린 상자가 없는지 잘 보고.”',
  ],
  [
    icon(
      `<rect x="34" y="26" width="52" height="38" rx="4" fill="#c49a64" stroke="#2a1a17" stroke-width="2"/><path d="M60 26v38M34 40h52" stroke="#7a3a1c" stroke-width="7"/><path d="M60 26c-16-20-26-2 0 0c26-2 16-20 0 0" fill="#e2622b" stroke="#2a1a17" stroke-width="2"/>`,
    ),
    '“첫 부품은 내가 낼게. 둘 중에 골라. 고맙다는 말은 됐고, 다치지나 마.”',
  ],
];
function openLesson(i = 0) {
  play(i ? 'type' : 'upgrade');
  const next = () => {
    if (i < LESSON.length - 1) return openLesson(i + 1);
    app.sim.save.seen.fix = app.sim.save.seen.gift = 1;
    persist();
    openFix();
  };
  const o = show(
    `<div class="card k-log lessonc"><div class="lab"><h2>정비 팔이 깨어났다</h2><em>${i + 1} / ${LESSON.length}</em></div>${LESSON[i][0]}<p>${LESSON[i][1]}</p><button>${i < LESSON.length - 1 ? '계속' : '고르러 가기'}</button></div>`,
    next,
  );
  o.querySelector('button')!.onclick = next;
}
const back = (c: string) => {
  if (c !== 'Escape') return panelKeys(c);
  openDeck();
};
function openTravel() {
  const { sim } = app;
  play('ui');
  const o = show(
    `<div class="panel deckm"><h2>어느 덱으로 갈까</h2>${sim.decks
      .map(
        r =>
          `<button data-r="${r.id}" ${r === sim.room ? 'aria-disabled="true"' : ''}><s style="background:${ZONES[r.zone].mapColor}"></s><span><b>${esc(r.name)}</b><small>${ZONES[r.zone].name}${r === sim.room ? ' · 지금 여기' : ''}</small></span></button>`,
      )
      .join('')}<button id="x">돌아가기</button></div>`,
    back,
  );
  o.querySelectorAll<HTMLElement>('[data-r]').forEach(b => {
    b.onclick = () => {
      if (b.dataset.r === sim.room.id) return play('clang');
      close();
      sim.travel(b.dataset.r!);
      app.after();
    };
  });
  o.querySelector<HTMLElement>('#x')!.onclick = openDeck;
}
function openMail() {
  const { sim } = app;
  play('ui');
  const L = held();
  if (!L.length) return openDeck();
  const o = show(
    `<div class="panel deckm"><h2>부치지 못한 소포</h2>${L.map(i => `<button data-p="${i}"><s style="background:${PARCELS[i].col}"></s><span><b>${esc(PARCELS[i].to)}에게</b><small>${esc(PARCELS[i].item)}</small></span></button>`).join('')}<button id="x">돌아가기</button></div>`,
    back,
  );
  o.querySelectorAll<HTMLElement>('[data-p]').forEach(b => {
    b.onclick = () => {
      const i = Number(b.dataset.p);
      sim.save.sent[i] = 1;
      sim.gain(12, sim.p.x, sim.p.y + 1);
      persist();
      play('parcel');
      app.ren.dekki.say('♥', 5);
      card({
        kind: 'log',
        title: `${PARCELS[i].to}의 답장`,
        sub: `소포 ${Object.keys(sim.save.sent).length} / ${PARCELS.length}`,
        body: `${PARCELS[i].reply} 데키의 몸에 스티커가 붙었다.`,
      });
    };
  });
  o.querySelector<HTMLElement>('#x')!.onclick = openDeck;
}
function openFix(focus?: string) {
  const { sim } = app,
    s = sim.save,
    gift = !!s.seen.gift && !s.seen.gifted;
  play('ui');
  const o = show(
    `<div class="panel deckm"><h2>정비 <em>릴 ${sim.purse} · 도장 ${sim.stamps}</em></h2>
    ${gift ? '<p class="note">첫 부품은 하나가 내준다. “선물”이라고 적힌 것 가운데 하나를 고른다.</p>' : ''}
    ${(Object.keys(UPGRADES) as UpgradeId[])
      .map(k => {
        const u = UPGRADES[k],
          n = s.up[k] ?? 0,
          t = u.steps[n],
          can = gift && !sim.gift(k) ? 'reels' : sim.canBuy(k),
          say = sim.gift(k) ? '선물' : { ok: `릴 ${t?.cost}`, max: '완료', reels: `릴 ${t?.cost}`, stamps: `도장 ${t?.stamps} 필요` }[can];
        return `<button data-u="${k}" ${can === 'ok' ? '' : 'aria-disabled="true"'}><span><b>${u.name} ${u.steps.length > 1 ? `${n}/${u.steps.length}` : ''}</b><small>${t ? t.gives : u.steps.at(-1)!.gives}</small></span><i class="cost">${say}</i></button>`;
      })
      .join('')}<button id="x">돌아가기</button></div>`,
    back,
  );
  o.querySelectorAll<HTMLElement>('[data-u]').forEach(b => {
    b.onclick = () => {
      const k = b.dataset.u as UpgradeId;
      if (!sim.buy(k)) return play('clang');
      persist();
      app.after();
      toast(UPGRADES[k].name, UPGRADES[k].steps[s.up[k]! - 1].gives, 'good');
      openFix(k);
    };
  });
  o.querySelector<HTMLElement>('#x')!.onclick = openDeck;
  if (focus) o.querySelector<HTMLElement>(`[data-u="${focus}"]`)?.focus({ preventScroll: true });
}
