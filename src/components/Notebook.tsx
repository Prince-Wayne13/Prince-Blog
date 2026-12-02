import { useEffect, useRef } from "react";
import type { Theme } from "../hooks/useTheme";
import { NOTES } from "../data/notes";

const CELL = 30;

/** "From the notebook" section with the cursor-reactive dot grid (ported from the original). */
export default function Notebook({ theme }: { theme: Theme }) {
  const nbRef = useRef<HTMLElement>(null);
  const cvRef = useRef<HTMLCanvasElement>(null);
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const nb = nbRef.current!, gc = cvRef.current!, gx = gc.getContext("2d")!;
    const root = document.documentElement;
    let gcols = 0, grows = 0, gh: number[] = [], mx = -999, my = -999, gdpr = 1, gvis = false, raf = 0;

    const color = () => getComputedStyle(root).getPropertyValue("--ink").trim();
    function size() {
      const r = nb.getBoundingClientRect();
      gdpr = Math.min(devicePixelRatio || 1, 2);
      gc.width = r.width * gdpr; gc.height = r.height * gdpr;
      gcols = Math.ceil(r.width / CELL); grows = Math.ceil(r.height / CELL);
      gh = new Array(gcols * grows).fill(0);
      draw();
    }
    function draw() {
      if (!gcols) return;
      const gcol = color();
      gx.setTransform(gdpr, 0, 0, gdpr, 0, 0);
      gx.clearRect(0, 0, gc.width, gc.height);
      gx.strokeStyle = gcol; gx.fillStyle = gcol; gx.lineWidth = 1; gx.globalAlpha = 0.18; gx.beginPath();
      for (let x = 0; x <= gcols; x++) for (let y = 0; y <= grows; y++) {
        const px = x * CELL, py = y * CELL;
        gx.moveTo(px - 3, py); gx.lineTo(px + 3, py); gx.moveTo(px, py - 3); gx.lineTo(px, py + 3);
      }
      gx.stroke();
      for (let i = 0; i < gh.length; i++) {
        const h = gh[i];
        if (h < 0.02) continue;
        const x = (i % gcols) * CELL, y = ((i / gcols) | 0) * CELL;
        gx.globalAlpha = h * 0.1; gx.fillRect(x + 1, y + 1, CELL - 2, CELL - 2);
        gx.globalAlpha = h * 0.45; gx.strokeRect(x + 0.5, y + 0.5, CELL - 1, CELL - 1);
      }
      gx.globalAlpha = 1;
    }
    const onMove = (e: PointerEvent) => { const r = nb.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = my = -999; };
    function tick() {
      if (gvis) {
        let dirty = false;
        if (mx > -900) {
          const fx = mx / CELL, fy = my / CELL;
          for (let dx = -3; dx <= 3; dx++) for (let dy = -3; dy <= 3; dy++) {
            const ix = Math.floor(fx) + dx, iy = Math.floor(fy) + dy;
            if (ix < 0 || iy < 0 || ix >= gcols || iy >= grows) continue;
            const d = Math.hypot(ix + 0.5 - fx, iy + 0.5 - fy);
            if (d < 3) { const v = 1 - d / 3, i = iy * gcols + ix; if (v > gh[i]) gh[i] = v; }
          }
        }
        for (let i = 0; i < gh.length; i++) if (gh[i] > 0) { gh[i] = gh[i] < 0.02 ? 0 : gh[i] * 0.93; dirty = true; }
        if (dirty) draw();
      }
      raf = requestAnimationFrame(tick);
    }

    redrawRef.current = draw;
    nb.addEventListener("pointermove", onMove);
    nb.addEventListener("pointerleave", onLeave);
    const ro = new ResizeObserver(size); ro.observe(nb);
    const io = new IntersectionObserver((e) => { gvis = e[0].isIntersecting; }); io.observe(nb);
    size();
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      nb.removeEventListener("pointermove", onMove); nb.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => { redrawRef.current(); }, [theme]);

  return (
    <section className="nb" id="notes" ref={nbRef}>
      <canvas id="cg" ref={cvRef} />
      <div className="nb-top"><h3>From the notebook</h3><span>the softer side of the blog</span></div>
      <div className="notes">
        {NOTES.map((n) => (
          <article className="note" key={n.title}>
            <div className="when">{n.when}</div>
            <h4>{n.title}</h4>
            <p>{n.text}</p>
            <div className="mood">{n.mood.map((m) => <i key={m}>{m}</i>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
