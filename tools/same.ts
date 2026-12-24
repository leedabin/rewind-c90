/**
 * 구조만 고쳤을 때 쓴다: npm run same [커밋]. 기본은 HEAD.
 * 그 커밋의 규칙과 지금 규칙을 같은 입력으로 돌려, 방마다 한 프레임도 다르지 않은지 견준다.
 * 게임 내용을 바꾼 뒤에는 다르게 나오는 것이 맞다.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('..', import.meta.url)),
  rev = process.argv[2] ?? 'HEAD',
  old = mkdtempSync(join(tmpdir(), 'rewind-'));
try {
  execFileSync('tar', ['x', '-C', old], { input: execFileSync('git', ['archive', rev, 'src'], { cwd: here, maxBuffer: 1e9 }) });
  const run = (dir: string) =>
    JSON.parse(execFileSync('node', [join(here, 'tools/trace.ts'), dir], { maxBuffer: 1e8 }).toString()) as {
      rooms: Record<string, string>;
      events: string[];
      fought: number;
    };
  const a = run(old),
    b = run(here),
    diff = Object.keys({ ...a.rooms, ...b.rooms }).filter(k => a.rooms[k] !== b.rooms[k]);
  console.log(`방 ${Object.keys(b.rooms).length}곳, 일어난 사건 ${b.events.length}종, 끝까지 간 중간보스 싸움 ${b.fought}번`);
  console.log(diff.length ? `${rev}와 다르게 움직이는 방: ${diff.join(' ')}` : `${rev}와 똑같이 움직인다`);
  process.exitCode = diff.length ? 1 : 0;
} finally {
  rmSync(old, { recursive: true });
}
