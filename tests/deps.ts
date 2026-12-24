/**
 * 의존 방향 검사. 아래층은 위층을 모른다: engine ← 콘텐츠 ← game ← view ← app.
 * 타입만 가져오는 것(import type)은 실행에 남지 않으므로 세지 않는다. 원칙은 docs/ARCHITECTURE.md.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../src/', import.meta.url)),
  files = (readdirSync(root, { recursive: true }) as string[]).filter(f => f.endsWith('.ts')).map(f => f.replaceAll('\\', '/'));
const LAYERS = ['engine', 'content', 'game', 'view', 'app'] as const;
const CONTENT = ['abilities', 'items', 'songs', 'story', 'things', 'world', 'zones'];
const layer = (f: string) => {
  if (/\.view\.ts$|\/stage\.ts$|^zones\/views\.ts$/.test(f)) return 'view';
  const top = f.split('/')[0];
  return CONTENT.includes(top) ? 'content' : f === 'main.ts' ? 'app' : (top as (typeof LAYERS)[number]);
};
const to = new Map<string, string[]>(),
  up: string[] = [],
  heavy: string[] = [];
for (const f of files) {
  const src = readFileSync(join(root, f), 'utf8'),
    list: string[] = [];
  for (const [, what, from] of src.matchAll(/^(?:import|export)\s+([^;]*?)\s*from\s+'([^']+)'/gm)) {
    // { type A, type B }처럼 전부 타입이면 실행에 남지 않는다
    const inner = /^\{([^}]*)\}$/.exec(what.trim())?.[1];
    if (/^type\b/.test(what) || inner?.split(',').every(n => !n.trim() || n.trim().startsWith('type '))) continue;
    if (!from.startsWith('.')) {
      if (LAYERS.indexOf(layer(f)) < 3) heavy.push(`${f} → ${from}`);
      continue;
    }
    const g = normalize(join(dirname(f), from)).replaceAll('\\', '/');
    if (!g.endsWith('.ts')) continue;
    list.push(g);
    if (LAYERS.indexOf(layer(g)) > LAYERS.indexOf(layer(f))) up.push(`${f} → ${g}`);
  }
  to.set(f, list);
}
/** 서로 물고 도는 파일 묶음 */
const loops: string[][] = [];
{
  const index = new Map<string, number>(),
    low = new Map<string, number>(),
    stack: string[] = [];
  const visit = (f: string) => {
    index.set(f, index.size);
    low.set(f, index.get(f)!);
    stack.push(f);
    for (const g of to.get(f) ?? []) {
      if (!index.has(g)) visit(g);
      if (stack.includes(g)) low.set(f, Math.min(low.get(f)!, low.get(g)!));
    }
    if (low.get(f) !== index.get(f)) return;
    const set = stack.splice(stack.indexOf(f));
    if (set.length > 1) loops.push(set);
  };
  for (const f of files) if (!index.has(f)) visit(f);
}
/** 규칙 파일 옆에 모델이 있는지. 화면 쪽 목록은 파일을 보고 저절로 만들어지므로 타입 검사가 빠진 것을 잡지 못한다 */
const lone = files.filter(
  f =>
    (/^zones\/\w+\/enemies\/\w+\.ts$/.test(f) || /^zones\/minis\/\w+\.ts$/.test(f) || /^songs\/\w+\.ts$/.test(f)) &&
    !/\/(index|rules|song)\.ts$/.test(f) &&
    !files.includes(f.replace('.ts', '.view.ts')),
);
/** 엔진, 규칙, 화면의 공통 코드가 특정 콘텐츠의 이름을 아는지. 다른 점은 그 콘텐츠의 속성으로 적는다 */
const picky = files
  .filter(f => /^(engine|game|view|app)\/|^main\.ts/.test(f))
  .flatMap(f =>
    readFileSync(join(root, f), 'utf8')
      .split('\n')
      .flatMap((l, n) =>
        /\b(r|room)\.id === '|\bk === '(up|bass|magnet|cancel|echo|lull|blank)'|(mini|e|q)\??\.k === '/.test(l) ? [`${f}:${n + 1}`] : [],
      ),
  );
export const report: [string, boolean, string][] = [
  ['아래층이 위층을 가져다 쓰지 않는다', !up.length, up.join('  ')],
  ['규칙과 콘텐츠는 바깥 라이브러리를 쓰지 않는다', !heavy.length, heavy.join('  ')],
  ['적, 중간보스, 곡마다 모델이 있다', !lone.length, lone.join(' ')],
  ['공통 코드가 방, 곡, 보스의 이름을 비교하지 않는다', !picky.length, picky.join(' ')],
  ['서로 물고 도는 파일이 없다', !loops.length, loops.map(l => l.join(' ')).join(' | ')],
];
