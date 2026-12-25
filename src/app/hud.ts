/** 플레이 중 화면 위에 겹치는 정보 */
import { ABILITIES, type Ability } from '../abilities/index.ts';
import { one } from '../engine/find.ts';
import { SONGS } from '../songs/index.ts';
import { MINIS } from '../zones/minis/index.ts';
import { setCalm, setFlow, setMix } from '../view/audio.ts';
import type { AbilityId } from '../engine/types.ts';
import { kg } from '../view/glyph.ts';
import { $, app } from './state.ts';

/** 얻은 능력의 버튼과 기호 */
const MARKS = (Object.entries(ABILITIES) as [AbilityId, Ability][]).filter(([, a]) => a.mark);
let shown = '-';
let toastTimer = 0;
export function toast(a: string, b = '', cls = '') {
  const e = $('#toast');
  e.innerHTML = '<b></b><span></span>';
  e.firstElementChild!.textContent = a;
  e.lastElementChild!.textContent = b;
  e.className = 'show ' + cls;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    e.className = '';
  }, 2600);
}
const width = (id: string, k: number) => {
  $(id).style.width = `${Math.max(0, Math.min(1, k)) * 100}%`;
};

export function drawHud() {
  const { sim } = app,
    s = sim.save,
    p = sim.p,
    tape = Math.max(0, p.tape) / 100;
  $('#cells').innerHTML =
    Array.from({ length: s.cells }, (_, i) => `<i class="${i < p.hp ? 'on' : ''}"></i>`).join('') +
    (sim.give('guard') ? `<i class="sh ${sim.shield ? 'on' : ''}"></i>` : '');
  $('#hud').classList.toggle('norew', !sim.abil.rew);
  $('#rl').setAttribute('r', String(7 + 11 * Math.sqrt(tape)));
  $('#rr').setAttribute('r', String(7 + 11 * Math.sqrt(1 - tape)));
  width('#tapef', tape);
  $('#tape').classList.toggle('low', p.tape < 14);
  $('#reels').textContent = String(sim.purse);
  width('#hdrop', s.bank / sim.reelsPerCell);
  const own = MARKS.filter(([k]) => sim.abil[k]);
  if (own.join() !== shown) {
    shown = own.join();
    $('#abil').innerHTML = own.map(([k, a]) => `<span id="ab-${k}">${kg(a.act)}${a.mark}</span>`).join('');
  }

  // 녹음 레벨. 타이틀곡이 있으면 가득 찼을 때 터뜨릴 버튼이 켜진다
  const k = sim.drop?.k ?? sim.title,
    lv = sim.drop ? 1 - sim.drop.t / sim.drop.dur : sim.flow / 100,
    n = Math.round(lv * 16),
    f = $('#flow');
  f.classList.toggle('on', !!k || n > 0);
  f.classList.toggle('ready', sim.dropReady);
  f.classList.toggle('live', !!sim.drop);
  if (k) f.style.setProperty('--song', SONGS[k].col);
  $('#flown').textContent = k ? (sim.drop ? SONGS[k].drop : SONGS[k].name) : '';
  [...$('#flowb').children].forEach((q, i) => q.classList.toggle('v', i < n));
  setFlow(sim.drop ? 3 : sim.flowLv());
  setMix(k, !!sim.drop);
  setCalm(app.mode === 'play' && !sim.fighting && !!one(sim.room, 'deck'));

  const m = sim.mini,
    b = m ?? sim.boss;
  $('#boss').hidden = !sim.fighting;
  if (sim.fighting) {
    $('#bossn').textContent = m ? MINIS[m.k].text.name : '소거 헤드 NULL';
    width('#bossf', b.hp / b.max);
  }
}
