/** The 12/4 trip page's spider battle: a turn-based encounter in the style of old handheld monster games.
 *  吳聲樂 throws a stick (the spider always dodges, as on the day); 曾紘杰 smashes twice and wins.
 *  Plays a silent demo while on screen; "Start" hands control to the visitor and turns on the music. */
import { sfx, music, setMuted, isMuted } from './chiptune';

type Who = 'wu' | 'tseng';
type Move = 'throw' | 'glare' | 'smash' | 'poke' | 'swap' | 'run';

const root = document.querySelector<HTMLElement>('[data-battle]');
if (root) init(root);

function init(root: HTMLElement) {
  const zh = document.documentElement.lang.startsWith('zh');
  const names = JSON.parse(root.dataset.names!) as Record<Who, string>;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const arena = $('[data-arena]');
  const me = $('[data-me]');
  const foe = $('[data-foe]');
  const stick = $('[data-stick]');
  const say = $('[data-say]');
  const pop = $('[data-pop]');
  const cover = $('[data-cover]');
  const startBtn = $<HTMLButtonElement>('[data-start]');
  const muteBtn = $<HTMLButtonElement>('[data-mute]');
  const cmds = [...root.querySelectorAll<HTMLButtonElement>('[data-cmd]')];
  const foeBar = $('[data-hp="foe"]');
  const meBar = $('[data-hp="me"]');
  const meName = $('[data-me-name]');
  const meHp = $('[data-me-hp]');

  const MOVES: Record<Who, [Move, Move]> = { wu: ['throw', 'glare'], tseng: ['smash', 'poke'] };
  const LABEL: Record<Move, string> = zh
    ? { throw: '丟樹枝', glare: '瞪牠', smash: '重擊', poke: '戳戳', swap: '換人', run: '逃跑' }
    : { throw: 'Throw stick', glare: 'Glare', smash: 'Smash', poke: 'Poke', swap: 'Switch', run: 'Run' };
  const MAX = { foe: 30, me: 20 };

  let who: Who = 'wu';
  let hp = { foe: MAX.foe, wu: MAX.me, tseng: MAX.me };
  let busy = false;
  let live = false; // the visitor is playing (not the demo)
  let run = 0; // bumps to cancel a running demo
  let visible = false;

  const wait = (ms: number) => new Promise((r) => setTimeout(r, reduce ? Math.min(ms, 250) : ms));
  const frame = (el: HTMLElement, f: number) => el.style.setProperty('--f', String(f));
  const sound = (fn: () => void) => { if (live) fn(); };

  async function line(text: string, ms = 1100) {
    say.textContent = text;
    await wait(ms);
  }
  function bars() {
    const set = (el: HTMLElement, v: number, max: number) => {
      const p = Math.max(0, v) / max;
      el.style.setProperty('--p', String(p));
      el.dataset.level = p > 0.5 ? 'ok' : p > 0.2 ? 'low' : 'crit';
    };
    set(foeBar, hp.foe, MAX.foe);
    set(meBar, hp[who], MAX.me);
    meHp.textContent = `${Math.max(0, hp[who])}/${MAX.me}`;
    meName.textContent = names[who];
  }
  function menu() {
    const list: Move[] = [...MOVES[who], 'swap', 'run'];
    cmds.forEach((b, i) => { b.textContent = LABEL[list[i]]; b.dataset.move = list[i]; b.disabled = !live || busy; });
  }
  function popText(text: string) {
    pop.textContent = text;
    pop.classList.remove('show');
    void pop.offsetWidth;
    pop.classList.add('show');
  }
  function shake(el: HTMLElement) {
    if (!reduce) el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 240, iterations: 2 });
  }
  function setWho(w: Who) {
    who = w;
    me.dataset.who = w;
    frame(me, 0);
    bars();
  }

  async function enter() {
    for (const x of me.getAnimations()) x.cancel(); // drop the held exit pose
    if (reduce) return;
    await me.animate([{ transform: 'translateX(-120%)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' }).finished;
  }
  async function leave() {
    if (reduce) return;
    await me.animate([{ transform: 'none' }, { transform: 'translateX(-120%)' }], { duration: 300, easing: 'ease-in', fill: 'forwards' }).finished;
  }

  async function throwStick(hit: boolean) {
    const a = arena.getBoundingClientRect();
    const m = me.getBoundingClientRect();
    const f = foe.getBoundingClientRect();
    const x0 = m.left - a.left + m.width * 0.72, y0 = m.top - a.top + m.height * 0.1;
    const x1 = f.left - a.left + f.width / 2, y1 = f.top - a.top + f.height * 0.72;
    const x2 = hit ? x1 : x1 + a.width * 0.12, y2 = hit ? y1 : y1 - a.height * 0.3;
    stick.style.left = `${x0}px`;
    stick.style.top = `${y0}px`;
    stick.hidden = false;
    if (!reduce) {
      await stick.animate([
        { transform: 'translate(0, 0) rotate(0deg)' },
        { transform: `translate(${x2 - x0}px, ${y2 - y0}px) rotate(${hit ? 540 : 900}deg)` },
      ], { duration: 520, easing: 'cubic-bezier(0.3, 0, 0.7, 1)' }).finished;
    }
    stick.hidden = true;
  }

  async function act(move: Move) {
    busy = true;
    menu();
    const n = names[who];
    if (move === 'throw') {
      await line(zh ? `${n}丟出樹枝！` : `${n} throws a stick!`, 300);
      frame(me, 1); await wait(180); frame(me, 2); sound(sfx.whoosh);
      const fly = throwStick(false);
      await wait(200);
      frame(foe, 1); foe.classList.add('dodge'); sound(sfx.miss);
      await fly; frame(me, 3);
      popText('MISS');
      await line(zh ? '蜘蛛往上一縮，沒打中！' : 'The spider zips up its thread. Missed!', 1300);
      foe.classList.remove('dodge'); frame(foe, 0); frame(me, 0);
    } else if (move === 'glare') {
      await line(zh ? `${n}瞪著蜘蛛。` : `${n} glares at the spider.`);
      await line(zh ? '蜘蛛也瞪回來。' : 'The spider glares back.');
    } else if (move === 'smash' || move === 'poke') {
      const big = move === 'smash';
      await line(big ? (zh ? `${n}使出重擊！` : `${n} uses Smash!`) : (zh ? `${n}戳了戳蜘蛛網。` : `${n} pokes the web.`), 300);
      frame(me, 1); await wait(220); frame(me, 2); await wait(140);
      if (!reduce) me.animate([{ transform: 'none' }, { transform: 'translate(18%, -6%)' }, { transform: 'none' }], { duration: 360, easing: 'ease-out' });
      frame(me, 3); sound(big ? sfx.hit : sfx.select);
      hp.foe -= big ? 15 : 3;
      if (big) { frame(foe, 2); arena.classList.add('flash'); setTimeout(() => arena.classList.remove('flash'), 300); }
      shake(foe); popText(big ? (hp.foe <= 0 ? 'K.O.!' : 'HIT!') : 'poke');
      sound(() => sfx.drain(big ? 6 : 2));
      bars();
      await wait(700);
      await line(big
        ? (hp.foe <= 0 ? (zh ? '第二次重擊，正中要害！' : 'A second smash. Right on target!') : (zh ? '打中了！' : 'A hit!'))
        : (zh ? '蜘蛛晃了一下。' : 'The spider wobbles.'), 1100);
      frame(me, 0);
      if (hp.foe > 0) frame(foe, 0);
    } else if (move === 'swap') {
      const next: Who = who === 'wu' ? 'tseng' : 'wu';
      await line(zh ? `${n}，回來！` : `${n}, come back!`, 600);
      await leave();
      setWho(next);
      await enter();
      await line(zh ? `上吧，${names[next]}！` : `Go, ${names[next]}!`, 900);
    } else {
      await line(zh ? '步道只有一條路，跑不掉！' : 'There is only one path. No escape!', 1300);
    }

    if (hp.foe <= 0) return win();
    if (move !== 'swap') await foeTurn();
    busy = false;
    await line(zh ? `${names[who]}要做什麼？` : `What will ${names[who]} do?`, 0);
    menu();
  }

  async function foeTurn() {
    await line(zh ? '蜘蛛吐絲！' : 'The spider shoots silk!', 500);
    sound(sfx.silk);
    shake(me);
    hp[who] = Math.max(1, hp[who] - 3);
    bars();
    await line(zh ? `${names[who]}被黏住了一下。` : `${names[who]} gets a little stuck.`, 1000);
  }

  async function win() {
    frame(foe, 3);
    foe.classList.add('down');
    if (live) { music(false); sfx.victory(); }
    await line(zh ? '蜘蛛暈頭轉向，爬回網上休息了。' : 'The dizzy spider climbs back up its web.', 1600);
    await line(zh ? `${names.wu}和${names.tseng}贏了！` : `${names.wu} and ${names.tseng} win!`, 1600);
    busy = false;
    if (live) startBtn.textContent = zh ? '再打一次 ▶' : 'Play again ▶';
    startBtn.hidden = false;
    live = false;
    menu();
  }

  function reset() {
    hp = { foe: MAX.foe, wu: MAX.me, tseng: MAX.me };
    foe.classList.remove('down', 'dodge');
    frame(foe, 0);
    setWho('wu');
  }

  async function encounter() {
    sound(sfx.encounter);
    if (!reduce) {
      cover.classList.remove('go');
      void cover.offsetWidth;
      cover.classList.add('go');
      await wait(900);
    }
    await line(zh ? '步道邊的蜘蛛擋住了去路！' : 'A spider blocks the trail!', 1200);
    await line(zh ? `上吧，${names[who]}！` : `Go, ${names[who]}!`, 300);
    await enter();
  }

  // The demo: the day's story, on a loop, silent, while the battle is on screen.
  async function demo() {
    const id = ++run;
    const go = () => id === run && !live && visible;
    while (go()) {
      reset();
      busy = true;
      await encounter();
      busy = false;
      for (const m of ['throw', 'swap', 'smash', 'smash'] as Move[]) {
        if (!go()) return;
        await wait(700);
        if (!go()) return;
        await act(m);
      }
      await wait(2200);
    }
  }

  startBtn.addEventListener('click', async () => {
    run++; // stop the demo, and let a move it is in the middle of finish
    startBtn.hidden = true;
    while (busy) await new Promise((r) => setTimeout(r, 50));
    say.setAttribute('aria-live', 'polite');
    live = true;
    busy = true;
    reset();
    if (!isMuted()) music(true);
    await encounter();
    busy = false;
    await line(zh ? `${names[who]}要做什麼？` : `What will ${names[who]} do?`, 0);
    menu();
    cmds[0].focus();
  });

  for (const b of cmds) b.addEventListener('click', () => {
    if (!live || busy) return;
    sfx.select();
    void act(b.dataset.move as Move);
  });

  muteBtn.addEventListener('click', () => {
    const m = !isMuted();
    setMuted(m);
    muteBtn.setAttribute('aria-pressed', String(m));
    if (!m && live) music(true);
  });

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (!visible) { run++; if (live) music(false); return; }
    if (live && !isMuted()) music(true);
    else if (!live && !reduce && startBtn.hidden === false) void demo();
  }, { threshold: 0.4 }).observe(arena);

  reset();
  menu();
  say.textContent = zh ? '按「開始」和蜘蛛對戰（有音樂，可以關）。' : 'Press Start to battle the spider (with music; you can mute it).';
}
