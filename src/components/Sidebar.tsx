import { useState } from "react";
import { MENU } from "../data/menu";
import Icon from "./Icon";

interface Props {
  filter: string;
  onPick: (key: string) => void;
}

/** The branched menu. Section 0 starts open, like the original. */
export default function Sidebar({ filter, onPick }: Props) {
  const [open, setOpen] = useState<Record<number, boolean>>({ 0: true });

  return (
    <aside id="side">
      <div className="logo"><i>P</i>prince<span style={{ color: "var(--mute)" }}>.blog</span></div>
      <div>
        <div className="lbl">Navigate</div>
        <nav className="bm" id="bm">
          {MENU.map((s, si) => {
            const H = s.items.length * 36 + 8;
            return (
              <div className="bm-sec" key={s.h} {...(open[si] ? { "data-open": "" } : {})}>
                <button className="bm-head" onClick={() => setOpen((o) => ({ ...o, [si]: !o[si] }))}>
                  {s.h}<Icon id="chev" />
                </button>
                <div className="bm-body"><div className="bm-fold"><div className="bm-tree">
                  <svg width="40" height={H}>
                    {s.items.map((it, i) => {
                      const y = 4 + i * 36 + 18;
                      return <path key={it[1]} className={it[1] === filter ? "on" : undefined} data-k={it[1]} pathLength={1} d={`M1 0V${y - 10}Q1 ${y} 11 ${y}H30`} />;
                    })}
                  </svg>
                  {s.items.map((it) => (
                    <button key={it[1]} className="bm-item" data-k={it[1]} {...(it[1] === filter ? { "data-on": "" } : {})} onClick={() => onPick(it[1])}>
                      {it[0]}
                    </button>
                  ))}
                </div></div></div>
              </div>
            );
          })}
        </nav>
      </div>
      <div className="side-foot"><span className="dot" />systems online<br />v0.1 · sample content</div>
    </aside>
  );
}
