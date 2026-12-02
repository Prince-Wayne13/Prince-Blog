import { useEffect, useRef } from "react";
import Icon from "./Icon";

interface Props {
  query: string;
  onQuery: (q: string) => void;
  onMenu: () => void;
  onTheme: () => void;
}

export default function Header({ query, onQuery, onMenu, onTheme }: Props) {
  const input = useRef<HTMLInputElement>(null);

  // "/" focuses the search box, like the original.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== input.current) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  }, []);

  return (
    <header>
      <button className="menu-btn" id="mb" aria-label="Open menu" onClick={onMenu}><Icon id="menu" /></button>
      <label className="search">
        <Icon id="search" />
        <input id="q" ref={input} placeholder="search posts…" autoComplete="off" value={query} onChange={(e) => onQuery(e.target.value)} />
        <span className="kbd">/</span>
      </label>
      <div className="sp" />
      <button className="tbtn" id="theme" aria-label="Switch light or dark" onClick={onTheme}>
        <Icon id="sun" className="ic sun" /><Icon id="moon" className="ic moon" />
      </button>
    </header>
  );
}
