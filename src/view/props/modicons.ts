/** 장치의 작은 화면에 뜨는 그림. 136x84, 선은 정해진 초록이다 */
import type { ModId } from '../../items/mods.ts';

export const MOD_ICONS: Record<ModId, (g: CanvasRenderingContext2D) => void> = {
  map(g) {
    for (const [x, y, w, h] of [
      [14, 44, 34, 26],
      [48, 44, 26, 26],
      [74, 14, 24, 56],
      [98, 14, 24, 24],
    ])
      g.strokeRect(x, y, w, h);
    g.beginPath();
    g.arc(86, 30, 5, 0, 7);
    g.fill();
  },
  mixer(g) {
    [
      [24, 30],
      [52, 54],
      [80, 22],
      [108, 44],
    ].forEach(([x, y]) => {
      g.fillRect(x - 1, 12, 3, 60);
      g.fillRect(x - 9, y, 19, 9);
    });
  },
  scope(g) {
    g.beginPath();
    for (let x = 8; x < 128; x += 3) {
      const y = 42 + Math.sin(x * 0.16) * 26 * Math.sin(x * 0.024);
      x > 8 ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
  },
  manual(g) {
    g.strokeRect(28, 14, 40, 56);
    g.strokeRect(68, 14, 40, 56);
    for (let i = 0; i < 4; i++) {
      g.fillRect(35, 24 + i * 11, 26, 3);
      g.fillRect(75, 24 + i * 11, 26, 3);
    }
  },
  travel(g) {
    for (const x of [34, 102]) {
      g.strokeRect(x - 20, 24, 40, 30);
      g.beginPath();
      g.arc(x - 8, 39, 5, 0, 7);
      g.arc(x + 8, 39, 5, 0, 7);
      g.fill();
    }
    g.beginPath();
    g.moveTo(34, 54);
    g.bezierCurveTo(34, 86, 102, 86, 102, 54);
    g.stroke();
  },
  diary(g) {
    g.strokeRect(38, 12, 60, 60);
    for (let i = 0; i < 4; i++) g.fillRect(48, 24 + i * 11, 40 - (i % 2) * 12, 3);
    for (let i = 0; i < 5; i++) g.fillRect(32, 17 + i * 11, 12, 4);
  },
  slides(g) {
    g.strokeRect(40, 14, 56, 40);
    g.beginPath();
    g.moveTo(46, 50);
    g.lineTo(62, 30);
    g.lineTo(74, 42);
    g.lineTo(82, 34);
    g.lineTo(92, 50);
    g.fill();
    g.fillRect(12, 24, 16, 24);
    g.fillRect(108, 24, 16, 24);
    g.fillRect(30, 62, 76, 5);
  },
};
