import type { Of } from '../../things/index.ts';
import * as THREE from 'three';
import { ABILITIES } from '../../abilities/index.ts';
import { SONGS } from '../../songs/index.ts';
import { laserOn, laserWarn, pressBox } from '../../engine/physics.ts';
import { G } from '../glyph.ts';
import type { ModId } from '../../items/mods.ts';
import type { View } from '../entity.ts';
import { MOD_ICONS } from './modicons.ts';
import { MAT, canvas, mesh, tex } from '../kit.ts';
import { B, addMat, cm, dcl, deckReel, glowSprite, grp, laserTex, signTex } from '../parts.ts';

const modTex = (k: ModId) =>
  tex(
    canvas(136, 84, g => {
      g.fillStyle = '#06140e';
      g.fillRect(0, 0, 136, 84);
      g.strokeStyle = g.fillStyle = '#7dffbe';
      g.lineWidth = 4;
      MOD_ICONS[k](g);
      g.fillStyle = 'rgba(0,0,0,.28)';
      for (let y = 0; y < 84; y += 4) g.fillRect(0, y, 136, 2);
    }),
  );

export const scarfView: View<Of<'scarf'>> = ({ e, g, sim, P, at, got }) => {
  const b = B();
  b.ring(0, 0, 0, 0.36, 0.12, 'y', '#7a3a1c', 24, 8)
    .ring(0, 0.1, 0, 0.34, 0.05, 'y', '#c56a34', 24, 6)
    .box(0.3, -0.28, 0.1, 0.16, 0.5, 0.06, '#8c4522', 0.02);
  const m = mesh(b, MAT.metal),
    s = glowSprite('#ffb23c', 3.2, 0.8);
  g.add(m, s);
  return t => {
    g.visible = !got();
    g.position.set(e.x + 0.4, e.y + 0.9 + Math.sin(t * 2.4) * 0.12, 0);
    m.rotation.set(0.45, t * 1.4, 0);
  };
};

export const logView: View<Of<'log'>> = ({ e, g, sim, P, at, got }) => {
  const m = grp(dcl('cassette', 0.72, 0.48, 0, 0, 0.07));
  const b = B();
  b.box(0, 0, 0, 0.74, 0.5, 0.13, '#efe3c6', 0.03);
  m.add(mesh(b));
  const s = glowSprite('#ffd98a', 2.2, 0.5);
  g.add(m, s);
  return t => {
    g.visible = !got();
    g.position.set(e.x + 0.4, e.y + 0.75 + Math.sin(t * 2.4) * 0.12, 0);
    m.rotation.y = Math.sin(t * 1.4) * 0.7;
  };
};

export const trackView: View<Of<'track'>> = ({ e, g, sim, P, at, got }) => {
  const c = SONGS[e.k].col,
    b = B();
  b.box(0, 0, 0, 0.8, 0.54, 0.14, '#2a1a17', 0.04)
    .box(0, 0.1, 0.075, 0.68, 0.2, 0.02, c, 0.01)
    .box(0, -0.1, 0.075, 0.5, 0.16, 0.02, '#efe3c6', 0.03)
    .cyl(-0.13, -0.1, 0.09, 0.055, 0.02, 'z', '#2a1a17', 10)
    .cyl(0.13, -0.1, 0.09, 0.055, 0.02, 'z', '#2a1a17', 10);
  const m = mesh(b),
    s = glowSprite(c, 2.8, 0.75);
  g.add(m, s);
  return t => {
    g.visible = !got();
    g.position.set(e.x + 0.4, e.y + 0.8 + Math.sin(t * 2.4 + e.x) * 0.12, 0);
    m.rotation.y = Math.sin(t * 1.7) * 0.8;
  };
};

export const spoolView: View<Of<'spool'>> = ({ e, g, sim, P, at, got }) => {
  const m = deckReel(0.42, '#fff4da', '#8c3a1c'),
    s = glowSprite('#ffd98a', 2.8, 0.7);
  g.add(m, s);
  return t => {
    g.visible = !got();
    g.position.set(e.x + 0.4, e.y + 0.85 + Math.sin(t * 2.4) * 0.12, 0);
    m.rotation.set(0, Math.sin(t * 1.3) * 0.7, -t * 2);
  };
};

export const modView: View<Of<'mod'>> = ({ e, g, sim, P, at, got }) => {
  const b = B();
  b.box(0, 0, 0, 0.95, 0.8, 0.34, '#e6d6b2', 0.08)
    .box(0, 0.07, 0.17, 0.76, 0.5, 0.04, '#2a1a17', 0.04)
    .box(-0.28, -0.3, 0.17, 0.16, 0.08, 0.05, '#e2622b', 0.02)
    .box(-0.06, -0.3, 0.17, 0.16, 0.08, 0.05, '#cbb68f', 0.02)
    .cyl(0.28, -0.3, 0.18, 0.07, 0.06, 'z', '#1f9f97', 12)
    .cyl(0.34, 0.5, 0, 0.02, 0.3, 'y', '#8d8073', 6)
    .ball(0.34, 0.67, 0, 0.05, 0.05, 0.05, '#ff5a3c', 8);
  const m = new THREE.Group();
  m.add(mesh(b));
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.42), new THREE.MeshBasicMaterial({ map: modTex(e.k) }));
  sc.position.set(0, 0.07, 0.195);
  m.add(sc);
  const s = glowSprite('#6dffb0', 3.4, 0.7),
    bm = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 6, 18, 1, true), addMat('#6dffb0', 0.1));
  bm.position.y = 2.6;
  g.add(m, s, bm);
  return t => {
    g.visible = !got();
    g.position.set(e.x + 0.4, e.y + 0.85, 0);
    m.position.y = Math.sin(t * 2.2) * 0.1;
    m.rotation.y = Math.sin(t * 1.2) * 0.6;
  };
};

export const cellView: View<Of<'cell'>> = ({ e, g, sim, P, at, got }) => {
  const b = B();
  b.cyl(0, 0, 0, 0.26, 0.7, 'y', '#1f9f97', 18)
    .cyl(0, 0.4, 0, 0.11, 0.1, 'y', '#d8cdb8', 12)
    .cyl(0, 0.17, 0, 0.27, 0.16, 'y', '#e7ab3c', 18)
    .cyl(0, -0.34, 0, 0.27, 0.06, 'y', '#2a1a17', 18);
  const m = mesh(b),
    s = glowSprite('#3fe0cf', 3, 0.7);
  g.add(m, s);
  return t => {
    g.visible = !got();
    g.position.set(e.x + 0.4, e.y + 0.8 + Math.sin(t * 2.4) * 0.12, 0);
    m.rotation.y = t * 1.6;
    m.rotation.z = 0.25;
  };
};

export const abilityView: View<Of<'ability'>> = ({ e, g, sim, P, at, got }) => {
  const c = ABILITIES[e.a].col,
    n = { rew: 'cassette', dash: 'cassette2', dbl: 'cassette3', wire: 'cassette', pause: 'cassette2', mag: 'cassette3' }[e.a];
  const b = B();
  b.box(0, 0.12, 0, 2, 0.24, 1.6, '#3a2620', 0.06).box(0, 0.3, 0, 1.4, 0.14, 1.2, '#cbb68f', 0.05);
  g.add(mesh(b));
  const m = new THREE.Group(),
    q = B();
  q.box(0, 0, 0, 1.24, 0.84, 0.18, '#efe3c6', 0.05);
  m.add(mesh(q), dcl(n, 1.2, 0.8, 0, 0, 0.095));
  const s = glowSprite(c, 5, 0.8),
    bm = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 9, 20, 1, true), addMat(c, 0.13));
  bm.position.y = 4.6;
  g.add(m, s, bm);
  return t => {
    const has = !!sim.abil[e.a],
      lock = e.arena && !sim.save.got['arena:' + e.arena];
    m.visible = s.visible = bm.visible = !has && !lock;
    at();
    m.position.y = 1.35 + Math.sin(t * 2) * 0.14;
    s.position.y = 1.35;
    m.rotation.y = Math.sin(t * 1.2) * 0.6;
  };
};
