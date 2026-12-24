/** 재생 덱 앞에서 여는 화면: 녹음할지 그냥 지나갈지, 다른 덱으로 이동, 소포 부치기, 정비 */
import { UPGRADES, type UpgradeId } from '../items/upgrades.ts';
import { PARCELS } from '../story/parcels.ts';
import { play } from '../view/audio.ts';
import { kg } from '../view/glyph.ts';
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
    down = sim.slain.size,
    n = held().length,
    others = sim.decks.filter(r => r !== sim.room).length;
  play('ui');
  const row = (id: string, a: string, b: string, off = false) =>
    `<button data-go="${id}" ${off ? 'aria-disabled="true"' : ''}><span><b>${a}</b><small>${b}</small></span></button>`;
  const o = show(
    `<div class="panel deckm"><h2>${esc(sim.room.name)}</h2>
    ${row('rec', '녹음하기', `체력이 가득 차고, 쓰러지면 여기서 다시 시작한다. 대신 <b>처치한 적이 모두 돌아온다</b>${down ? ` (지금 ${down})` : ''}`)}
    ${row('pass', '녹음하지 않고 지나가기', '처치한 적은 쓰러진 그대로 남는다')}
    ${others ? row('go', '다른 덱으로 이동', '녹음하지 않고 옮겨 간다. 적도 그대로다') : ''}
    ${n ? row('mail', `소포 부치기 <i class="cnt">${n}</i>`, '받는 사람이 남겨 둔 답장이 온다') : ''}
    ${row('fix', '정비', `릴 ${sim.purse}개, 배송 도장 ${sim.stamps}개`)}
    ${sim.save.mods.mixer ? row('mix', '믹스테이프', '곡을 끼우고 뺀다') : ''}</div>`,
    panelKeys,
  );
  const act: Record<string, () => void> = {
    rec() {
      close();
      sim.record();
      app.after();
    },
    pass: quit,
    go: openTravel,
    mail: openMail,
    fix: () => openFix(),
    mix: () => openMix(),
  };
  o.querySelectorAll<HTMLElement>('[data-go]').forEach(b => (b.onclick = act[b.dataset.go!]));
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
    s = sim.save;
  play('ui');
  const o = show(
    `<div class="panel deckm"><h2>정비 <em>릴 ${sim.purse} · 도장 ${sim.stamps}</em></h2>
    <p class="note">릴은 상자에서 나온다. 잇달아 부수면 더 많이 나오고, 한 방의 상자를 전부 부수면 배송 도장이 찍힌다.</p>
    ${(Object.keys(UPGRADES) as UpgradeId[])
      .map(k => {
        const u = UPGRADES[k],
          n = s.up[k] ?? 0,
          t = u.steps[n],
          can = sim.canBuy(k),
          say = { ok: `릴 ${t?.cost}`, max: '완료', reels: `릴 ${t?.cost}`, stamps: `도장 ${t?.stamps} 필요` }[can];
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
void kg;
