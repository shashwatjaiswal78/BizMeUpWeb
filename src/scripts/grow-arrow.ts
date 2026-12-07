/**
 * "Grow" in the Process heading: the last (rising) stroke of the font's own "w" carries on up into an arrow.
 *
 * The shaft is not drawn: it is a second copy of the same "w" (same font, size and optical size), clipped to the
 * top of its last stroke and slid up along that stroke, so it always lines up with the real letter. Only the
 * arrowhead is drawn (SVG); it is wider than the stroke, so small measuring errors never show.
 *
 * Head coordinates: em, x measured from the pen position after the "w" (letter-spacing included), y up from the
 * baseline. The SVG viewBox maps x -0.5..0.3em and y 0..0.9em to 0..800 x 900..0.
 */
export type WStroke = {
  /** x-height (top of the stroke), em above the baseline */
  xh: number;
  /** inner (left) and outer (right) stroke edges: x = c + s * y */
  inner: { c: number; s: number };
  outer: { c: number; s: number };
  /** advance width of "w" plus letter-spacing, em */
  pen: number;
};

// Measured at 76px (the desktop heading size).
export const W_76: WStroke = {
  xh: 0.5276,
  inner: { c: 0.5617, s: 0.1624 },
  outer: { c: 0.6843, s: 0.2357 },
  pen: 0.819 - 0.035,
};

/** How far the stroke copy is slid up, em (the shaft above the x-height). The copy also reaches 0.06em down into the letter. */
export const SHAFT = 0.12;
const HEAD_BASE = 0.1; // arrowhead base (on the stroke's axis), em above the x-height
const HEAD_LEN = 0.17;
const HEAD_HALF = 0.15;

/** Sideways slide that goes with SHAFT, so the copy moves along the stroke's lean. */
export const shiftX = (m: WStroke) => ((m.inner.s + m.outer.s) / 2) * SHAFT;

export function headPath(m: WStroke) {
  const pt = (x: number, y: number) => `${((x + 0.5) * 1000).toFixed(1)} ${((0.9 - y) * 1000).toFixed(1)}`;
  const s = (m.inner.s + m.outer.s) / 2;
  // Axis of the slid-up copy at height y.
  const axis = (y: number) => (m.inner.c + m.outer.c) / 2 + s * (y - SHAFT) + shiftX(m) - m.pen;
  const yb = m.xh + HEAD_BASE;
  const len = Math.hypot(s, 1);
  const ux = s / len;
  const uy = 1 / len;
  const cx = axis(yb);
  return `M${pt(cx - HEAD_HALF * uy, yb + HEAD_HALF * ux)} ${pt(cx + HEAD_HALF * uy, yb - HEAD_HALF * ux)} ${pt(cx + HEAD_LEN * ux, yb + HEAD_LEN * uy)}Z`;
}

/** Measure the last stroke of "w" as the browser draws it in `el`'s font at its current size. */
export function measureW(el: HTMLElement): WStroke | null {
  const cs = getComputedStyle(el);
  const size = parseFloat(cs.fontSize);
  if (!size) return null;
  const K = Math.max(2, Math.ceil(400 / size)); // draw at ~400 device px for precision; font size stays the same
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(size * K * 1.2);
  canvas.height = Math.ceil(size * K * 1.2);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(K, K);
  ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
  ctx.fillText('w', 0, size);
  const adv = ctx.measureText('w').width / size;
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const dark = (x: number, y: number) => data[(y * width + x) * 4 + 3] > 127;
  const S = size * K;
  const base = size * K;
  let top = -1;
  for (let y = 0; y < height && top < 0; y++) {
    for (let x = 0; x < width; x++) {
      if (dark(x, y)) {
        top = y;
        break;
      }
    }
  }
  if (top < 0) return null;
  // Last dark run on a row = the rising stroke. Sample its edges between 5% and 40% down from the x-height.
  const ys: number[] = [];
  const ins: number[] = [];
  const outs: number[] = [];
  for (let f = 0.05; f <= 0.4; f += 0.025) {
    const y = Math.round(top + f * (base - top));
    let end = -1;
    for (let x = width - 1; x >= 0; x--) {
      if (dark(x, y)) {
        end = x;
        break;
      }
    }
    if (end < 0) continue;
    let start = end;
    while (start > 0 && dark(start - 1, y)) start--;
    ys.push((base - y) / S);
    ins.push(start / S);
    outs.push((end + 1) / S);
  }
  if (ys.length < 3) return null;
  const fit = (xs: number[]) => {
    const n = ys.length;
    const my = ys.reduce((a, b) => a + b, 0) / n;
    const mx = xs.reduce((a, b) => a + b, 0) / n;
    let num = 0;
    let den = 0;
    for (let i = 0; i < n; i++) {
      num += (ys[i] - my) * (xs[i] - mx);
      den += (ys[i] - my) ** 2;
    }
    const s = den ? num / den : 0;
    return { c: mx - s * my, s };
  };
  const ls = parseFloat(cs.letterSpacing) / size || 0;
  return { xh: (base - top) / S, inner: fit(ins), outer: fit(outs), pen: adv + ls };
}
