import type { Post } from "../data/types";
import Icon from "./Icon";

interface Props {
  posts: Post[];
  total: number;
  onOpen: (slug: string) => void;
}

export function PostCount({ shown, total }: { shown: number; total: number }) {
  return <span id="count">{shown} / {total} shown</span>;
}

export default function PostGrid({ posts, onOpen }: Pick<Props, "posts" | "onOpen">) {
  if (!posts.length) {
    return <div className="grid" id="grid"><div className="empty">no posts found. try another word or pick “All posts”.</div></div>;
  }
  return (
    <div className="grid" id="grid">
      {posts.map((p) => {
        const slug = p.slug;
        const act = slug && p.body ? { role: "link" as const, tabIndex: 0, onClick: () => onOpen(slug), onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter") onOpen(slug); } } : {};
        return (
          <div className="cut" key={p.slug ?? p.t}>
            <article className="card" {...act}>
              <div className="top"><Icon id={p.i} /><span className="chip">{p.l}</span><span style={{ marginLeft: "auto" }}>{p.d}</span></div>
              <h3>{p.t}</h3>
              <p>{p.x}</p>
              <div className="go">{p.m} min read <Icon id="arrow" /></div>
            </article>
          </div>
        );
      })}
    </div>
  );
}
