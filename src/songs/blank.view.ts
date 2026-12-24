import type { RiffCtx } from '../view/songlook.ts';

// 하얀 목도리는 데키가 직접 물들인다 (blank.ts의 whiteScarf)
export const riff = ({ t, st, o, inst }: RiffCtx) => {
  if (st === 0) inst.drop(t, 60, 40, 0.2, 0.2, 0.5, o);
};
