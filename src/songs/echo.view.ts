import { glowSprite } from '../view/parts.ts';
import { type LookCtx, type LookFrame, type RiffCtx, ghostBody } from '../view/songlook.ts';

/** 뒤따르는 잔상 둘. 터뜨리면 지난 3초의 데키가 다시 달린다 */
export const look = ({ world, col }: LookCtx) => {
  const trail = [0, 1].map(i => ghostBody(col, 0.34 - i * 0.14)),
    replay = ghostBody('#8fc0ff', 0.85);
  replay.add(glowSprite('#5a96f0', 3.2, 0.7));
  world.add(...trail, replay);
  return ({ sim, x, y, on, shown, drop }: LookFrame) => {
    const H = sim.hist;
    trail.forEach((e, i) => {
      const h = H[H.length - 1 - (i + 1) * 9];
      e.visible = shown && on && !!h && Math.hypot(h[0] - x, h[1] - y) > 0.25;
      if (!h) return;
      e.position.set(h[0], h[1], -0.4 - i * 0.2);
      e.rotation.y = h[4] * 1.05;
    });
    const path = drop?.path;
    replay.visible = !!path?.length;
    if (!path?.length) return;
    const h = path[Math.min(path.length - 1, Math.floor((drop!.t / drop!.dur) * path.length))];
    replay.position.set(h[0], h[1], 0.1);
    replay.rotation.y = h[4] * 1.05;
  };
};
export const riff = ({ t, st, si, sec, cn, o, inst }: RiffCtx) => {
  if (st % 8 === 0) for (let i = 0; i < 4; i++) inst.tuned.chip(t + i * sec * 1.5, cn(si >> 3) + 24, sec, 0.06 / (i + 1), o);
};
