/**
 * 고친 파일을 보고 필요한 검사만 고른다: npm run check [커밋]. 기본은 HEAD에서 달라진 것.
 * 게임이 커져도 검사 시간은 고친 만큼만 걸려야 한다. 전부 돌리는 것은 배포 앞에서 한 번이면 된다 (--full).
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('..', import.meta.url)),
  args = process.argv.slice(2),
  full = args.includes('--full'),
  git = (...a: string[]) => execFileSync('git', a, { cwd }).toString().split('\n').filter(Boolean),
  files = [
    ...git('diff', '--name-only', args.find(a => !a.startsWith('--')) ?? 'HEAD'),
    ...git('ls-files', '--others', '--exclude-standard'),
  ],
  has = (re: RegExp) => full || files.some(f => re.test(f)),
  /** 고친 것이 전부 한 구역의 방이나 무대라면 그 구역의 방만 그려 본다 */
  screen = files.filter(f => /^src\//.test(f)),
  zones = [...new Set(screen.map(f => /^src\/zones\/(\w+)\//.exec(f)?.[1] ?? '*'))],
  few = !full && !zones.includes('*') && !zones.includes('minis') ? `--zones=${zones.join(',')}` : '';

const plan: [string, string[]][] = [
  ['타입', ['run', '-s', 'typecheck']],
  ['규칙', ['test']],
];
// 지형이 그대로인 방은 건너뛰고, 고친 방도 영향이 닿는 발판만 다시 푼다
if (has(/^src\/(engine|game|things|world|zones\/\w+\/(rooms|index)\.ts)|^tools\/(world|solve)/))
  plan.push(['세계', ['run', '-s', 'world']]);
if (has(/^src\/(engine|game|things|zones\/minis\/(?!.*view))|^tools\/minis/)) plan.push(['중간보스', ['run', '-s', 'minis']]);
const ui: string[] = [];
if (has(/^src\/(app|story|items|abilities|main|engine|game)|^index\.html|^tools\/ui/))
  ui.push('첫 게임,옛 저장,프로필,메뉴,재생 덱,정비,패드,차단기,중간보스,주우면,도감');
if (has(/^src\/(view|things|world|zones|songs)/)) ui.push('방 전부,도감');
if (ui.length)
  plan.push([
    `화면(${ui.length > 1 ? '메뉴와 방' : ui[0].startsWith('방 전부') ? `방 ${few.slice(8) || '전부'}` : '메뉴'})`,
    ['run', '-s', 'ui', '--', ui.join(), few].filter(Boolean),
  ]);

console.log(files.length ? `고친 파일 ${files.length}개 → ${plan.map(p => p[0]).join(', ')}` : '고친 것이 없다');
let bad = 0;
for (const [name, cmd] of files.length || full ? plan : []) {
  const t = performance.now(),
    r = spawnSync('npm', cmd, { cwd, encoding: 'utf8', maxBuffer: 1e8 }),
    out = (r.stdout + r.stderr).split('\n').filter(l => /FAIL|error TS|Error:|실패/.test(l));
  if (r.status) bad++;
  console.log(
    `${r.status ? 'FAIL' : 'OK  '} ${name} ${((performance.now() - t) / 1000).toFixed(0)}초${r.status ? '\n' + out.slice(0, 20).join('\n') : ''}`,
  );
}
process.exitCode = bad ? 1 : 0;
