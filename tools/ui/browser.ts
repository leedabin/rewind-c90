/** 화면 검사의 토대: 빌드한 게임을 띄우고, 키보드와 가짜 패드로 조작하고, 결과를 OK/FAIL로 적는다 */
import { mkdirSync, rmSync } from 'node:fs';
import { chromium, type Browser, type Page } from 'playwright-core';
import { preview } from 'vite';

declare global {
  interface Window {
    // 게임이 검사 도구에게 열어 두는 문. main.ts의 끝에 있다
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    game: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    pad: any;
  }
}

export type Json = Record<string, unknown>;
export interface Open {
  /** 주소 뒤에 붙는 개발용 시작 옵션 */
  q?: string;
  /** 열기 전에 넣어 둘 저장: 이름 → 내용 */
  store?: Record<string, unknown>;
  /** Xbox 패드를 꽂은 것으로 한다 */
  pad?: boolean;
  /** 제목 화면을 지나 바로 플레이한다 */
  play?: boolean;
  size?: [number, number];
}

export class Rig {
  bad = 0;
  private name = '';
  private shots = 0;
  private browser: Browser;
  private url: string;
  private stop: () => Promise<void>;
  private dir: string | null;
  private constructor(browser: Browser, url: string, stop: () => Promise<void>, dir: string | null) {
    this.browser = browser;
    this.url = url;
    this.stop = stop;
    this.dir = dir;
  }

  static async start(dir: string | null) {
    const srv = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' }),
      at = srv.httpServer.address() as { port: number };
    if (dir) {
      rmSync(dir, { recursive: true, force: true });
      mkdirSync(dir, { recursive: true });
    }
    const browser = await chromium
      .launch({
        executablePath: process.env.CHROME || undefined,
        args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
      })
      .catch(e => {
        console.error('Chromium을 찾지 못했다. 한 번만 설치하면 된다: npx playwright-core install chromium');
        throw e;
      });
    return new Rig(browser, `http://127.0.0.1:${at.port}/`, async () => void (await browser.close(), await srv.close()), dir);
  }
  async close() {
    await this.stop();
  }

  ok(what: string, pass: unknown, why: unknown = '') {
    if (!pass) this.bad++;
    console.log(
      `${pass ? 'OK  ' : 'FAIL'} ${this.name}: ${what}${pass ? '' : '  ' + (typeof why === 'string' ? why : JSON.stringify(why))}`,
    );
  }

  /** 검사 하나. 중간에 멈추거나 페이지에서 오류가 나면 실패다 */
  async test(name: string, o: Open, body: (t: Play) => Promise<void>) {
    this.name = name;
    const t0 = performance.now();
    const c = await this.browser.newContext({ viewport: { width: o.size?.[0] ?? 960, height: o.size?.[1] ?? 600 } }),
      errors: string[] = [];
    c.setDefaultTimeout(20000);
    // 글꼴은 바깥에서 받는다. 검사는 인터넷 없이도 돌아야 하고, 게임도 글꼴 없이 시작돼야 한다
    await c.route(
      u => u.hostname !== '127.0.0.1',
      r => r.abort(),
    );
    if (o.pad) await c.addInitScript(plugPad);
    if (o.store)
      await c.addInitScript(s => {
        if (sessionStorage.getItem('put')) return; // 새로 고쳐도 다시 넣지 않는다
        sessionStorage.setItem('put', '1');
        for (const k in s) localStorage.setItem(k, JSON.stringify(s[k]));
      }, o.store);
    const page = await c.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => {
      if (m.type() === 'error' && !/ERR_FAILED|404/.test(m.text())) errors.push(m.text());
    });
    try {
      await page.goto(this.url + (o.q ?? ''));
      const t = new Play(page, this);
      await t.ready();
      // 찍어 둘 것이 아니면 작게 그려 빨리 돈다
      if (!this.dir) await page.evaluate(() => (window.game.ren.r.setPixelRatio(0.3), (window.game.ren.resize = () => {})));
      if (o.play) await page.evaluate(() => window.game.setMode('play'));
      await body(t);
    } catch (e) {
      this.ok('끝까지 진행된다', false, String(e).split('\n').slice(0, 3).join(' '));
    }
    this.ok('페이지 오류가 없다', !errors.length, errors.slice(0, 3).join(' / ').slice(0, 400));
    await c.close();
    console.log(`     ${((performance.now() - t0) / 1000).toFixed(0)}초`);
  }
  async shot(page: Page, what: string) {
    if (this.dir)
      await page.screenshot({
        path: `${this.dir}/${String(++this.shots).padStart(2, '0')} ${this.name} ${what}.jpg`,
        type: 'jpeg',
        quality: 85,
      });
  }
}

/** 게임 한 판을 다루는 손 */
export class Play {
  readonly page: Page;
  private rig: Rig;
  constructor(page: Page, rig: Rig) {
    this.page = page;
    this.rig = rig;
  }
  ok = (what: string, pass: unknown, why?: unknown) => this.rig.ok(what, pass, why);
  shot = (what: string) => this.rig.shot(this.page, what);
  ready = () => this.page.waitForFunction(() => window.game, null, { timeout: 60000 });
  key = (...ks: string[]) => ks.reduce((p, k) => p.then(() => this.page.keyboard.press(k)), Promise.resolve());
  /** 버튼을 누른다. 화면에 보이고 다른 것에 가려지지 않았을 때만 */
  click = async (s: string) => {
    const hit = await this.until(q => {
      const e = document.querySelector<HTMLElement>(q);
      if (!e) return false;
      e.scrollIntoView({ block: 'nearest' });
      const b = e.getBoundingClientRect(),
        top = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
      return !!top && e.contains(top);
    }, s);
    if (!hit) throw new Error(`누를 수 없다: ${s}`);
    await this.see(q => document.querySelector<HTMLElement>(q)!.click(), s);
  };
  /** 규칙과 화면 상태를 들여다본다. 함수는 브라우저 안에서 돈다 */
  see = <T, A = undefined>(f: (a: A) => T, a?: A) => this.page.evaluate(f as (a: unknown) => T, a);
  /** 그렇게 될 때까지 기다린다. 끝내 안 되면 false */
  until = <A = undefined>(f: (a: A) => unknown, a?: A, ms = 8000) =>
    this.page
      .waitForFunction(f as (a: unknown) => unknown, a, { timeout: ms })
      .then(() => true)
      .catch(() => false);
  wait = (ms: number) => this.page.waitForTimeout(ms);
  /** 키 설정이 새 버튼을 듣기 시작할 때까지. 느린 컴퓨터에서도 맞도록 페이지의 시계로 잰다 */
  beat = () => this.see(() => new Promise<void>(r => setTimeout(r, 300)));
  /** 지금 고른 버튼의 글자 */
  focus = () => this.see(() => document.activeElement?.textContent?.trim().slice(0, 40) ?? '');
  /** 보이는 버튼의 글자 */
  buttons = () =>
    this.see(() =>
      [...document.querySelectorAll<HTMLElement>('button')]
        .filter(b => b.offsetParent && !b.closest('#pad'))
        .map(b => b.textContent!.trim()),
    );
  text = (s = '#over') => this.see(q => document.querySelector<HTMLElement>(q)?.innerText ?? '', s);
  /** 지금 방의 덱 앞에 선다 */
  toDeck = async () => {
    await this.see(() => {
      const { sim } = window.game,
        d = sim.room.ents.find((e: { type: string }) => e.type === 'deck');
      Object.assign(sim.p, { x: d.x + 1, y: d.y, vx: 0, vy: 0 });
    });
    return this.until(() => window.game.sim.deck);
  };
  /** 패드 버튼을 한 번 누른다 */
  tap = async (n: number) => {
    await this.see(i => void (window.pad.buttons[i] = { pressed: true, value: 1 }), n);
    await this.frames(2);
    await this.see(i => void (window.pad.buttons[i] = { pressed: false, value: 0 }), n);
    await this.frames(2);
  };
  /** 게임이 화면을 n번 그릴 때까지 */
  frames = (n: number) =>
    this.see(
      k =>
        new Promise<void>(r => {
          const f = () => (k-- > 0 ? requestAnimationFrame(f) : r());
          f();
        }),
      n,
    );
}

function plugPad() {
  const log: unknown[] = [];
  window.pad = {
    id: 'Xbox Wireless Controller',
    index: 0,
    connected: true,
    mapping: 'standard',
    axes: [0, 0, 0, 0],
    buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })),
    timestamp: 1,
    log,
    vibrationActuator: {
      playEffect(_: string, o: { duration: number; strongMagnitude: number; weakMagnitude: number }) {
        log.push([o.duration, o.strongMagnitude, o.weakMagnitude]);
        return Promise.resolve('complete');
      },
    },
  };
  navigator.getGamepads = () => [window.pad, null, null, null];
}
