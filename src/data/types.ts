export type PostKind = "log" | "note";

export type Block =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "img"; src: string; alt: string; caption?: string }
  | { type: "imgs"; items: { src: string; alt: string; caption?: string }[] }
  | { type: "link"; href: string; text: string };

/** Same short keys as the original blog so the sample posts stay untouched. */
export interface Post {
  t: string; // title
  tag: string; // filter tag
  l: string; // chip label
  k: PostKind; // log | note
  d: string; // date label
  m: number; // minutes to read
  x: string; // excerpt
  i: string; // icon id (without "i-")
  slug?: string; // posts with a body are readable at #/post/<slug>
  body?: Block[];
}

export type MenuItem = [label: string, key: string];
export interface MenuSection {
  h: string;
  items: MenuItem[];
}
