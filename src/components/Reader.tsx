import { useEffect } from "react";
import type { Block, Post } from "../data/types";
import Icon from "./Icon";

function render(b: Block, k: number) {
  switch (b.type) {
    case "h": return <h4 key={k}>{b.text}</h4>;
    case "p": return <p key={k}>{b.text}</p>;
    case "ul": return <ul key={k}>{b.items.map((t, i) => <li key={i}>{t}</li>)}</ul>;
    case "img": return (
      <figure key={k}><img src={b.src} alt={b.alt} loading="lazy" />{b.caption && <figcaption>{b.caption}</figcaption>}</figure>
    );
    case "imgs": return (
      <div className="rd-imgs" key={k}>
        {b.items.map((it, i) => <figure key={i}><img src={it.src} alt={it.alt} loading="lazy" />{it.caption && <figcaption>{it.caption}</figcaption>}</figure>)}
      </div>
    );
    case "link": return <p key={k}><a className="rd-link" href={b.href} target="_blank" rel="noreferrer">{b.text} <Icon id="arrow" /></a></p>;
  }
}

/** Slide-in reading panel. Uses the same colours and fonts as the rest of the blog. */
export default function Reader({ post, onClose }: { post: Post; onClose: () => void }) {
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", on); document.body.style.overflow = ""; };
  }, [onClose]);

  return (
    <div className="rd-wrap" role="dialog" aria-modal="true" aria-label={post.t}>
      <div className="rd-back" onClick={onClose} />
      <article className="rd">
        <div className="rd-bar">
          <span className="chip">{post.l}</span>
          <span className="rd-meta">{post.d} · {post.m} min read</span>
          <button className="tbtn" onClick={onClose} aria-label="Close post"><Icon id="close" /></button>
        </div>
        <div className="rd-scroll">
          <h2>{post.t}</h2>
          <p className="rd-lede">{post.x}</p>
          {post.body?.map(render)}
          <button className="btn" onClick={onClose}>Back to posts</button>
        </div>
      </article>
    </div>
  );
}
