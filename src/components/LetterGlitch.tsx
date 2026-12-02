import { useEffect, useRef } from "react";
import type { Theme } from "../hooks/useTheme";

const CH = "01<>/\\{}[]#$%&*+=-_;:ABCDEFX";
const FS = 14, SX = 9, SY = 17;

/** Hero background. A direct port of the original canvas code. */
export default function LetterGlitch({ theme }: { theme: Theme }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const readRef = useRef<() => void>(() => {});

  useEffect(() => {
    const cv = ref.current!;
    const cx = cv.getContext("2d")!;
    const root = document.documentElement;
    let cols = 0, rows = 0, dpr = 1, A0 = 0.1, A1 = 0.55;
    let chars: string[] = [], heat: number[] = [], pal: string[] = [];
    let raf = 0, last = 0;

    function readColors() {
      const s = getComputedStyle(root);
      pal = [s.getPropertyValue("--glitch").trim(), s.getPropertyValue("--ok").trim()];
      const lt = root.dataset.theme === "light";
      A0 = lt ? 0.08 : 0.1;
      A1 = lt ? 0.34 : 0.55;
      draw();
    }
    function size() {
      const r = cv.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = r.width * dpr; cv.height = r.height * dpr;
      cols = Math.ceil(r.width / SX); rows = Math.ceil(r.height / SY);
      chars = Array.from({ length: cols * rows }, () => CH[(Math.random() * CH.length) | 0]);
      heat = new Array(cols * rows).fill(0);
      draw();
    }
    function draw() {
      if (!cols) return;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.font = FS + "px " + getComputedStyle(root).getPropertyValue("--mono");
      cx.textBaseline = "top";
      for (let i = 0; i < chars.length; i++) {
        const h = heat[i];
        cx.globalAlpha = A0 + Math.min(h, 1) * A1;
        cx.fillStyle = h > 0.55 ? pal[1] : pal[0];
        cx.fillText(chars[i], (i % cols) * SX, ((i / cols) | 0) * SY);
      }
      cx.globalAlpha = 1;
    }
    function tick(t: number) {
      if (t - last > 55) {
        last = t;
        const n = Math.max(2, (chars.length * 0.012) | 0);
        for (let k = 0; k < n; k++) {
          const i = (Math.random() * chars.length) | 0;
          chars[i] = CH[(Math.random() * CH.length) | 0];
          heat[i] = 1;
        }
        for (let i = 0; i < heat.length; i++) if (heat[i] > 0) heat[i] = heat[i] < 0.02 ? 0 : heat[i] * 0.9;
        draw();
      }
      raf = requestAnimationFrame(tick);
    }

    readRef.current = readColors;
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    readColors();
    size();
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  useEffect(() => { readRef.current(); }, [theme]);

  return <canvas id="gl" ref={ref} />;
}
