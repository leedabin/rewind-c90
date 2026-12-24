/** 무대 장치를 놓을 때 쓰는 공용 도구 */
export interface Stage {
  build(o: any): void;
  decals: string[];
  band?: boolean;
  chrome?: boolean;
  glowLip?: boolean;
  open?: boolean;
  /** 바닥 가시를 고인 물로 그린다 */
  water?: boolean;
}
// 굵은 선 하나 (케이블, 버팀줄)
export const line = (b, x0, y0, x1, y1, z, t, c) => {
  const a = Math.atan2(y1 - y0, x1 - x0),
    ox = -Math.sin(a) * t,
    oy = Math.cos(a) * t;
  b.quad([x0 - ox, y0 - oy, z], [x1 - ox, y1 - oy, z], [x1 + ox, y1 + oy, z], [x0 + ox, y0 + oy, z], c);
};
export const sag = (b, x, y, w, d, z, c, t = 0.05) => {
  let px = x,
    py = y;
  for (let k = 1; k <= 12; k++) {
    const u = k / 12,
      nx = x + w * u,
      ny = y - Math.sin(u * Math.PI) * d;
    line(b, px, py, nx, ny, z, t, c);
    px = nx;
    py = ny;
  }
};
export const fill = (o, w0, fn) => {
  for (const [a, b, y] of o.floors)
    for (let x = a + 0.5 + o.R(); x < b - 2.2;) {
      if (!o.clear(x, y, w0)) {
        x += 1;
        continue;
      }
      x += fn(x, y, b - x) + 0.4 + o.R() * 1.6;
    }
};
