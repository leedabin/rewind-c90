/** 게임패드 진동. 단계 = [ms, 강한 모터, 약한 모터, 트리거]. 더 중요한 진동이 울리는 동안 약한 진동은 끼어들지 못한다. */
import { app } from './state.ts';
import { input } from './input.ts';

type Step = [ms: number, strong: number, weak: number, trigger?: number];
let until = 0,
  prio = 0,
  seq = 0;

export const HAPTICS: Record<string, [Step[], number]> = {
  hurt: [
    [
      [240, 1, 1, 0.8],
      [70, 0, 0],
      [150, 0.6, 0.4],
    ],
    3,
  ],
  dying: [[[650, 1, 0.8, 1]], 4],
  drop: [
    [
      [90, 0, 0.3],
      [320, 1, 0.8, 0.6],
    ],
    3,
  ],
  dropReady: [
    [
      [60, 0, 0.5],
      [60, 0, 0],
      [60, 0, 0.5],
    ],
    1,
  ],
  wave: [[[160, 0.9, 0.4]], 3],
  boom: [[[280, 1, 0.6]], 2],
  slam: [[[280, 1, 0.6]], 2],
  kill: [[[80, 0.35, 0.5]], 1],
  bossHit: [[[90, 0.4, 0.6]], 1],
  deflect: [[[70, 0.2, 0.6]], 1],
  hook: [[[70, 0.15, 0.55, 0.4]], 1],
  winch: [[[180, 0.6, 0.5]], 2],
  crank: [[[60, 0.1, 0.4]], 1],
  boing: [[[60, 0.1, 0.4]], 0],
};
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
  for (const [ms, strongMagnitude, weakMagnitude, tr = 0] of steps) {
    if (id !== seq) return 'busy';
    if (strongMagnitude || weakMagnitude)
      try {
        const o = { startDelay: 0, duration: ms, strongMagnitude, weakMagnitude },
          dual = () => a.playEffect('dual-rumble', o);
        if (!a.playEffect)
          a.pulse(Math.max(strongMagnitude, weakMagnitude), ms)?.catch?.(() => {
            failed = true;
          });
        else
          (tr && a.effects?.includes?.('trigger-rumble')
            ? a.playEffect('trigger-rumble', { ...o, leftTrigger: tr, rightTrigger: tr }).catch(dual)
            : dual()
          )?.catch?.(() => {
            failed = true;
          });
      } catch {
        return 'fail';
      }
    await new Promise(f => setTimeout(f, ms));
  }
  return failed ? 'fail' : 'sent';
}
