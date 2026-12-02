import type { CSSProperties } from "react";

export default function Icon({ id, className = "ic", style }: { id: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style}>
      <use href={`#i-${id}`} />
    </svg>
  );
}
