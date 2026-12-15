import { memo, useId, useMemo } from 'react';

// Offset each loop along the same three- and five-lobed curves.
function traceLoop(phase: number) {
  let path = '';
  for (let step = 0; step < 320; step++) {
    const t = (step / 320) * 2 * Math.PI;
    const radius =
      0.82 *
      (103 + 27 * Math.cos(phase + 3 * t) + 12 * Math.cos(phase - 5 * t));
    const x = 481 + radius * Math.cos(t) + 7 * Math.cos(phase - 2 * t);
    const y = 191 + radius * Math.sin(t) + 9 * Math.sin(phase + 2 * t);
    path += (step ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return path + 'Z';
}

export const CopperSeal = memo(function CopperSeal() {
  const id = useId();
  const paint = 'url(#' + id + ')';
  const loops = useMemo(
    () =>
      Array.from({ length: 78 }, (_, i) => traceLoop((i / 78) * 2 * Math.PI)),
    [],
  );
  return (
    <svg className="seal" viewBox="0 0 600 357" fill="none" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" x2=".88" y1=".1" y2=".9">
          <stop stopColor="#583f52" />
          <stop offset=".23" stopColor="#ce714e" />
          <stop offset=".36" stopColor="#ffd49a" />
          <stop offset=".53" stopColor="#995240" />
          <stop offset=".7" stopColor="#a68cce" />
          <stop offset=".82" stopColor="#7dbeca" />
          <stop offset="1" stopColor="#de8758" />
        </linearGradient>
      </defs>
      {loops.map((d, i) => (
        <path key={i} d={d} stroke={paint} strokeWidth=".84" opacity=".8" />
      ))}
      <g transform="translate(481 191) scale(.82)" stroke="#f9b67d">
        <circle r="51" strokeDasharray="1 4" opacity=".8" />
        <circle r="43" opacity=".5" />
        <path
          d="M0 -35Q1 -2 30 0Q2 1 0 35Q-2 1 -30 0Q-1 -2 0 -35"
          stroke="none"
          fill={paint}
        />
      </g>
    </svg>
  );
});

export function Monogram() {
  return (
    <svg
      className="monogram"
      viewBox="0 0 90 42"
      fill="currentColor"
      aria-hidden
    >
      <path d="M0 0h42l-5 8H0zm0 17h34l-5 8H0zm0 17h42l-5 8H0zM49 0h16c31 0 31 42 0 42H43l5-8h17c18 0 18-26 0-26H44z" />
    </svg>
  );
}
