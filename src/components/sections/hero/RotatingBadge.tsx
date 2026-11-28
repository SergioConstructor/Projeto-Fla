import { useId } from 'react';
import { Gem } from 'lucide-react';

/** Circular text that rotates continuously around a gem icon (CSS animation). */
export function RotatingBadge({ text }: { readonly text: string }) {
  const pathId = useId();
  return (
    <div className="relative size-full rounded-full border border-border bg-ink/85 backdrop-blur-md">
      <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 animate-spin-slow">
        <defs>
          <path id={pathId} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-gold-light text-[15.5px] uppercase tracking-[3.2px]">
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-gold">
        <Gem className="size-7" strokeWidth={1.4} />
      </span>
    </div>
  );
}
