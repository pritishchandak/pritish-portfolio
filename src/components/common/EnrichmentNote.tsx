import { Info } from "lucide-react";

interface EnrichmentNoteProps {
  children?: string;
}

/** Visible placeholder for information that is not yet documented in the verified CV sources. */
export function EnrichmentNote({ children = "Not yet documented in the source CVs — marked for future enrichment." }: EnrichmentNoteProps) {
  return (
    <p className="inline-flex items-start gap-2 rounded border border-dashed border-line/30 px-2.5 py-1.5 text-xs italic text-muted">
      <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
