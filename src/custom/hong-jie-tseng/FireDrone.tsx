import { useEffect, useState } from 'react';
import './fd.css';

/** A small model of my undergraduate project: seven boxes are the fire scene (as in the real test rig), a drone flies over each,
 *  "sees" three frames and only calls it a fire when at least two frames clear the threshold. Glare is the classic
 *  false positive (README: strong light sources), so it lights one frame and gets stopped by the multi-frame check.
 *  The confidences are illustrative numbers, not output from the real model. */

type Kind = 'none' | 'fire' | 'glare';
type Result = { cell: number; frames: number[]; fire: boolean };
type Run = { n: number; fires: number; stopped: number };
type Props = { lang: 'zh-tw' | 'en' };

/** grid positions of the seven boxes, as stacked in the lab: one on top, three, three */
const CELLS: { r: number; c: number }[] = [
  { r: 0, c: 1 },
  { r: 1, c: 0 }, { r: 1, c: 1 }, { r: 1, c: 2 },
  { r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 },
];
/** the landing pad sits in the empty top-left corner; the flight snakes through every box and back */
const PAD = { r: 0, c: 0 };
const PATH = [1, 2, 0, 3, 6, 5, 4];
/** the boxes that were lit in the photo of the rig */
const START: Kind[] = ['none', 'fire', 'none', 'glare', 'fire', 'none', 'none'];
const THRESHOLD = 0.5;
const NEED = 2;
const HOVER_MS = 520;
const STEP_MS = 1000;
const NEXT: Record<Kind, Kind> = { none: 'fire', fire: 'glare', glare: 'none' };

/** repeatable noise, so the same run always shows the same numbers */
const noise = (k: number) => {
  const x = Math.sin(k * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
function look(kind: Kind, cell: number, run: number): Result {
  const frames = [0, 1, 2].map((f) => {
    const r = noise(run * 97 + cell * 13 + f * 3 + 1);
    if (kind === 'fire') return 0.74 + r * 0.2;
    if (kind === 'glare') return f === 0 ? 0.52 + r * 0.14 : 0.16 + r * 0.22;
    return 0.01 + r * 0.08;
  });
  const fire = frames.filter((v) => v >= THRESHOLD).length >= NEED;
  return { cell, frames, fire };
}
const f2 = (v: number) => v.toFixed(2);
const at = (p: { r: number; c: number }) => ({ left: `${((p.c + 0.5) / 3) * 100}%`, top: `${((p.r + 0.5) / 3) * 100}%` });

export default function FireDrone({ lang }: Props) {
  const zh = lang === 'zh-tw';
  const [kinds, setKinds] = useState<Kind[]>(START);
  const [step, setStep] = useState(-1); // -1 idle, 0..6 flying over PATH[step], 7 done
  const [results, setResults] = useState<Result[]>([]);
  const [runs, setRuns] = useState<Run[]>([]);
  const flying = step >= 0 && step < PATH.length;
  const runNo = runs.length + 1;

  useEffect(() => {
    if (!flying) return;
    const cell = PATH[step];
    const seen = setTimeout(() => setResults((rs) => [...rs, look(kinds[cell], cell, runNo)]), HOVER_MS);
    const next = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => { clearTimeout(seen); clearTimeout(next); };
  }, [step, flying, kinds, runNo]);

  // the flight is over: log it
  useEffect(() => {
    if (step !== PATH.length) return;
    const fires = results.filter((r) => r.fire).length;
    const stopped = results.filter((r) => !r.fire && r.frames.some((v) => v >= THRESHOLD)).length;
    setRuns((rs) => [{ n: rs.length + 1, fires, stopped }, ...rs].slice(0, 4));
    setStep(-1); // the results stay on screen until the next take-off
  }, [step, results]);

  const launch = () => {
    if (flying) return;
    const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) {
      // no flight to watch: the whole scan at once
      setResults(PATH.map((c) => look(kinds[c], c, runNo)));
      setStep(PATH.length);
      return;
    }
    setResults([]);
    setStep(0);
  };
  const toggle = (i: number) => {
    if (flying) return;
    setResults([]);
    setKinds((ks) => ks.map((k, j) => (j === i ? NEXT[k] : k)));
  };

  const name: Record<Kind, string> = zh
    ? { none: '空箱', fire: '火源', glare: '強光' }
    : { none: 'empty', fire: 'fire', glare: 'glare' };
  const byCell = new Map(results.map((r) => [r.cell, r]));
  const drone = flying ? at(CELLS[PATH[step]]) : at(PAD);
  const stopped = results.filter((r) => !r.fire && r.frames.some((v) => v >= THRESHOLD)).length;
  const fireCells = results.filter((r) => r.fire).map((r) => r.cell + 1);
  const done = !flying && results.length === PATH.length;

  return (
    <div className="hj">
      <div className="hj-top">
        <p className="hj-hint">
          {zh ? '點箱子切換：空箱 → 火源 → 強光（會騙過單一幀的假火源）。' : 'Tap a box to switch it: empty → fire → glare (a fake fire that fools a single frame).'}
        </p>
        <button type="button" className="hj-go" onClick={launch} disabled={flying}>
          {flying ? (zh ? '飛行中…' : 'Flying…') : (zh ? '啟動無人機' : 'Launch drone')}
        </button>
      </div>

      <div className="hj-body">
        <div className="hj-stage" data-flying={flying ? 'on' : 'off'}>
          <div className="hj-pad" style={{ gridRow: PAD.r + 1, gridColumn: PAD.c + 1 }} aria-hidden="true"><span>H</span></div>
          <div className="hj-rule" style={{ gridRow: 1, gridColumn: 3 }}>
            <b>{zh ? '判斷規則' : 'Rule'}</b>
            <span>{zh ? `信心 ≥ ${THRESHOLD}` : `confidence ≥ ${THRESHOLD}`}</span>
            <span>{zh ? `3 幀中至少 ${NEED} 幀` : `in ${NEED} of 3 frames`}</span>
          </div>
          {CELLS.map((p, i) => {
            const r = byCell.get(i);
            const best = r ? Math.max(...r.frames) : 0;
            const state = !r ? '' : r.fire ? 'fire' : best >= THRESHOLD ? 'stopped' : 'clear';
            return (
              <button
                key={i}
                type="button"
                className="hj-box"
                data-kind={kinds[i]}
                data-seen={state || undefined}
                style={{ gridRow: p.r + 1, gridColumn: p.c + 1 }}
                onClick={() => toggle(i)}
                disabled={flying}
                aria-label={zh ? `第 ${i + 1} 格：${name[kinds[i]]}，點一下換成${name[NEXT[kinds[i]]]}` : `Box ${i + 1}: ${name[kinds[i]]}; tap to make it ${name[NEXT[kinds[i]]]}`}
              >
                <span className="hj-no" aria-hidden="true">{i + 1}</span>
                {kinds[i] === 'fire' && (
                  <svg className="hj-flame" viewBox="0 0 32 40" aria-hidden="true">
                    <path className="hj-flame-out" d="M16 1C17.5 8 25 12.5 26.5 21c1.4 8.4-3.6 17-10.5 17S4.1 31.6 5.6 23.5C6.6 18.2 9.8 15.6 11 10.5c1.8 3.2 2.6 5.6 4.6 7.2C15.6 12.4 14.4 6.6 16 1Z" />
                    <path className="hj-flame-in" d="M16.5 17c1.6 4.6 5.6 7 5.6 12.2 0 4.4-2.8 7.3-6.1 7.3s-6.1-2.7-6.1-6.6c0-3.4 2.3-5.2 3.4-8 1 1.8 1.6 2.8 2.7 3.4.2-2.8-.5-5.4.5-8.3Z" />
                  </svg>
                )}
                {kinds[i] === 'glare' && <span className="hj-bulb" aria-hidden="true"></span>}
                {kinds[i] !== 'none' && <span className="hj-tag" aria-hidden="true">{name[kinds[i]]}</span>}
                {r && state !== 'clear' && (
                  <span className="hj-bbox" aria-hidden="true">
                    <span>{state === 'fire' ? `fire ${f2(best)}` : (zh ? `${f2(best)} 擋下` : `${f2(best)} rejected`)}</span>
                  </span>
                )}
              </button>
            );
          })}
          <span className="hj-drone" style={drone} aria-hidden="true">
            <svg viewBox="0 0 64 64" width="64" height="64">
              <g className="hj-arms"><path d="M14 14 L50 50 M50 14 L14 50" /></g>
              <rect className="hj-hull" x="23" y="25" width="18" height="14" rx="6" />
              <circle className="hj-eye" cx="32" cy="36" r="2.6" />
              {[[14, 14], [50, 14], [14, 50], [50, 50]].map(([x, y]) => (
                <ellipse key={`${x}-${y}`} className="hj-rotor" cx={x} cy={y} rx="10" ry="3.2" />
              ))}
            </svg>
            <span className="hj-beam"></span>
          </span>
        </div>

        <div className="hj-side">
          <h3>{zh ? '辨識紀錄' : 'Detections'}</h3>
          {results.length === 0 ? (
            <p className="hj-empty">{zh ? '按「啟動無人機」，每看完一格就記一行：三幀的信心值，和最後怎麼判。' : 'Press "Launch drone". Each box gets a line: the three frames and the verdict.'}</p>
          ) : (
            <ol className="hj-lines" aria-live="polite">
              {results.map((r) => (
                <li key={r.cell} data-fire={r.fire ? 'yes' : 'no'}>
                  <span className="hj-cell">{zh ? `第 ${r.cell + 1} 格` : `Box ${r.cell + 1}`}</span>
                  <span className="hj-frames">
                    {r.frames.map((v, k) => <i key={k} data-hit={v >= THRESHOLD ? 'yes' : 'no'}>{f2(v)}</i>)}
                  </span>
                  <span className="hj-verdict">
                    {r.fire ? (zh ? '火源' : 'fire') : r.frames.some((v) => v >= THRESHOLD) ? (zh ? '誤判擋下' : 'false alarm stopped') : (zh ? '沒事' : 'clear')}
                  </span>
                </li>
              ))}
            </ol>
          )}

          {done && (
            <div className="hj-alert" role="status">
              <p className="hj-from">LINE Bot · {zh ? '火災警報' : 'Fire alert'}</p>
              <p>
                {fireCells.length > 0
                  ? (zh ? `偵測到 ${fireCells.length} 處火源：第 ${fireCells.join('、')} 格。已通知消防人員確認。` : `${fireCells.length} fire${fireCells.length > 1 ? 's' : ''} found: box ${fireCells.join(', ')}. Firefighters notified.`)
                  : (zh ? '這一趟沒有發現火源。' : 'No fire on this flight.')}
                {stopped > 0 && (zh ? `（另有 ${stopped} 個強光誤判被擋下，沒有發警報。）` : ` (${stopped} glare false alarm${stopped > 1 ? 's' : ''} stopped, no alert sent.)`)}
              </p>
            </div>
          )}
        </div>
      </div>

      {runs.length > 0 && (
        <div className="hj-log">
          <h3>{zh ? '飛行紀錄' : 'Flight log'}</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">{zh ? '趟次' : 'Flight'}</th>
                <th scope="col">{zh ? '巡過' : 'Boxes'}</th>
                <th scope="col">{zh ? '火源' : 'Fires'}</th>
                <th scope="col">{zh ? '擋下誤判' : 'Stopped'}</th>
              </tr>
            </thead>
            <tbody>
              {runs.map((r) => (
                <tr key={r.n}>
                  <td>#{r.n}</td>
                  <td>{PATH.length}</td>
                  <td>{r.fires}</td>
                  <td>{r.stopped}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
