import { useId } from "react";

/** Simple inline SVG flags (no external requests). Unknown ids render nothing. */
export function Flag({ code, className = "h-6 w-9" }: { code: string; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const common = { className: `${className} rounded-[3px] shadow-sm ring-1 ring-black/10`, role: "img" as const, "aria-hidden": true };

  switch (code) {
    case "in":
      return (
        <svg viewBox="0 0 9 6" {...common}>
          <rect width="9" height="2" fill="#FF9933" />
          <rect y="2" width="9" height="2" fill="#fff" />
          <rect y="4" width="9" height="2" fill="#138808" />
          <circle cx="4.5" cy="3" r="0.75" fill="none" stroke="#000080" strokeWidth="0.18" />
          <circle cx="4.5" cy="3" r="0.12" fill="#000080" />
        </svg>
      );
    case "sg":
      return (
        <svg viewBox="0 0 30 20" {...common}>
          <rect width="30" height="10" fill="#EF3340" />
          <rect y="10" width="30" height="10" fill="#fff" />
          <mask id={`${uid}-m`}>
            <rect width="30" height="20" fill="#fff" />
            <circle cx="9.5" cy="5" r="3.4" fill="#000" />
          </mask>
          <circle cx="7.9" cy="5" r="3.4" fill="#fff" mask={`url(#${uid}-m)`} />
          {[[11.6, 2.4], [13.8, 4], [13, 6.6], [10.4, 6.6], [9.6, 4]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x + 0.9} cy={y} r="0.55" fill="#fff" />
          ))}
        </svg>
      );
    case "jp":
      return (
        <svg viewBox="0 0 30 20" {...common}>
          <rect width="30" height="20" fill="#fff" />
          <circle cx="15" cy="10" r="6" fill="#BC002D" />
        </svg>
      );
    case "gb":
      return (
        <svg viewBox="0 0 60 30" {...common}>
          <clipPath id={`${uid}-s`}><path d="M0,0 v30 h60 v-30 z" /></clipPath>
          <clipPath id={`${uid}-t`}><path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" /></clipPath>
          <g clipPath={`url(#${uid}-s)`}>
            <path d="M0,0 v30 h60 v-30 z" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
            <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${uid}-t)`} stroke="#C8102E" strokeWidth="4" />
            <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}
