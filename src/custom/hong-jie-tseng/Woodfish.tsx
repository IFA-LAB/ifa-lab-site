import { useState } from 'react';
import './wf.css';

/** A tappable wooden fish, after my Woodfish course project: every tap is +1 merit (功德).
 *  In the real game each tap is an HTTP request to the team's server; here it only counts on this page. */
type Props = { lang: 'zh-tw' | 'en' };

export default function Woodfish({ lang }: Props) {
  const zh = lang === 'zh-tw';
  const [merit, setMerit] = useState(0);
  const [pops, setPops] = useState<number[]>([]);

  const tap = () => {
    setMerit((m) => m + 1);
    const id = Date.now() + Math.random();
    setPops((p) => [...p.slice(-5), id]);
    setTimeout(() => setPops((p) => p.filter((x) => x !== id)), 700);
  };

  return (
    <div className="wf">
      <button type="button" className="wf-btn" onClick={tap} aria-label={zh ? `敲一下木魚，目前功德 ${merit}` : `Tap the wooden fish; merit so far ${merit}`}>
        <svg viewBox="0 0 140 110" aria-hidden="true">
          <g className={merit ? 'wf-fish go' : 'wf-fish'} key={`f${merit}`}>
            <ellipse className="wf-shadow" cx="66" cy="100" rx="44" ry="6" />
            <path className="wf-body" d="M18 66c0-24 21-40 48-40s48 16 48 40-21 32-48 32-48-8-48-32Z" />
            <path className="wf-shine" d="M34 52c6-10 18-16 30-16" />
            <path className="wf-slit" d="M26 72c14 9 66 9 80 0" />
            <circle className="wf-knob" cx="66" cy="25" r="6" />
          </g>
          {/* drawn after the fish so the mallet head rests on top of it */}
          <g className={merit ? 'wf-mallet go' : 'wf-mallet'} key={`m${merit}`}>
            <line className="wf-stick" x1="98" y1="24" x2="128" y2="2" />
            <ellipse className="wf-head" cx="94" cy="27" rx="12" ry="8.5" transform="rotate(-36 94 27)" />
          </g>
        </svg>
        {pops.map((id) => <span key={id} className="wf-pop" aria-hidden="true">{zh ? '功德 +1' : 'merit +1'}</span>)}
      </button>
      <p className="wf-count" aria-live="polite">
        {zh ? '功德' : 'Merit'} <b>{merit}</b>
      </p>
    </div>
  );
}
