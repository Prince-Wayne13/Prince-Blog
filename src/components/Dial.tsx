import { useEffect, useState } from "react";

const C = 2 * Math.PI * 44;

/** Comet dial: reading progress ring, click to go back to the top. */
export default function Dial() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);

  const a = p * 2 * Math.PI;
  return (
    <div className="dial" id="dial" title="Back to top" role="button" aria-label="Reading progress, click to go to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
      <svg viewBox="0 0 100 100">
        <circle className="tr" cx="50" cy="50" r="44" />
        <circle className="lit" cx="50" cy="50" r="44" strokeDasharray="276.46" style={{ strokeDashoffset: C * (1 - p) }} />
        <circle className="hd" cx={50 + 44 * Math.cos(a)} cy={50 + 44 * Math.sin(a)} r="3.5" />
      </svg>
      <span><b style={{ fontWeight: 500 }}>{Math.round(p * 100)}</b><small>%</small></span>
    </div>
  );
}
