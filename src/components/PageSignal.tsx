'use client';

import { useEffect, useRef, useState } from 'react';
import { isLight, noiseMap, onThemeChange } from '@/lib/waterfall';

const W = 180;
const H = 180;
/** Where the signal sits: right of the middle, clear of the title. */
const AT = 0.62;
const MOVES_FOR = 4500;
const CHANNEL = 7;
const GAP = 5;

/**
 * The Services signal from the zephryx.in home page: one wide band. Here it is
 * cut into channels, one for each service, and `on` names the ones that are lit.
 * With nothing in `on` there is only noise. It scrolls for a few seconds, then
 * holds still.
 */
export default function PageSignal({ on, caption }: { on?: readonly boolean[]; caption?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const cx = canvas.current?.getContext('2d');
    if (!cx) return;
    const level = new Uint8Array(W * H);
    const pixels = new Uint32Array(W * H);
    const image = new ImageData(new Uint8ClampedArray(pixels.buffer), W, H);
    const width = on ? on.length * (CHANNEL + GAP) - GAP : 0;
    /** The channel at column `x`: its number, or -1 outside the band and in the gaps. */
    const channelAt = (x: number) => {
      const d = x - Math.round(AT * W - width / 2);
      return d >= 0 && d < width && d % (CHANNEL + GAP) < CHANNEL ? Math.floor(d / (CHANNEL + GAP)) : -1;
    };
    let map = noiseMap(isLight());
    let t = 0;
    const row = () => {
      t++;
      level.copyWithin(W, 0, W * (H - 1));
      for (let x = 0; x < W; x++) {
        const noise = 0.1 + Math.random() ** 2 * 0.27;
        const n = channelAt(x);
        // Bursts, one after another across the channels.
        const live = n >= 0 && on?.[n] && (t + n * 9) % 74 < 56;
        level[x] = 255 * (live ? 0.52 + 0.4 * Math.random() : noise);
      }
    };
    const paint = () => {
      for (let i = 0; i < level.length; i++) pixels[i] = map[level[i]];
      cx.putImageData(image, 0, 0);
    };
    for (let i = 0; i < H; i++) row();
    paint();
    setReady(true);
    const offTheme = onThemeChange((light) => {
      map = noiseMap(light);
      paint();
    });

    let timer = 0;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const from = performance.now();
      timer = window.setInterval(() => {
        row();
        paint();
        if (performance.now() - from > MOVES_FOR) clearInterval(timer);
      }, 60);
    }
    return () => {
      clearInterval(timer);
      offTheme();
    };
  }, [on]);

  return (
    <div className="pg-sig">
      <canvas ref={canvas} width={W} height={H} aria-hidden="true" />
      {ready && caption ? <p>{caption}</p> : null}
    </div>
  );
}
