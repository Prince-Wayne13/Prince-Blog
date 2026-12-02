import { useEffect, useMemo, useState } from "react";
import { POSTS } from "./data/posts";
import { useTheme } from "./hooks/useTheme";
import { useHashRoute } from "./hooks/useHashRoute";
import IconSprite from "./components/IconSprite";
import Icon from "./components/Icon";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import LetterGlitch from "./components/LetterGlitch";
import PostGrid, { PostCount } from "./components/PostGrid";
import Notebook from "./components/Notebook";
import Workbench from "./components/Workbench";
import Dial from "./components/Dial";
import Reader from "./components/Reader";

export default function App() {
  const { theme, toggle } = useTheme();
  const { slug, open, close } = useHashRoute();
  const [filter, setFilter] = useState("all");
  const [text, setText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => { document.body.classList.toggle("open", menuOpen); }, [menuOpen]);

  const q = text.toLowerCase().trim();
  const list = useMemo(
    () => POSTS.filter((p) => (filter === "all" || p.tag === filter || p.k === filter) && (p.t + p.x).toLowerCase().includes(q)),
    [filter, q],
  );
  const current = slug ? POSTS.find((p) => p.slug === slug && p.body) : undefined;

  const pick = (key: string) => {
    setMenuOpen(false);
    if (key === "notebook") {
      document.querySelector("#notes")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setFilter(key);
    document.querySelector("#grid")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <IconSprite />
      <div className="shell">
        <Sidebar filter={filter} onPick={pick} />
        <div>
          <Header query={text} onQuery={setText} onMenu={() => setMenuOpen((o) => !o)} onTheme={toggle} />
          <main>
            <section className="hero">
              <LetterGlitch theme={theme} />
              <span className="corner a" /><span className="corner b" /><span className="corner c" /><span className="corner d" />
              <div className="hero-in">
                <div className="tag"><b>●</b> ~/prince/blog <span style={{ opacity: 0.6 }}>— a developer’s space</span></div>
                <h1>Build it. Write it down.<span className="caret" /></h1>
                <p>Notes, build logs and small experiments from the workbench.</p>
              </div>
            </section>

            <div className="sec-h"><h2><Icon id="doc" />Latest posts</h2><PostCount shown={list.length} total={POSTS.length} /></div>
            <PostGrid posts={list} onOpen={open} />

            <div className="sec-h"><h2><Icon id="leaf" />Notebook</h2><span>slow &amp; personal</span></div>
            <Notebook theme={theme} />

            <Workbench postCount={POSTS.length} />

            <footer><span>© Prince Blog</span><span>Sample content: replace with your own writing.</span></footer>
          </main>
        </div>
      </div>
      <Dial />
      {current && <Reader post={current} onClose={close} />}
    </>
  );
}
