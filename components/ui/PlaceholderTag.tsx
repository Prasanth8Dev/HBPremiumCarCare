import { cn } from "@/lib/utils";

/** Visible marker for content that has not yet been confirmed by the business. */
export function PlaceholderTag({ label = "Placeholder", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed border-amber-600/40 bg-amber-100/70 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-amber-800 uppercase",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-amber-600" />
      {label}
    </span>
  );
}
