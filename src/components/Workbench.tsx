import { useEffect, useState } from "react";
import Icon from "./Icon";

type Line = [cls: string, text: string];

export default function Workbench({ postCount }: { postCount: number }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const LINES: Line[] = [
      ["m", "› starting workbench…"],
      ["ok", `✓ posts found: ${postCount}`],
      ["ok", "✓ menu ready"],
      ["m", "› watching for new notes"],
      ["ok", "✓ all systems steady"],
      ["m", "› waiting for your next idea"],
    ];
    let i = 0, timer = 0;
    setLines([]); setDone(false);
    const add = () => {
      if (i >= LINES.length) { setDone(true); return; }
      const l = LINES[i++];
      setLines((p) => [...p, l]);
      timer = window.setTimeout(add, 900);
    };
    add();
    return () => clearTimeout(timer);
  }, [postCount]);

  return (
    <>
      <div className="sec-h" id="about"><h2><Icon id="term" />Workbench</h2><span>live</span></div>
      <div className="two">
        <div className="panel">
          <div className="panel-h"><Icon id="chip" />agent.log<span className="dots"><i /><i /><i /></span></div>
          <div className="log" id="log">
            {lines.map(([c, t], k) => <div className={c} key={k}>{t}</div>)}
            {done && <div><span className="caret" /></div>}
          </div>
        </div>
        <div className="panel about">
          <Icon id="user" style={{ width: 22, height: 22 }} />
          <h3>About the author</h3>
          <p>A short line about you goes here. Who you are, what you are building and why you write.</p>
          <button className="btn">Say hello <Icon id="arrow" /></button>
        </div>
      </div>
    </>
  );
}
