import { useEffect, useState } from "react";

/** #/post/<slug> opens a post. Anything else is the home page. */
function read(): string | null {
  const m = location.hash.match(/^#\/post\/([\w-]+)/);
  return m ? m[1] : null;
}

export function useHashRoute() {
  const [slug, setSlug] = useState<string | null>(read);
  useEffect(() => {
    const on = () => setSlug(read());
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  const open = (s: string) => { location.hash = `#/post/${s}`; };
  const close = () => {
    history.pushState(null, "", location.pathname + location.search);
    setSlug(null);
  };
  return { slug, open, close };
}
