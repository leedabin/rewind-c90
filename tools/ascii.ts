/** 방 모양을 글자로 본다: node tools/ascii.ts dock hull */
import { T } from '../src/engine/constants.ts';
import { buildWorld } from '../src/world/build.ts';

const W = buildWorld(),
  G: Record<number, string> = {
    [T.AIR]: ' ',
    [T.SOLID]: '#',
    [T.ONEWAY]: '=',
    [T.SPIKE_U]: '^',
    [T.SPIKE_D]: 'v',
    [T.CONV_R]: '>',
    [T.CONV_L]: '<',
    [T.NOISE]: '%',
  };
const S: Record<string, string> = {
  start: 'P',
  deck: 'S',
  ability: 'A',
  log: '*',
  mod: '*',
  track: '*',
  cell: '*',
  spool: '*',
  scarf: '*',
  crate: 'c',
  tnt: 't',
  bounce: 'o',
  bouncepad: 'o',
  laser: '|',
  press: 'I',
  door: 'D',
  gate: 'G',
  mover: '_',
  fall: '_',
  hook: 'O',
  parcel: 'P',
  rubble: '%',
  mini: 'M',
  drip: ':',
  strap: '~',
  switch: 'x',
};
for (const id of process.argv.slice(2)) {
  const r = W.rooms[id];
  console.log(`\n${id} ${r.name} ${r.W}x${r.H}  문: ${r.doors.map(d => `${d.side}→${d.to}${d.need ? `(${d.need})` : ''}`).join(' ')}`);
  for (let y = r.H - 1; y >= 0; y--) {
    const row = Array.from({ length: r.W }, (_, x) => G[W.at(r.x + x, r.y + y)]);
    for (const e of r.ents) if (Math.floor(e.y - r.y) === y && e.type !== 'arena') row[Math.floor(e.x - r.x)] = S[e.type] ?? 'e';
    console.log(String(y).padStart(2) + ' ' + row.join(''));
  }
}
