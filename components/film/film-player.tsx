'use client';

import { useEffect, useRef } from 'react';

import styles from './film.module.css';

const DESKTOP = { dir: '/film/d', count: 240 };
const MOBILE = { dir: '/film/m', count: 120 };
const COARSE = 16;
/** Decoded frames kept on each side of the current one; the whole film decoded would take over 1 GB. */
const WINDOW = 12;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));

/**
 * Draws the film frame that matches the scroll position and feeds the overlay
 * motion. Native scroll is never intercepted.
 *
 * Markup contract: `[data-at]` = film position (0..1) when the element reaches
 * the top of the viewport; `[data-scene]` gets --in / --out / --p;
 * `[data-zoom]` children fly past the camera; `[data-step]` children take turns
 * and get --t (0..1 while on screen); `[data-node]` lights up.
 */
export function FilmPlayer() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const root = canvas.closest('main')!;
    const ctx = canvas.getContext('2d', { alpha: false })!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const film = matchMedia('(max-width: 767px)').matches ? MOBILE : DESKTOP;
    const files: (Blob | undefined)[] = [];
    const frames: (ImageBitmap | undefined)[] = [];
    const decoding = new Set<number>();
    const abort = new AbortController();
    const on = { signal: abort.signal, passive: true } as const;

    // Pinned scenes clip below this height, so short screens get plain sections.
    const short = matchMedia('(max-height: 599px)');
    let flat = still || short.matches;
    root.toggleAttribute('data-motion', !flat);
    // The browser jumped to the hash before the pinned layout made the sections taller.
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });

    let keys: { y: number; at: number }[] = [];
    let scenes: { el: HTMLElement; y: number; h: number; zoom: HTMLElement[]; steps: HTMLElement[] }[] = [];
    let nodes: { el: HTMLElement; y: number }[] = [];
    let current = 0;
    let drawn = -1;
    let shown = -Infinity;
    let center = -1;
    let raf = 0;
    let last = 0;

    const measure = () => {
      flat = still || short.matches;
      root.toggleAttribute('data-motion', !flat);
      if (flat) root.querySelectorAll('[data-scene], [data-zoom], [data-step]').forEach((el) => el.removeAttribute('style'));
      const top = (el: Element) => el.getBoundingClientRect().top + scrollY;
      const all = (q: string) => [...root.querySelectorAll<HTMLElement>(q)];
      keys = all('[data-at]').map((el) => ({ y: top(el), at: Number(el.dataset.at) }));
      scenes = all('[data-scene]').map((el) => ({
        el,
        y: top(el),
        h: el.offsetHeight,
        zoom: [...el.querySelectorAll<HTMLElement>('[data-zoom]')],
        steps: [...el.querySelectorAll<HTMLElement>('[data-step]')],
      }));
      nodes = all('[data-node]').map((el) => ({ el, y: top(el) }));
      const dpr = Math.min(devicePixelRatio, 2);
      const [w, h] = [Math.round(canvas.clientWidth * dpr), Math.round(canvas.clientHeight * dpr)];
      if (canvas.width !== w || canvas.height !== h) {
        // Resizing wipes the canvas, so repaint in the same task.
        canvas.width = w;
        canvas.height = h;
        draw(current);
      }
      wake();
    };

    const filmAt = (y: number) => {
      const next = keys.findIndex((k) => k.y > y);
      if (next === 0) return keys[0].at;
      if (next < 0) return keys.at(-1)?.at ?? 0;
      const [a, b] = [keys[next - 1], keys[next]];
      if (still) return a.at;
      return a.at + ((b.at - a.at) * (y - a.y)) / (b.y - a.y);
    };

    const paint = (img: ImageBitmap, alpha: number) => {
      const s = Math.max(canvas.width / img.width, canvas.height / img.height);
      const [w, h] = [img.width * s, img.height * s];
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };

    const draw = (pos: number) => {
      const i = Math.floor(pos);
      let base = i;
      for (let d = 0; d < film.count && !frames[base]; d++) base = frames[i - d] ? i - d : i + d;
      if (!frames[base]) return;
      paint(frames[base]!, 1);
      // Blend the next frame in, so slow scrolling never looks stepped.
      if (base === i && frames[i + 1]) paint(frames[i + 1]!, pos - i);
      canvas.dataset.ready = '';
      shown = base;
      drawn = pos;
    };

    const overlay = (y: number) => {
      const vh = innerHeight;
      root.style.setProperty('--progress', String(clamp(y / (root.offsetHeight - vh))));
      if (flat) return;
      for (const s of scenes) {
        if (y + vh < s.y || y > s.y + s.h) continue;
        const p = clamp((y - s.y) / (s.h - vh));
        s.el.style.setProperty('--p', p.toFixed(4));
        s.el.style.setProperty('--in', smooth((y - s.y + vh * 0.45) / (vh * 0.6)).toFixed(4));
        s.el.style.setProperty('--out', smooth((p - 0.78) / 0.22).toFixed(4));
        s.zoom.forEach((el, i) => {
          // Rushes in, holds readable near scale 1, then rushes past the camera.
          const t = p * (s.zoom.length + 0.2) - i;
          const u = clamp(t) - 0.5;
          el.style.opacity = String(smooth(t / 0.2) * (1 - smooth((t - 0.8) / 0.25)));
          el.style.transform = `scale(${Math.exp(u * 0.35 + u ** 3 * 8).toFixed(4)})`;
        });
        s.steps.forEach((el, i) => {
          const t = p * s.steps.length - i;
          el.style.setProperty('--t', clamp(t).toFixed(4));
          el.style.opacity = String(smooth(t / 0.15) * (1 - smooth((t - 0.85) / 0.15)));
        });
      }
      for (const n of nodes) n.el.toggleAttribute('data-lit', n.y < y + vh * 0.62);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = filmAt(scrollY + (still ? innerHeight / 2 : 0)) * (film.count - 1);
      current += (target - current) * (still ? 1 : 1 - Math.exp(-dt * 7));
      if (Math.abs(target - current) < 0.01) current = target;
      if (Math.abs(drawn - current) > 0.005) draw(current);
      if (Math.floor(current) !== center) {
        center = Math.floor(current);
        refill();
      }
      overlay(scrollY);
      raf = current === target ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const wanted = (i: number) => i % COARSE === 0 || i === film.count - 1 || Math.abs(i - current) <= WINDOW;

    const decode = async (i: number) => {
      const file = files[i];
      if (!file || frames[i] || decoding.has(i)) return;
      decoding.add(i);
      const img = await createImageBitmap(file).catch(() => undefined);
      decoding.delete(i);
      if (!img) return;
      if (abort.signal.aborted || !wanted(i)) return img.close();
      frames[i] = img;
      // Redraw only when this frame is closer than the one on screen.
      if (Math.abs(i - current) < Math.max(1, Math.abs(shown - current))) {
        drawn = -1;
        wake();
      }
    };

    /** Decodes ahead of the camera and frees what it left behind. */
    const refill = () => {
      for (let i = 0; i < film.count; i++) {
        if (wanted(i)) void decode(i);
        else if (frames[i]) {
          frames[i]!.close();
          frames[i] = undefined;
        }
      }
    };

    const load = async (i: number) => {
      if (files[i]) return;
      try {
        const res = await fetch(`${film.dir}/${String(i).padStart(3, '0')}.webp`, { signal: abort.signal });
        if (!res.ok) return;
        files[i] = await res.blob();
        if (wanted(i)) await decode(i);
      } catch {
        // A missing frame falls back to the nearest one.
      }
    };
    const loadAll = async (list: number[]) => {
      const queue = [...list];
      const worker = async () => {
        for (let i = queue.shift(); i !== undefined && !abort.signal.aborted; i = queue.shift()) await load(i);
      };
      await Promise.all(Array.from({ length: 8 }, worker));
    };
    const every = (n: number) => Array.from({ length: film.count }, (_, i) => i).filter((i) => i % n === 0);

    // A coarse pass covers the whole film; the rest waits for the first sign of scrolling.
    const coarse = loadAll([...every(COARSE), film.count - 1]);
    let full = false;
    const loadFull = () => {
      if (full || still) return;
      full = true;
      void coarse.then(() => loadAll(every(4))).then(() => loadAll(every(1)));
    };
    for (const type of ['scroll', 'wheel', 'touchmove', 'keydown']) addEventListener(type, loadFull, on);
    addEventListener('scroll', wake, on);

    const observer = new ResizeObserver(() => requestAnimationFrame(measure));
    observer.observe(root);
    observer.observe(canvas);

    return () => {
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(raf);
      frames.forEach((img) => img?.close());
    };
  }, []);

  return <canvas ref={ref} className={styles.canvas} />;
}
