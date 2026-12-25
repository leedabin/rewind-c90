/**
 * 게임패드 진동. 단계 = [ms, 강한 모터(저음), 약한 모터(고음)]. 더 중요한 진동이 울리는 동안 약한 진동은 끼어들지 못한다.
 * 세기의 기준은 출시된 플랫포머가 쓰는 세 단계(약 0.15, 중 0.4, 강 1.0 / 0.1초, 0.25초, 0.5초)를 따른다.
 * 자주 일어나는 일은 약한 모터만 짧게, 드문 일일수록 굵게. 반복되는 동작에는 아예 넣지 않는다.
 */
import type { EventName } from '../engine/events.ts';
import { app } from './state.ts';
import { input } from './input.ts';

type Step = [ms: number, strong: number, weak: number];
let until = 0,
  prio = 0,
  seq = 0;

/** 세게 시작해 곧바로 잦아드는 한 번의 충격 */
const hit = (ms: number, strong: number, weak: number): Step[] => [
  [ms * 0.4, strong, weak],
  [ms * 0.6, strong * 0.35, weak * 0.45],
];
export const HAPTICS: Partial<Record<EventName, [Step[], number]>> = {
  hurt: [hit(190, 0.4, 0.3), 3],
  dying: [hit(420, 0.6, 0.3), 4],
  drop: [hit(320, 0.5, 0.35), 3],
  miniDead: [hit(480, 0.7, 0.4), 4],
  bossDead: [hit(500, 0.8, 0.4), 4],
  wave: [hit(130, 0.35, 0.15), 3],
  boom: [hit(200, 0.4, 0.2), 2],
  rubble: [hit(260, 0.45, 0.25), 2],
  slam: [hit(140, 0.3, 0.12), 2],
  halt: [[[60, 0.22, 0.05]], 2],
  roll: [[[35, 0, 0.14]], 1],
  dub: [hit(160, 0.15, 0.2), 2],
  jam: [hit(180, 0.2, 0.2), 2],
  winch: [hit(160, 0.15, 0.2), 2],
  breaker: [hit(200, 0.25, 0.2), 2],
  bossHit: [[[55, 0.05, 0.22]], 1],
  dropReady: [[[45, 0, 0.18]], 1],
  deflect: [[[45, 0, 0.2]], 1],
  hook: [[[45, 0, 0.18]], 1],
  crank: [[[35, 0, 0.14]], 1],
  kill: [[[45, 0, 0.14]], 0],
};
const LEVEL = [0, 0.55, 1, 1.6];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const actuator = (): any => (input.pad as any)?.vibrationActuator ?? (input.pad as any)?.hapticActuators?.[0];

export async function rumble(steps: Step[], pri = 0, force = false): Promise<'off' | 'none' | 'busy' | 'fail' | 'sent'> {
  if (!force && (input.last !== 'pad' || !app.opt.rumble)) return 'off';
  const a = actuator();
  if (!a) return 'none';
  const now = performance.now();
  if (now < until && pri < prio) return 'busy';
  const id = ++seq;
  prio = pri;
  until = now + steps.reduce((n, s) => n + s[0], 0);
  let failed = false;
  const k = force ? Math.max(LEVEL[app.opt.rumble], LEVEL[1]) : LEVEL[app.opt.rumble];
  for (const [ms, s0, w0] of steps) {
    const strongMagnitude = Math.min(1, s0 * k),
      weakMagnitude = Math.min(1, w0 * k);
    if (id !== seq) return 'busy';
    if (strongMagnitude || weakMagnitude)
      try {
        const o = { startDelay: 0, duration: ms, strongMagnitude, weakMagnitude };
        (a.playEffect ? a.playEffect('dual-rumble', o) : a.pulse(Math.max(strongMagnitude, weakMagnitude), ms))?.catch?.(() => {
          failed = true;
        });
      } catch {
        return 'fail';
      }
    await new Promise(f => setTimeout(f, ms));
  }
  return failed ? 'fail' : 'sent';
}
